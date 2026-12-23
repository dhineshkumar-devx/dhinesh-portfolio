import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Download, Menu, Sparkles, X } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { ThemeToggle } from "../common/ThemeToggle";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/skills", label: "Skills" },
  { to: "/experience", label: "Experience" },
  { to: "/articles", label: "Articles" },
  { to: "/ai-lab", label: "AI Lab", accent: true },
  { to: "/contact", label: "Contact" },
];

interface NavbarProps {
  onOpenPalette: () => void;
}

export function Navbar({ onOpenPalette }: NavbarProps) {
  const { profile } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--surface)] shadow-sm backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5 font-display text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-violet-600 font-mono-tech text-sm font-bold text-white shadow-md shadow-cyan-500/20">
            DK
          </span>
          <span>
            Dhinesh<span className="text-cyan-400">.</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative whitespace-nowrap rounded-xl px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
                  isActive
                    ? "text-cyan-500 dark:text-cyan-300"
                    : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {item.accent && <Sparkles size={13} className="text-violet-400" />}
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl border border-cyan-500/25 bg-cyan-500/10"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-cyan-500/40 hover:text-[var(--text)] xl:px-3"
          >
            <Command size={13} />
            <span className="hidden font-mono-tech xl:inline">Ctrl K</span>
          </button>

          <ThemeToggle />

          <a
            href={profile.resumeUrl}
            download="Dhinesh-Kumar-Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-cyan-500/15 transition hover:opacity-95 xl:px-4 xl:text-sm"
          >
            <Download size={14} />
            Resume
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Search commands"
            className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-2 text-[var(--text-secondary)]"
          >
            <Command size={18} />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-2 text-[var(--text)]"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-6 shadow-2xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="grid gap-1.5">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                      isActive
                        ? "border border-cyan-500/25 bg-cyan-500/10 text-cyan-500 dark:text-cyan-300"
                        : "text-[var(--text-secondary)] hover:bg-slate-500/10 hover:text-[var(--text)]"
                    }`
                  }
                >
                  <span className="inline-flex items-center gap-2">
                    {item.accent && <Sparkles size={15} className="text-violet-400" />}
                    {item.label}
                  </span>
                </NavLink>
              ))}
              <NavLink
                to="/certifications"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                    isActive
                      ? "border border-cyan-500/25 bg-cyan-500/10 text-cyan-500 dark:text-cyan-300"
                      : "text-[var(--text-secondary)] hover:bg-slate-500/10 hover:text-[var(--text)]"
                  }`
                }
              >
                Credentials
              </NavLink>
            </nav>

            <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-5">
              <ThemeToggle />
              <a
                href={profile.resumeUrl}
                download="Dhinesh-Kumar-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Download size={15} />
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
