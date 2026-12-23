import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  Code2,
  Copy,
  Download,
  Home,
  Mail,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { useTheme } from "../../context/ThemeContext";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteItem {
  id: string;
  label: string;
  subtitle: string;
  group: "Pages" | "Projects" | "Articles" | "Actions";
  keywords: string;
  icon: typeof Home;
  run: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const { projects, blogPosts, profile } = usePortfolio();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedMsg, setCopiedMsg] = useState("");

  const handleClose = useCallback(() => {
    setQuery("");
    setActiveIdx(0);
    setCopiedMsg("");
    onClose();
  }, [onClose]);

  const items = useMemo<PaletteItem[]>(() => {
    const go = (path: string) => {
      navigate(path);
      handleClose();
    };

    const pageItems: PaletteItem[] = [
      { id: "p-home", label: "Home", subtitle: "Overview & interactive hero", group: "Pages", keywords: "home overview", icon: Home, run: () => go("/") },
      { id: "p-about", label: "About Me", subtitle: "Biography, education & background", group: "Pages", keywords: "about profile bio education", icon: User, run: () => go("/about") },
      { id: "p-projects", label: "Projects", subtitle: "Case studies & live deployments", group: "Pages", keywords: "projects portfolio work", icon: Code2, run: () => go("/projects") },
      { id: "p-skills", label: "Technical Skills", subtitle: "React.js, Node.js, PostgreSQL, Python, AI & UI/UX", group: "Pages", keywords: "skills stack languages databases", icon: Sparkles, run: () => go("/skills") },
      { id: "p-exp", label: "Experience & Internships", subtitle: "Zigainfotech, TechnoHacks & client work", group: "Pages", keywords: "experience internship ziga techno", icon: Briefcase, run: () => go("/experience") },
      { id: "p-articles", label: "Technical Articles", subtitle: "Architecture & engineering notes", group: "Pages", keywords: "articles blog writing", icon: BookOpen, run: () => go("/articles") },
      { id: "p-ai", label: "AI Laboratory", subtitle: "AI Portfolio Assistant & developer terminal", group: "Pages", keywords: "ai lab assistant terminal", icon: Sparkles, run: () => go("/ai-lab") },
      { id: "p-certs", label: "Certifications", subtitle: "IBM AI Agents, Naan Mudhalvan, Ziga & more", group: "Pages", keywords: "certifications credentials ibm", icon: Award, run: () => go("/certifications") },
      { id: "p-contact", label: "Contact", subtitle: "Send an enquiry or connect", group: "Pages", keywords: "contact email message hire", icon: Mail, run: () => go("/contact") },
      { id: "p-admin", label: "Admin Portal", subtitle: "Protected CMS dashboard login", group: "Pages", keywords: "admin dashboard login", icon: ShieldCheck, run: () => go("/admin/login") },
    ];

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      label: p.title,
      subtitle: p.tagline,
      group: "Projects",
      keywords: `${p.title} ${p.technologies.join(" ")} ${p.category}`,
      icon: Code2,
      run: () => go(`/projects/${p.slug}`),
    }));

    const blogItems: PaletteItem[] = blogPosts.map((b) => ({
      id: `blog-${b.slug}`,
      label: b.title,
      subtitle: `${b.category} · ${b.readingTime}`,
      group: "Articles",
      keywords: `${b.title} ${b.tags.join(" ")}`,
      icon: BookOpen,
      run: () => go(`/articles/${b.slug}`),
    }));

    const actionItems: PaletteItem[] = [
      {
        id: "act-theme",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Theme`,
        subtitle: "Toggle visual appearance",
        group: "Actions",
        keywords: "theme dark light mode",
        icon: theme === "dark" ? Sun : Moon,
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: "act-cv",
        label: "Download Resume PDF",
        subtitle: profile.resumeUrl,
        group: "Actions",
        keywords: "resume cv pdf download",
        icon: Download,
        run: () => {
          const a = document.createElement("a");
          a.href = profile.resumeUrl;
          a.download = "Dhinesh-Kumar-Resume.pdf";
          a.click();
          onClose();
        },
      },
      {
        id: "act-copy-email",
        label: "Copy Email Address",
        subtitle: profile.email,
        group: "Actions",
        keywords: "copy email mail",
        icon: Copy,
        run: () => {
          void navigator.clipboard?.writeText(profile.email);
          setCopiedMsg("Email copied to clipboard");
          window.setTimeout(onClose, 500);
        },
      },
    ];

    return [...pageItems, ...projectItems, ...blogItems, ...actionItems];
  }, [projects, blogPosts, profile, theme, toggleTheme, navigate, onClose, handleClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 12);
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIdx, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-sm"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-2xl overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search size={18} className="text-cyan-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                placeholder="Search pages, projects, blog articles, or actions..."
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-[var(--text-secondary)] hover:bg-slate-500/10"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {copiedMsg && (
                <div className="mb-2 rounded-lg bg-emerald-500/15 px-3 py-2 text-xs font-medium text-emerald-400">
                  {copiedMsg}
                </div>
              )}

              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-[var(--text-secondary)]">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                        active
                          ? "bg-gradient-to-r from-cyan-500/15 to-violet-500/15 text-[var(--text)]"
                          : "text-[var(--text-secondary)] hover:bg-slate-500/5"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-cyan-400">
                          <Icon size={15} />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-[var(--text)]">
                            {item.label}
                          </div>
                          <div className="truncate text-xs text-[var(--text-secondary)]">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-md border border-[var(--border)] px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2 font-mono-tech text-[11px] text-[var(--text-muted)]">
              <span>Navigate with ↑ ↓ and Enter</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
