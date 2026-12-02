// Vercel Serverless Function mirror of /api/n8n-chat so the n8n chat assistant
// works seamlessly on Vercel deployments as well as the local Express server.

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
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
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

function jsonResponse(data: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown> | undefined;
  try {
    const rawBody = await request.text();
    if (rawBody.length > 16384) {
      return jsonResponse({ error: 'Ukuran permintaan terlalu besar.' }, 413);
    }
    body = JSON.parse(rawBody) as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: 'Format permintaan tidak valid.' }, 400);
  }

  const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';
  const rawSessionId = typeof body?.sessionId === 'string' ? body.sessionId.trim() : '';
  const mode = body?.mode === 'test' ? 'test' : 'production';

  if (!rawMessage) {
    return jsonResponse({ error: 'Pesan tidak boleh kosong.' }, 400);
  }

  if (rawMessage.length > 2000) {
    return jsonResponse({ error: 'Pesan terlalu panjang (maksimal 2.000 karakter).' }, 400);
  }

  const safeSessionId = /^[a-zA-Z0-9_-]{4,64}$/.test(rawSessionId)
    ? rawSessionId
    : `lk-${Date.now()}`;

  const targetUrl = WEBHOOK_URLS[mode];
  if (!isAllowedWebhookUrl(targetUrl)) {
    return jsonResponse({ error: 'Konfigurasi alamat webhook tidak valid.' }, 500);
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

    const rawText = await upstream.text();

    if (!upstream.ok) {
      if (upstream.status === 404 && mode === 'test') {
        return jsonResponse(
          {
            error:
              'Webhook Test n8n belum aktif. Klik "Execute workflow" atau "Listen for test event" di editor n8n terlebih dahulu, atau alihkan ke mode Production.',
          },
          502
        );
      }
      if (upstream.status === 404 && mode === 'production') {
        return jsonResponse(
          {
            error:
              'Webhook Production n8n belum aktif (404). Pastikan workflow di n8n sudah diaktifkan (toggle Active).',
          },
          502
        );
      }

      return jsonResponse(
        {
          error: `Webhook n8n merespons dengan status ${upstream.status}. Periksa kembali alur workflow di n8n.`,
        },
        502
      );
    }

    let parsed: unknown = rawText;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = rawText;
    }

    const reply = extractReplyText(parsed);

    if (!reply) {
      return jsonResponse({
        reply:
          'Pesan Anda sudah diterima oleh webhook n8n, namun workflow belum mengembalikan teks balasan. Pastikan node "Respond to Webhook" atau output balasan telah diatur di n8n.',
        mode,
      });
    }

    return jsonResponse({ reply, mode });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      return jsonResponse(
        { error: 'Waktu tunggu webhook n8n habis. Coba kirim ulang pesan Anda.' },
        504
      );
    }
    return jsonResponse(
      { error: 'Tidak dapat terhubung ke server webhook n8n saat ini. Pastikan layanan n8n aktif.' },
      502
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
