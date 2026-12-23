import { useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Bot, Mic, MicOff, Send, ShieldCheck, Sparkles, User, Volume2 } from "lucide-react";
import {
  verifiedCertifications,
  verifiedEducation,
  verifiedExperiences,
  verifiedProfile,
  verifiedProjects,
  verifiedSkillGroups,
} from "../../../shared/verifiedData";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
  mode?: string;
}

const SUGGESTED_QUESTIONS = [
  "Who is Dhinesh?",
  "What technologies does he use?",
  "Explain his projects",
  "What internships has he completed?",
  "What certifications does he hold?",
  "How can I contact him?",
];

function localVerifiedFallback(question: string): { answer: string; sources: string[] } {
  const q = question.toLowerCase();
  if (/(who|about|dhinesh|education|college)/.test(q)) {
    return {
      answer: `${verifiedProfile.name} is a ${verifiedProfile.role} pursuing ${verifiedEducation[0].degree} at ${verifiedEducation[0].institution}. He builds full-stack React, Node.js, PostgreSQL applications and computer vision / LLM systems.`,
      sources: ["Verified Profile", "Education"],
    };
  }
  if (/(tech|skill|stack|language|database)/.test(q)) {
    return {
      answer: verifiedSkillGroups
        .map((g) => `${g.category}: ${g.skills.map((s) => s.name).join(", ")}`)
        .join(" | "),
      sources: ["Skills Matrix"],
    };
  }
  if (/(intern|experience|ziga|techno)/.test(q)) {
    return {
      answer: verifiedExperiences
        .map((e) => `${e.role} at ${e.company} (${e.period}): ${e.summary}`)
        .join("\n\n"),
      sources: ["Experience"],
    };
  }
  if (/(cert|ibm|naan|infosys|brand)/.test(q)) {
    return {
      answer: verifiedCertifications
        .map((c) => `• ${c.title} — ${c.organization} (${c.issueDate})`)
        .join("\n"),
      sources: ["Certifications"],
    };
  }
  if (/(contact|email|github|linkedin|hire)/.test(q)) {
    return {
      answer: `Email: ${verifiedProfile.email} | GitHub: ${verifiedProfile.githubUrl} | LinkedIn: ${verifiedProfile.linkedinUrl}`,
      sources: ["Contact"],
    };
  }
  return {
    answer: verifiedProjects
      .map((p) => `• ${p.title} (${p.status}): ${p.description}`)
      .join("\n\n"),
    sources: ["Verified Projects"],
  };
}

export function AiAssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I'm Dhinesh's verified AI Portfolio Assistant. Ask me about his internships, real production projects, tech stack, certifications, or how to reach him.",
      sources: ["Verified Portfolio Index"],
      mode: "ready",
    },
  ]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState("");
  const msgCounterRef = useRef(0);

  const askQuestion = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed || loading) return;

    msgCounterRef.current += 1;
    const userMsg: ChatMessage = {
      id: `u-${msgCounterRef.current}`,
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });

      if (!response.ok) {
        const err = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || "API unavailable");
      }

      const data = (await response.json()) as {
        answer: string;
        sources?: string[];
        mode?: string;
      };

      msgCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${msgCounterRef.current}`,
          role: "assistant",
          content: data.answer,
          sources: data.sources,
          mode: data.mode,
        },
      ]);
    } catch {
      const fallback = localVerifiedFallback(trimmed);
      msgCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${msgCounterRef.current}`,
          role: "assistant",
          content: fallback.answer,
          sources: fallback.sources,
          mode: "client-verified-rag",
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

  const startVoiceInput = () => {
    const SpeechRecognitionCtor =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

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

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.onstart = () => {
      setListening(true);
      setVoiceStatus("Listening...");
    };
    recognition.onend = () => {
      setListening(false);
    };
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

  const speakText = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="glass-panel flex flex-col overflow-hidden rounded-3xl shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500 to-violet-600 text-white shadow-md">
            <Bot size={20} />
          </span>
          <div>
            <h3 className="font-display text-base font-bold text-[var(--text)]">
              AI Portfolio Assistant
            </h3>
            <p className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
              Grounded exclusively on verified portfolio &amp; resume records
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono-tech text-[11px] text-emerald-500 dark:text-emerald-300">
          <ShieldCheck size={13} />
          Prompt-Guarded
        </span>
      </div>

      <div className="border-b border-[var(--border)] bg-[var(--bg)]/50 px-5 py-3">
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => void askQuestion(item)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 text-xs text-[var(--text-secondary)] transition hover:border-cyan-400 hover:text-cyan-400"
            >
              <Sparkles size={11} className="text-violet-400" />
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[380px] space-y-4 overflow-y-auto p-5">
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
            >
              {!isUser && (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                  <Bot size={16} />
                </span>
              )}

              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  isUser
                    ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white"
                    : "border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)]"
                }`}
              >
                <p className="whitespace-pre-line">{msg.content}</p>
                {!isUser && (
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {msg.sources?.map((s) => (
                        <span
                          key={s}
                          className="rounded-md bg-cyan-500/10 px-2 py-0.5 font-mono-tech text-[10px] text-cyan-500 dark:text-cyan-300"
                        >
                          {s}
                        </span>
                      ))}
                      {msg.mode && (
                        <span className="rounded-md bg-slate-500/10 px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-muted)]">
                          {msg.mode}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(msg.content)}
                      aria-label="Read response aloud"
                      className="text-[var(--text-muted)] hover:text-cyan-400"
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                )}
              </div>

              {isUser && (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]">
                  <User size={16} />
                </span>
              )}
            </motion.div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2 font-mono-tech text-xs text-cyan-400">
            <span className="h-2 w-2 animate-ping rounded-full bg-cyan-400" />
            Synthesizing verified response...
          </div>
        )}
      </div>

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
            placeholder="Ask about Dhinesh's projects, internships, tech stack, or AI experience..."
            maxLength={400}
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
            aria-label="Send question"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-50"
          >
            <Send size={16} />
          </button>
        </div>
      </form>
    </div>
  );
}
