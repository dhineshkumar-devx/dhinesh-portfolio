import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Terminal as TerminalIcon } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { useTheme } from "../../context/ThemeContext";

interface TerminalLine {
  id: number;
  type: "cmd" | "out" | "accent";
  text: string;
}

export function DeveloperTerminal() {
  const navigate = useNavigate();
  const { profile, projects, experiences, certifications, skillGroups } = usePortfolio();
  const { setTheme } = useTheme();
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: 1, type: "accent", text: "dhinesh@portfolio:~$ system.boot --verified" },
    {
      id: 2,
      type: "out",
      text: "Interactive Developer Terminal ready. Type 'help' to inspect commands.",
    },
  ]);

  const append = (entries: Omit<TerminalLine, "id">[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry, idx) => ({ ...entry, id: Date.now() + idx + Math.random() })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);
    const arg = args.join(" ");

    append([{ type: "cmd", text: `dhinesh@portfolio:~$ ${trimmed}` }]);

    switch (cmd) {
      case "help":
        append([
          {
            type: "out",
            text: [
              "Available commands:",
              "  whoami        Show developer identity & degree",
              "  skills        List verified technical stack",
              "  projects      List verified projects & live links",
              "  experience    Summarize internships & client work",
              "  certs         List verified credentials",
              "  open <route>  Navigate (about, projects, skills, experience, articles, contact, ai-lab)",
              "  theme <mode>  Switch theme (dark | light)",
              "  github        Open GitHub profile",
              "  matrix        Easter egg telemetry",
              "  clear         Clear terminal output",
            ].join("\n"),
          },
        ]);
        break;
      case "whoami":
        append([
          {
            type: "out",
            text: `${profile.name} — ${profile.role}\n${profile.degree} · ${profile.college}\nLocation: ${profile.location} | Email: ${profile.email}`,
          },
        ]);
        break;
      case "skills":
        append([
          {
            type: "out",
            text: skillGroups
              .map((g) => `[${g.category}] ${g.skills.map((s) => s.name).join(", ")}`)
              .join("\n"),
          },
        ]);
        break;
      case "projects":
        append([
          {
            type: "out",
            text: projects
              .map((p, i) => `${i + 1}. ${p.title} (${p.status}) -> /projects/${p.slug}`)
              .join("\n"),
          },
        ]);
        break;
      case "experience":
        append([
          {
            type: "out",
            text: experiences
              .map((e) => `• ${e.role} @ ${e.company} (${e.period})`)
              .join("\n"),
          },
        ]);
        break;
      case "certs":
        append([
          {
            type: "out",
            text: certifications
              .map((c) => `• ${c.title} — ${c.organization} (${c.issueDate})`)
              .join("\n"),
          },
        ]);
        break;
      case "open": {
        const clean = arg.replace(/^\//, "");
        const target = clean === "" || clean === "home" ? "/" : `/${clean}`;
        append([{ type: "accent", text: `Navigating to ${target}...` }]);
        navigate(target);
        break;
      }
      case "theme":
        if (arg === "dark" || arg === "light") {
          setTheme(arg);
          append([{ type: "accent", text: `Theme switched to ${arg}.` }]);
        } else {
          append([{ type: "out", text: "Usage: theme dark | theme light" }]);
        }
        break;
      case "github":
        window.open(profile.githubUrl, "_blank", "noopener,noreferrer");
        append([{ type: "accent", text: `Opened ${profile.githubUrl}` }]);
        break;
      case "matrix":
        append([
          {
            type: "accent",
            text: "01000100 01001011 :: All systems verified. Press Ctrl+K anytime for Command Palette.",
          },
        ]);
        break;
      case "clear":
        setLines([]);
        break;
      default:
        append([{ type: "out", text: `Unknown command '${cmd}'. Type 'help' for available commands.` }]);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-800 bg-[#060a16] text-slate-100 shadow-2xl">
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#0b1124] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-500" />
          <span className="h-3 w-3 rounded-full bg-amber-400" />
          <span className="h-3 w-3 rounded-full bg-emerald-500" />
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono-tech text-xs text-slate-400">
            <TerminalIcon size={13} className="text-cyan-400" />
            dhinesh-shell — zsh
          </span>
        </div>
        <div className="flex gap-1.5">
          {["whoami", "skills", "projects", "certs"].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => runCommand(preset)}
              className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono-tech text-[11px] text-cyan-300 hover:border-cyan-400"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="h-72 overflow-y-auto p-5 font-mono-tech text-xs leading-relaxed sm:text-[13px]">
        {lines.map((line) => (
          <pre
            key={line.id}
            className={`mb-2 whitespace-pre-wrap break-words ${
              line.type === "cmd"
                ? "text-cyan-300"
                : line.type === "accent"
                ? "text-violet-300"
                : "text-slate-300"
            }`}
          >
            {line.text}
          </pre>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-slate-800 bg-[#080d1d] px-4 py-3 font-mono-tech text-xs"
      >
        <span className="shrink-0 text-emerald-400">dhinesh@portfolio:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type 'help', 'projects', 'open contact'..."
          aria-label="Developer terminal command input"
          className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
        />
      </form>
    </div>
  );
}
