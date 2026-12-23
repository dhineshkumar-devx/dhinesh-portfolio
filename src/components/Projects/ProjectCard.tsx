import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { ProjectItem } from "../../../shared/verifiedData";

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const isLive = project.status.toLowerCase().startsWith("live");

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group glass-panel flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-500/40 hover:shadow-2xl hover:shadow-cyan-500/10"
    >
      <Link to={`/projects/${project.slug}`} className="relative block overflow-hidden bg-slate-950/60">
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-elevated)]/90 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {project.category}
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden">
          {project.image && project.image !== "/og-image.png" ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-[#0b1530] to-violet-950/70 p-6 text-center">
              <Layers size={36} className="text-cyan-400" />
              <p className="mt-3 font-display text-lg font-bold text-white">{project.title}</p>
              <p className="mt-1 font-mono-tech text-xs text-cyan-300/80">{project.tagline}</p>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-tech text-[11px] font-medium ${
              isLive
                ? "bg-emerald-500/15 text-emerald-500 dark:text-emerald-300"
                : "bg-violet-500/15 text-violet-600 dark:text-violet-300"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${isLive ? "bg-emerald-400" : "bg-violet-400"}`} />
            {project.status}
          </span>
        </div>

        <Link to={`/projects/${project.slug}`} className="mt-4 block">
          <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text)] transition-colors group-hover:text-cyan-400">
            {project.title}
          </h3>
        </Link>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-500 hover:text-cyan-400 dark:text-cyan-300"
          >
            Case Study
            <ArrowUpRight size={15} />
          </Link>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-cyan-400 hover:text-[var(--text)]"
              >
                <FaGithub size={14} />
                Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
              >
                Live
                <ExternalLink size={13} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
