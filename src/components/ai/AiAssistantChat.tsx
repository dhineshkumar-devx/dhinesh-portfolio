import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Check,
  Copy,
  Globe,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  User,
  Volume2,
} from "lucide-react";
import {
  answerPortfolioQuestion,
  LANGUAGE_LABELS,
  LANGUAGE_TTS_LOCALES,
  type ResolvedLanguage,
  type SupportedLanguage,
} from "../../../shared/portfolioAi";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  language?: ResolvedLanguage;
}

const LANGUAGE_OPTIONS: SupportedLanguage[] = ["auto", "en", "ta", "hi", "es", "fr", "de"];

const STARTER_PROMPTS = [
  "What is his name?",
  "Tell me about SIGNOVA AI",
  "What skills does he have?",
  "How can I contact him?",
];

/** Safe inline renderer supporting **bold**, `code`, *italic*, and clickable URLs. */
function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)]+|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[var(--text)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-[var(--bg)] px-1 py-0.5 font-mono-tech text-[0.9em] text-cyan-500 dark:text-cyan-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all text-cyan-500 underline decoration-cyan-500/40 underline-offset-2 hover:text-cyan-400"
        >
          {part}
        </a>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic opacity-90">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

function renderMessageContent(content: string): ReactNode {
  const blocks = content.split(/\n\n+/);
  return (
    <div className="space-y-2.5">
      {blocks.map((block, bIdx) => {
        const lines = block.split("\n");
        if (lines.every((l) => /^[-•]\s+/.test(l.trim()))) {
          return (
            <ul key={bIdx} className="list-disc space-y-1 pl-4">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>{renderInline(line.trim().replace(/^[-•]\s+/, ""))}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={bIdx} className="whitespace-pre-line">
            {renderInline(block)}
          </p>
        );
      })}
    </div>
  );
}

const WELCOME_MSG: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: "Hi! Ask me anything about Dhinesh Kumar — in English, தமிழ், हिन्दी, Español, Français, or Deutsch.",
  language: "en",
};

export function AiAssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MSG]);
  const [language, setLanguage] = useState<SupportedLanguage>("auto");
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const msgCounterRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading]);

  const askQuestion = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed || loading) return;

    msgCounterRef.current += 1;
    setMessages((prev) => [
      ...prev,
      { id: `u-${msgCounterRef.current}`, role: "user", content: trimmed },
    ]);
    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed, language }),
      });

      if (!response.ok) throw new Error("API unavailable");

      const data = (await response.json()) as {
        answer: string;
        language?: ResolvedLanguage;
      };

      msgCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${msgCounterRef.current}`,
          role: "assistant",
          content: data.answer,
          language: data.language,
        },
      ]);
    } catch {
      const local = answerPortfolioQuestion(trimmed, language);
      msgCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${msgCounterRef.current}`,
          role: "assistant",
          content: local.answer,
          language: local.language,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void askQuestion(question);
  };

  const copyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard?.writeText(text.replaceAll("**", ""));
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  const resetChat = () => {
    window.speechSynthesis?.cancel();
    setMessages([WELCOME_MSG]);
    setVoiceStatus("");
  };

  const startVoiceInput = () => {
    const SpeechRecognitionCtor =
      (
        window as unknown as {
          SpeechRecognition?: new () => unknown;
          webkitSpeechRecognition?: new () => unknown;
        }
      ).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown })
        .webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setVoiceStatus("Voice recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognitionCtor() as {
      lang: string;
      interimResults: boolean;
      onstart: () => void;
      onend: () => void;
      onerror: () => void;
      onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
      start: () => void;
    };

    recognition.lang = language === "auto" ? "en-IN" : LANGUAGE_TTS_LOCALES[language];
    recognition.interimResults = false;
    recognition.onstart = () => {
      setListening(true);
      setVoiceStatus("Listening...");
    };
    recognition.onend = () => setListening(false);
    recognition.onerror = () => {
      setListening(false);
      setVoiceStatus("Voice input cancelled or unavailable.");
    };
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) {
        setVoiceStatus("");
        void askQuestion(transcript);
      }
    };
    recognition.start();
  };

  const speakText = (text: string, msgLang?: ResolvedLanguage) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const clean = text.replace(/\*\*/g, "").replace(/`/g, "");
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = LANGUAGE_TTS_LOCALES[msgLang ?? "en"];
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="glass-panel flex flex-col overflow-hidden rounded-3xl shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500 to-violet-600 text-white shadow-md">
            <Bot size={18} />
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-[var(--text)]">
              Dhinesh AI
            </h2>
            <p className="text-[11px] text-[var(--text-secondary)]">
              Ask naturally in any supported language
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={resetChat}
          aria-label="New conversation"
          title="New chat"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] transition hover:border-cyan-400 hover:text-cyan-400"
        >
          <RotateCcw size={13} />
          New chat
        </button>
      </div>

      {/* Compact Language Switcher */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--border)] bg-[var(--bg)]/40 px-5 py-2">
        <Globe size={13} className="mr-1 text-cyan-400" />
        {LANGUAGE_OPTIONS.map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => setLanguage(code)}
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
              language === code
                ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white"
                : "text-[var(--text-secondary)] hover:bg-slate-500/10 hover:text-[var(--text)]"
            }`}
          >
            {LANGUAGE_LABELS[code]}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="h-[420px] space-y-4 overflow-y-auto p-5">
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
            >
              {!isUser && (
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                  <Bot size={14} />
                </span>
              )}

              <div className={`max-w-[84%] ${isUser ? "" : "space-y-1.5"}`}>
                <div
                  className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    isUser
                      ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white"
                      : "text-[var(--text)]"
                  }`}
                >
                  {isUser ? (
                    <p className="whitespace-pre-line">{msg.content}</p>
                  ) : (
                    renderMessageContent(msg.content)
                  )}
                </div>

                {!isUser && msg.id !== "welcome" && (
                  <div className="flex items-center gap-2 pl-2">
                    <button
                      type="button"
                      onClick={() => void copyMessage(msg.id, msg.content)}
                      aria-label="Copy reply"
                      className="rounded-lg p-1 text-[var(--text-muted)] transition hover:bg-slate-500/10 hover:text-[var(--text)]"
                    >
                      {copiedId === msg.id ? (
                        <Check size={13} className="text-emerald-400" />
                      ) : (
                        <Copy size={13} />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => speakText(msg.content, msg.language)}
                      aria-label="Read aloud"
                      className="rounded-lg p-1 text-[var(--text-muted)] transition hover:bg-slate-500/10 hover:text-[var(--text)]"
                    >
                      <Volume2 size={13} />
                    </button>
                  </div>
                )}
              </div>

              {isUser && (
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]">
                  <User size={14} />
                </span>
              )}
            </motion.div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2 pl-10 text-xs text-[var(--text-muted)]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            Typing...
          </div>
        )}

        {/* Calm starters shown only before the first question */}
        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 pl-10 pt-1">
            {STARTER_PROMPTS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => void askQuestion(item)}
                className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs text-[var(--text-secondary)] transition hover:border-cyan-400 hover:text-[var(--text)]"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/80 p-4"
      >
        {voiceStatus && (
          <p className="mb-2 font-mono-tech text-[11px] text-cyan-400">{voiceStatus}</p>
        )}
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Message Dhinesh AI..."
            maxLength={400}
            aria-label="Message Dhinesh AI"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-cyan-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={startVoiceInput}
            aria-label={listening ? "Voice input active" : "Speak question"}
            className={`rounded-xl border p-2.5 transition ${
              listening
                ? "border-rose-500 bg-rose-500/15 text-rose-400"
                : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:border-cyan-400 hover:text-cyan-400"
            }`}
          >
            {listening ? <MicOff size={18} /> : <Mic size={18} />}
          </button>
          <button
            type="submit"
            disabled={loading || !question.trim()}
            aria-label="Send message"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-50"
          >
            <Send size={16} />
          </button>
        </div>
      </form>
    </div>
  );
}
