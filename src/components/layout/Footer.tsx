import { Link } from "react-router-dom";
import { ArrowUp, Mail, ShieldCheck } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { usePortfolio } from "../../context/PortfolioContext";

export function Footer() {
  const { profile } = usePortfolio();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-20 mt-24 border-t border-[var(--border)] bg-[var(--bg-elevated)]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-2xl font-bold text-[var(--text)]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-violet-600 font-mono-tech text-sm font-bold text-white">
                DK
              </span>
              {profile.name}
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              {profile.summary}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dhinesh Kumar on GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] transition hover:border-cyan-400 hover:text-cyan-400"
              >
                <FaGithub size={18} />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dhinesh Kumar on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] transition hover:border-cyan-400 hover:text-cyan-400"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email Dhinesh Kumar"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] transition hover:border-cyan-400 hover:text-cyan-400"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li><Link to="/about" className="hover:text-cyan-400">About</Link></li>
              <li><Link to="/projects" className="hover:text-cyan-400">Projects</Link></li>
              <li><Link to="/skills" className="hover:text-cyan-400">Skills</Link></li>
              <li><Link to="/experience" className="hover:text-cyan-400">Experience</Link></li>
              <li><Link to="/certifications" className="hover:text-cyan-400">Certifications</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li><Link to="/articles" className="hover:text-cyan-400">Technical Articles</Link></li>
              <li><Link to="/ai-lab" className="hover:text-cyan-400">AI Laboratory</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-400">Contact</Link></li>
              <li>
                <a href="/sitemap.xml" className="hover:text-cyan-400">
                  Sitemap
                </a>
              </li>
              <li>
                <Link to="/admin/login" className="inline-flex items-center gap-1.5 hover:text-violet-400">
                  <ShieldCheck size={14} />
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name} ({profile.alternateName}) · {profile.location}</p>
          <button
            type="button"
            onClick={scrollTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-[var(--text-secondary)] transition hover:border-cyan-400 hover:text-cyan-400"
          >
            Back to top
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
