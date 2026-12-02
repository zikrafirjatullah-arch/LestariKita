import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Server-side webhook endpoints (strictly mapped by mode; client never supplies arbitrary URLs)
const WEBHOOK_URLS: Record<'production' | 'test', string> = {
  production:
    process.env.N8N_WEBHOOK_PROD_URL?.trim() ||
    'https://automation-n8n.rwsujf.easypanel.host/webhook/344f0ac9-b9a4-42e7-ba47-90e9780aaf68',
  test:
    process.env.N8N_WEBHOOK_TEST_URL?.trim() ||
    'https://automation-n8n.rwsujf.easypanel.host/webhook-test/344f0ac9-b9a4-42e7-ba47-90e9780aaf68',
};

function isAllowedWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    // Block loopback, link-local, and private network ranges
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function extractReplyText(payload: unknown): string | null {
  if (typeof payload === 'string') {
    const trimmed = payload.trim();
    return trimmed.length > 0 ? trimmed : null;
  }

  if (Array.isArray(payload)) {
    for (const item of payload) {
      const extracted = extractReplyText(item);
      if (extracted) return extracted;
    }
    return null;
  }

  if (payload && typeof payload === 'object') {
    const obj = payload as Record<string, unknown>;
    const priorityKeys = [
      'output',
      'reply',
      'response',
      'answer',
      'text',
      'message',
      'content',
      'result',
    ];

    for (const key of priorityKeys) {
      const value = obj[key];
      if (typeof value === 'string' && value.trim().length > 0) {
        return value.trim();
      }
      if (value && typeof value === 'object') {
        const nested = extractReplyText(value);
        if (nested) return nested;
      }
    }

    if (obj.data) {
      const nestedData = extractReplyText(obj.data);
      if (nestedData) return nestedData;
    }
  }

  return null;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/n8n-chat', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';
    const rawSessionId = typeof body?.sessionId === 'string' ? body.sessionId.trim() : '';
    const mode = body?.mode === 'test' ? 'test' : 'production';

    if (!rawMessage) {
      res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
      return;
    }

    if (rawMessage.length > 2000) {
      res.status(400).json({ error: 'Pesan terlalu panjang (maksimal 2.000 karakter).' });
      return;
    }

    const safeSessionId = /^[a-zA-Z0-9_-]{4,64}$/.test(rawSessionId)
      ? rawSessionId
      : `lk-${Date.now()}`;

    const targetUrl = WEBHOOK_URLS[mode];
    if (!isAllowedWebhookUrl(targetUrl)) {
      res.status(500).json({ error: 'Konfigurasi alamat webhook tidak valid.' });
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000);

    try {
      const upstream = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain;q=0.9',
        },
        body: JSON.stringify({
          chatInput: rawMessage,
          message: rawMessage,
          text: rawMessage,
          sessionId: safeSessionId,
          source: 'LestariKita Web',
          mode,
          timestamp: new Date().toISOString(),
        }),
        signal: controller.signal,
      });

      const contentType = upstream.headers.get('content-type') || '';
      const rawText = await upstream.text();

      if (!upstream.ok) {
        if (upstream.status === 404 && mode === 'test') {
          res.status(502).json({
            error:
              'Webhook Test n8n belum aktif. Klik "Execute workflow" atau "Listen for test event" di editor n8n terlebih dahulu, atau alihkan ke mode Production.',
          });
          return;
        }
        if (upstream.status === 404 && mode === 'production') {
          res.status(502).json({
            error:
              'Webhook Production n8n belum aktif (404). Pastikan workflow di n8n sudah diaktifkan (toggle Active).',
          });
          return;
        }

        res.status(502).json({
          error: `Webhook n8n merespons dengan status ${upstream.status}. Periksa kembali alur workflow di n8n.`,
        });
        return;
      }

      let parsed: unknown = rawText;
      if (contentType.includes('application/json')) {
        try {
          parsed = JSON.parse(rawText);
        } catch {
          parsed = rawText;
        }
      } else {
        try {
          parsed = JSON.parse(rawText);
        } catch {
          parsed = rawText;
        }
      }

      const reply = extractReplyText(parsed);

      if (!reply) {
        res.status(200).json({
          reply:
            'Pesan Anda sudah diterima oleh webhook n8n, namun workflow belum mengembalikan teks balasan. Pastikan node "Respond to Webhook" atau output balasan telah diatur di n8n.',
          mode,
        });
        return;
      }

      res.status(200).json({ reply, mode });
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        res.status(504).json({
          error: 'Waktu tunggu webhook n8n habis. Coba kirim ulang pesan Anda.',
        });
        return;
      }
      res.status(502).json({
        error: 'Tidak dapat terhubung ke server webhook n8n saat ini. Pastikan layanan n8n aktif.',
      });
    } finally {
      clearTimeout(timeoutId);
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build belum tersedia.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LestariKita server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
