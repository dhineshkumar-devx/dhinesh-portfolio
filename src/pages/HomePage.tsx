import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Bot,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Layers,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PageMeta } from "../components/common/PageMeta";
import { SectionHeading } from "../components/common/SectionHeading";
import { ProjectCard } from "../components/Projects/ProjectCard";
import { usePortfolio } from "../context/PortfolioContext";
import { HOMEPAGE_DESCRIPTION, HOMEPAGE_TITLE } from "../lib/seo";

const TECH_MARQUEE = [
  "Java",
  "AI Architecture",
  "Agentic AI & LLMs",
  "DevOps Practices",
  "Python",
  "PostgreSQL",
  "MySQL",
  "React.js",
  "Node.js",
  "JavaScript",
  "C",
  "UI/UX Design",
];

export default function HomePage() {
  const { profile, projects, skillGroups, experiences, certifications } = usePortfolio();
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <PageMeta
        title={HOMEPAGE_TITLE}
        description={HOMEPAGE_DESCRIPTION}
        path="/"
        pageType="ProfilePage"
      />

      {/* Interactive Hero */}
      <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
        <div aria-hidden="true" className="bg-tech-grid pointer-events-none absolute inset-0 opacity-45" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-violet-600/15 blur-[130px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {profile.availableForWork
                  ? "Java Developer · AI Engineer & Architect · DevOps Engineer"
                  : "Building Reliable Systems & AI Architectures"}
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                {profile.name}
                <span className="mt-2 block bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 bg-clip-text text-transparent text-2xl sm:text-3xl lg:text-4xl">
                  Java Developer | AI Engineer &amp; Architect | DevOps Engineer
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {profile.subheadline}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} className="text-cyan-400" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Code2 size={15} className="text-violet-400" />
                  {profile.degree} · UCE Villupuram
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:opacity-95"
                >
                  Explore Case Studies
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to="/ai-lab"
                  className="glass-panel inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-[var(--text)] transition hover:border-violet-400/50 hover:text-violet-400"
                >
                  <Sparkles size={16} className="text-violet-400" />
                  Launch AI Lab
                </Link>

                <a
                  href={profile.resumeUrl}
                  download="Dhinesh-Kumar-Resume.pdf"
                  className="glass-panel inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-[var(--text)] transition hover:border-cyan-400/50"
                >
                  <Download size={16} className="text-cyan-400" />
                  Download CV
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="glass-panel inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  <FaGithub size={15} />
                  dhineshkumar-devx
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="glass-panel inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  <FaLinkedin size={15} />
                  LinkedIn
                </a>
                <Link
                  to="/contact"
                  className="glass-panel inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  <Mail size={14} />
                  Contact Me
                </Link>
              </div>
            </motion.div>

            {/* Right Interactive Identity Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="relative lg:col-span-5"
            >
              <div className="glass-panel relative mx-auto max-w-md overflow-hidden rounded-[2rem] p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-widest text-cyan-400">
                      Developer Identity
                    </p>
                    <p className="font-display text-lg font-bold text-[var(--text)]">
                      {profile.name}
                    </p>
                  </div>
                  <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono-tech text-[11px] text-cyan-400">
                    B.Tech IT
                  </span>
                </div>

                <div className="relative mt-5 flex justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/25 to-violet-500/25 blur-2xl"
                  />
                  <img
                    src="/images/dhinesh-kumar.jpg"
                    alt="Dhinesh Kumar — Java Developer, AI Engineer & Architect, DevOps Engineer"
                    width={1024}
                    height={1024}
                    className="relative h-64 w-64 rounded-full border-2 border-cyan-400/40 object-cover object-top shadow-xl sm:h-72 sm:w-72"
                  />
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-3">
                    <div className="font-display text-xl font-bold text-cyan-400">
                      {projects.length}
                    </div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Projects
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-3">
                    <div className="font-display text-xl font-bold text-violet-400">2</div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Internships
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-3">
                    <div className="font-display text-xl font-bold text-emerald-400">
                      {certifications.length}
                    </div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Credentials
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Core Stack Strip */}
          <div className="mt-14 glass-panel rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {TECH_MARQUEE.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/80 px-3.5 py-1.5 font-mono-tech text-xs font-medium text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected Projects */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Production Systems & AI Research"
          description="Live client applications and real-time AI pipelines engineered with clean architecture and verified impact."
          action={
            <Link
              to="/projects"
              className="glass-panel inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-cyan-400"
            >
              View All Projects
              <ArrowRight size={15} />
            </Link>
          }
        />

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      {/* Core Technology Matrix */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Java, AI Architecture & Engineering Stack"
          description="From Java and Node.js backend systems to PostgreSQL & MySQL databases, AI-powered applications, and cloud-ready deployment workflows."
          action={
            <Link
              to="/skills"
              className="glass-panel inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-cyan-400"
            >
              View All Skills
              <ArrowRight size={15} />
            </Link>
          }
        />

        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group, idx) => {
            const icons = [Layers, Database, Cpu];
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-panel rounded-3xl p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--text)]">
                      {group.category}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)]">{group.description}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)]/80 px-3 py-1.5 text-xs font-medium text-[var(--text)]"
                    >
                      {skill.name}
                      <span className="font-mono-tech text-[10px] text-cyan-400">
                        · {skill.level}
                      </span>
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Experience & AI Lab Highlight Split */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="glass-panel rounded-3xl p-7 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
                <Briefcase size={15} />
                Experience Highlights
              </span>
              <Link to="/experience" className="text-xs font-semibold text-cyan-400 hover:underline">
                Full Timeline →
              </Link>
            </div>

            <div className="mt-6 space-y-5">
              {experiences.slice(0, 2).map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[var(--text)]">
                      {exp.role}
                    </h3>
                    <span className="rounded-full bg-cyan-500/10 px-3 py-0.5 font-mono-tech text-[11px] text-cyan-400">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-violet-400">{exp.company}</p>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{exp.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-violet-600/20 blur-3xl"
            />
            <span className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-violet-400">
              <Bot size={15} />
              AI Development &amp; Interactive Lab
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text)]">
              Explore AI Agents, Computer Vision &amp; Developer Shell
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Certified in IBM Skills Network&apos;s <em>Fundamentals of AI Agents</em> (LangGraph,
              ReAct, Tool Execution) and builder of SIGNOVA AI. Test the grounded AI Portfolio
              Assistant and interactive developer terminal directly in the AI Lab.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-4">
                <Sparkles size={18} className="text-cyan-400" />
                <div className="mt-2 font-display text-sm font-semibold text-[var(--text)]">
                  AI Q&amp;A Assistant
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Verified knowledge &amp; optional voice input
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-4">
                <Terminal size={18} className="text-violet-400" />
                <div className="mt-2 font-display text-sm font-semibold text-[var(--text)]">
                  Interactive CLI
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Inspect stack, routes &amp; credentials
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/ai-lab"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
              >
                Open AI Lab
                <ExternalLink size={14} />
              </Link>
              <Link
                to="/certifications"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-cyan-400"
              >
                <Award size={15} className="text-cyan-400" />
                View Credentials
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="glass-panel relative overflow-hidden rounded-3xl p-8 text-center sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
          />
          <h2 className="font-display text-2xl font-bold text-[var(--text)] sm:text-4xl">
            Ready to build reliable software together?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)] sm:text-base">
            Available for Java Developer, AI Engineer &amp; Architect, and DevOps Engineer roles,
            internships, and engineering collaborations.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg"
            >
              <Mail size={16} />
              Start a Conversation
            </Link>
            <a
              href={profile.resumeUrl}
              download="Dhinesh-Kumar-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text)] hover:border-cyan-400"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
