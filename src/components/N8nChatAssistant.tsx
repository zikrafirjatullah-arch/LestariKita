import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageSquare, RotateCcw, Send, X } from 'lucide-react';

type WebhookMode = 'production' | 'test';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  time: string;
  isError?: boolean;
}

const STARTER_PROMPTS = [
  'Bagaimana cara mulai hidup minim sampah di rumah?',
  'Ide memanfaatkan botol kaca dan kardus bekas?',
  'Takaran membuat eco-enzyme dari kulit buah?',
];

function createSessionId(): string {
  const randomPart = Math.random().toString(36).slice(2, 10);
  return `lk_${Date.now().toString(36)}_${randomPart}`;
}

function getCurrentTimeLabel(): string {
  return new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'assistant',
  text: 'Halo! Saya Asisten LestariKita yang terhubung ke alur n8n. Tanyakan seputar gaya hidup minim sampah, prinsip 5R, kompos dapur, atau ide pemanfaatan barang bekas.',
  time: getCurrentTimeLabel(),
};

export function N8nChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<WebhookMode>('production');
  const [sessionId, setSessionId] = useState<string>(() => createSessionId());
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: getCurrentTimeLabel(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setLastFailedPrompt(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/n8n-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmed,
          sessionId,
          mode,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok) {
        setLastFailedPrompt(trimmed);
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender: 'assistant',
            text:
              data.error ||
              'Maaf, terjadi kendala saat menghubungi webhook n8n. Coba lagi beberapa saat.',
            time: getCurrentTimeLabel(),
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          text:
            data.reply ||
            'Pesan berhasil dikirim ke webhook n8n, namun belum ada teks balasan.',
          time: getCurrentTimeLabel(),
        },
      ]);
    } catch {
      setLastFailedPrompt(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'assistant',
          text: 'Koneksi ke server terputus. Periksa jaringan Anda lalu coba kirim ulang.',
          time: getCurrentTimeLabel(),
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(inputValue);
  };

  const handleResetChat = () => {
    setSessionId(createSessionId());
    setLastFailedPrompt(null);
    setMessages([
      {
        ...WELCOME_MESSAGE,
        id: `welcome-${Date.now()}`,
        time: getCurrentTimeLabel(),
      },
    ]);
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {isOpen ? (
        <section
          aria-label="Asisten Chat LestariKita"
          className="flex h-[min(78vh,560px)] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-xl border border-[#C6D1C8] bg-white shadow-lg"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-[#D4DDD5] bg-[#1B4D3E] px-4 py-3.5 text-white">
            <div>
              <h2 className="font-serif text-base font-semibold tracking-tight text-white">
                Asisten LestariKita
              </h2>
              <p className="mt-0.5 text-xs text-[#CFE0D8]">
                Terhubung Webhook n8n <span aria-hidden="true">·</span>{' '}
                {mode === 'production' ? 'Production' : 'Test'}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleResetChat}
                aria-label="Mulai ulang percakapan"
                title="Mulai ulang percakapan"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#CFE0D8] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup asisten chat"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#CFE0D8] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Webhook Mode Switcher (Production / Test) */}
          <div className="flex items-center justify-between gap-3 border-b border-[#E5EBE5] bg-[#F8FAF8] px-4 py-2">
            <span className="text-xs text-[#4A594F]">Trigger n8n</span>
            <div
              role="group"
              aria-label="Pilih mode webhook n8n"
              className="flex items-center gap-1 rounded-md bg-[#E5EBE5] p-0.5"
            >
              <button
                type="button"
                onClick={() => setMode('production')}
                className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1B4D3E] ${
                  mode === 'production'
                    ? 'bg-white text-[#131B16] shadow-xs'
                    : 'text-[#4A594F] hover:text-[#131B16]'
                }`}
              >
                Production
              </button>
              <button
                type="button"
                onClick={() => setMode('test')}
                className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1B4D3E] ${
                  mode === 'test'
                    ? 'bg-white text-[#131B16] shadow-xs'
                    : 'text-[#4A594F] hover:text-[#131B16]'
                }`}
              >
                Test URL
              </button>
            </div>
          </div>

          {/* Messages List */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F8FAF8] px-4 py-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                    msg.sender === 'user'
                      ? 'bg-[#1B4D3E] text-white'
                      : msg.isError
                        ? 'border border-[#E2B4B4] bg-[#FDF4F4] text-[#7A1E1F]'
                        : 'border border-[#D4DDD5] bg-white text-[#131B16]'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-1 font-mono text-[11px] text-[#6B7A70] tabular-nums">
                  {msg.sender === 'user' ? 'Anda' : 'Asisten'} · {msg.time}
                </span>
              </div>
            ))}

            {isLoading && (
              <div className="flex flex-col items-start">
                <div className="rounded-lg border border-[#D4DDD5] bg-white px-3.5 py-2.5 text-sm text-[#4A594F]">
                  Memproses balasan dari n8n…
                </div>
              </div>
            )}

            {lastFailedPrompt && !isLoading && (
              <div className="flex justify-start">
                <button
                  type="button"
                  onClick={() => void sendMessage(lastFailedPrompt)}
                  className="text-xs font-medium text-[#1B4D3E] underline underline-offset-4 hover:text-[#13382D]"
                >
                  Coba kirim ulang pesan terakhir
                </button>
              </div>
            )}

            {/* Starter Suggestions (shown before user sends first message) */}
            {messages.length === 1 && !isLoading && (
              <div className="pt-2">
                <p className="text-xs font-medium text-[#4A594F]">Contoh pertanyaan:</p>
                <div className="mt-2 flex flex-col gap-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-md border border-[#D4DDD5] bg-white px-3 py-2 text-left text-xs text-[#131B16] transition-colors hover:border-[#1B4D3E] hover:bg-[#E6F0EC]/40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1B4D3E]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#D4DDD5] bg-white p-3"
          >
            <label htmlFor="n8n-chat-input" className="sr-only">
              Tulis pesan untuk asisten
            </label>
            <input
              ref={inputRef}
              id="n8n-chat-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Tulis pertanyaan Anda..."
              maxLength={2000}
              disabled={isLoading}
              className="min-h-[42px] flex-1 rounded-md border border-[#C6D1C8] bg-white px-3 py-2 text-sm text-[#131B16] placeholder:text-[#7E8E83] focus:border-[#1B4D3E] focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]/20 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || inputValue.trim().length === 0}
              aria-label="Kirim pesan"
              className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-md bg-[#1B4D3E] text-white transition-colors hover:bg-[#13382D] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg border border-[#13382D] bg-[#1B4D3E] px-4 py-2.5 text-sm font-semibold text-white shadow-md whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#13382D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          Tanya Asisten
        </button>
      )}
    </div>
  );
}
