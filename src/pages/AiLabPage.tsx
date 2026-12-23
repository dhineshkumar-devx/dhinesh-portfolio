import { Link } from "react-router-dom";
import { ArrowUpRight, Bot, Cpu, Layers, ShieldAlert, Sparkles } from "lucide-react";
import { AiAssistantChat } from "../components/ai/AiAssistantChat";
import { DeveloperTerminal } from "../components/ai/DeveloperTerminal";
import { PageMeta } from "../components/common/PageMeta";
import { SectionHeading } from "../components/common/SectionHeading";

const EXPERIMENTS = [
  {
    title: "SIGNOVA AI — Real-Time ISL Recognition",
    tag: "Computer Vision + LLM",
    summary:
      "543-landmark MediaPipe Holistic extraction streamed over FastAPI WebSockets into PyTorch sequence models (ST-GCN / Transformer / Bi-LSTM), paired with an LLM sentence synthesizer.",
    to: "/projects/signova-ai",
  },
  {
    title: "LangGraph & ReAct AI Agents (IBM Skills Network)",
    tag: "Agentic Workflows",
    summary:
      "Tool-executing ReAct agents, self-reflective deep research loops in LangGraph, and Reflexion architectures completed via Cognitive Class (Dec 09, 2026).",
    to: "/certifications",
  },
  {
    title: "CodeAlpha AI Prototypes",
    tag: "Applied ML",
    summary:
      "Language Translation Tool (FastAPI + Neural TTS) and Music Generation with AI (PyTorch LSTM + music21) published on GitHub.",
    to: "/projects/codealpha-language-translation-tool",
  },
];

export default function AiLabPage() {
  return (
    <>
      <PageMeta
        title="AI Laboratory"
        description="Interactive AI Portfolio Assistant, developer terminal, and verified AI & computer vision projects by Dhinesh Kumar."
        path="/ai-lab"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "AI Lab", path: "/ai-lab" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="AI Laboratory"
          title="Multilingual AI Assistant & Developer Shell"
          description="Ask anything about Dhinesh Kumar's verified portfolio in English, Tamil, Hindi, Spanish, French, or German — plus an interactive developer terminal and AI project showcase."
        />

        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-cyan-500/25 bg-cyan-500/5 p-4 text-xs text-[var(--text-secondary)]">
          <ShieldAlert size={18} className="mt-0.5 shrink-0 text-cyan-400" />
          <p>
            <strong>Transparency &amp; Security:</strong> All AI Assistant queries are validated
            server-side, rate-limited, and guarded against prompt injection. When no external
            paid LLM API key is configured on the backend, responses run via deterministic verified
            retrieval over portfolio records rather than fabricating external LLM state.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AiAssistantChat />
          </div>
          <div className="space-y-6 lg:col-span-5">
            <DeveloperTerminal />

            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-violet-400">
                <Sparkles size={14} />
                Quick Tip
              </div>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Press{" "}
                <kbd className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono-tech text-xs text-[var(--text)]">
                  Ctrl + K
                </kbd>{" "}
                anywhere on the site to open the Command Palette, or use the microphone button in
                the assistant for optional browser voice input.
              </p>
            </div>
          </div>
        </div>

        {/* AI Experiment Showcase */}
        <div className="mt-16">
          <SectionHeading
            eyebrow="Experiments & Pipelines"
            title="Verified AI Engineering Work"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {EXPERIMENTS.map((exp, idx) => {
              const icons = [Cpu, Bot, Layers];
              const Icon = icons[idx % icons.length];
              return (
                <div key={exp.title} className="glass-panel flex flex-col rounded-3xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                      <Icon size={20} />
                    </span>
                    <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono-tech text-[11px] text-cyan-400">
                      {exp.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[var(--text)]">
                    {exp.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.summary}
                  </p>
                  <div className="mt-5 pt-3 border-t border-[var(--border)]">
                    <Link
                      to={exp.to}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:underline"
                    >
                      Inspect Details
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
