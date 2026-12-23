import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Lightbulb,
  Target,
  Wrench,
  X,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { PageMeta } from "../components/common/PageMeta";
import { usePortfolio } from "../context/PortfolioContext";
import { buildProjectSchema, DEFAULT_OG_IMAGE, SITE_URL } from "../lib/seo";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = usePortfolio();
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-24 text-center">
      <PageMeta
        title="Project Not Found"
        description="Requested project case study was not found."
        path={slug ? `/projects/${slug}` : "/projects"}
        noindex
      />
        <div className="glass-panel rounded-3xl p-10">
          <h1 className="font-display text-3xl font-bold text-[var(--text)]">
            Project Case Study Not Found
          </h1>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            The project URL you requested does not match an active case study.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageMeta
        title={project.title}
        description={project.description}
        path={`/projects/${project.slug}`}
        ogImage={
          project.image && project.image.startsWith("http")
            ? project.image
            : project.image
            ? `${SITE_URL}${project.image}`
            : DEFAULT_OG_IMAGE
        }
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ]}
        extraSchema={[buildProjectSchema(project)]}
      />

      <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[var(--text-muted)]">
          <Link to="/" className="hover:text-cyan-400">Home</Link>
          <span>/</span>
          <Link to="/projects" className="hover:text-cyan-400">Projects</Link>
          <span>/</span>
          <span className="text-[var(--text)]">{project.title}</span>
        </nav>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-cyan-400 hover:underline"
        >
          <ArrowLeft size={14} />
          All Projects
        </Link>

        {/* Header */}
        <header className="mt-6 glass-panel rounded-3xl p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono-tech text-xs text-cyan-400">
              {project.category}
            </span>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono-tech text-xs text-emerald-500 dark:text-emerald-300">
              {project.status}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 text-lg font-medium text-violet-400">{project.tagline}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
            {project.overview}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg"
              >
                Live Deployment
                <ExternalLink size={15} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-cyan-400"
              >
                <FaGithub size={16} />
                View Source Code
              </a>
            )}
          </div>
        </header>

        {/* Hero Screenshot */}
        {project.image && project.image !== "/og-image.png" && (
          <div className="mt-8 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-2xl">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="max-h-[540px] w-full object-cover object-top"
            />
          </div>
        )}

        {/* Problem & Solution */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="glass-panel rounded-3xl p-7">
            <div className="flex items-center gap-2.5 text-rose-400">
              <Target size={19} />
              <h2 className="font-display text-xl font-bold text-[var(--text)]">
                Problem Statement
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.problemStatement}
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-7">
            <div className="flex items-center gap-2.5 text-emerald-400">
              <Lightbulb size={19} />
              <h2 className="font-display text-xl font-bold text-[var(--text)]">
                Engineered Solution
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Architecture & Contribution */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="glass-panel rounded-3xl p-7">
            <div className="flex items-center gap-2.5 text-cyan-400">
              <Cpu size={19} />
              <h2 className="font-display text-xl font-bold text-[var(--text)]">
                System Architecture
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.architecture}
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-7">
            <div className="flex items-center gap-2.5 text-violet-400">
              <Wrench size={19} />
              <h2 className="font-display text-xl font-bold text-[var(--text)]">
                My Contribution
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.contribution}
            </p>
          </div>
        </div>

        {/* Objectives, Features, Challenges */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="glass-panel rounded-3xl p-6">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">
              Project Objectives
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              {project.objectives.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel rounded-3xl p-6">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">Key Features</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              {project.features.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Layers size={16} className="mt-0.5 shrink-0 text-violet-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel rounded-3xl p-6">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">
              Engineering Challenges
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              {project.challenges.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mt-6 glass-panel rounded-3xl p-7">
          <h3 className="font-display text-lg font-bold text-[var(--text)]">Technology Stack</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-1.5 font-mono-tech text-xs text-cyan-400"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Gallery if available */}
        {project.gallery.length > 1 && (
          <div className="mt-10">
            <h2 className="font-display text-2xl font-bold text-[var(--text)]">
              Interface Screenshots
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {project.gallery.map((img) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setLightboxImage(img)}
                  className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] text-left"
                >
                  <img
                    src={img}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    className="aspect-video w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </article>

      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close screenshot preview"
            className="absolute right-6 top-6 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X size={20} />
          </button>
          <img
            src={lightboxImage}
            alt="Full screenshot preview"
            className="max-h-[85vh] max-w-5xl rounded-2xl border border-white/10 object-contain"
          />
        </div>
      )}
    </>
  );
}
