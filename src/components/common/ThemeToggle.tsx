import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative flex h-9 w-16 items-center rounded-full border border-[var(--border)] bg-slate-200/80 p-1 transition-colors dark:bg-slate-900"
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-400 to-violet-500 text-slate-950 shadow-sm transition-transform duration-300 ${
          isDark ? "translate-x-0" : "translate-x-7"
        }`}
      >
        {isDark ? <Moon size={14} /> : <Sun size={14} />}
      </span>
      <span className="pointer-events-none ml-auto mr-1.5 text-[var(--text-muted)]">
        {isDark ? <Sun size={13} /> : null}
      </span>
    </button>
  );
}
