import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Award, Code2, Cpu, Database, Layers, Palette, Terminal } from "lucide-react";
import { PageMeta } from "../components/common/PageMeta";
import { SectionHeading } from "../components/common/SectionHeading";
import { usePortfolio } from "../context/PortfolioContext";

const FOCUS_AREAS = [
  {
    icon: Layers,
    title: "Java & Backend Engineering",
    description:
      "Core Java, Node.js, Express.js, Python FastAPI, REST APIs, relational data modeling with PostgreSQL & MySQL, and structured validation.",
  },
  {
    icon: Cpu,
    title: "AI Engineering & Architecture",
    description:
      "Applied computer vision (MediaPipe Holistic), PyTorch sequence pipelines, neural TTS tools, and IBM-certified agentic AI/LLM workflow concepts.",
  },
  {
    icon: Terminal,
    title: "DevOps & Reliable Delivery",
    description:
      "Git/GitHub workflows, environment-separated secrets, Vercel production deployment, CSP/security headers, automated tests, and build pipelines.",
  },
  {
    icon: Palette,
    title: "UI/UX Design & Modern Web",
    description:
      "Responsive mobile-first layouts, accessible semantic HTML, Tailwind CSS systems, and smooth reduced-motion-aware interactions.",
  },
];

const ACCENT_STYLES = {
  cyan: {
    bar: "from-cyan-500 to-sky-400",
    badge: "border-cyan-500/30 bg-cyan-500/10 text-cyan-500 dark:text-cyan-300",
    iconBg: "bg-cyan-500/10 text-cyan-400",
  },
  violet: {
    bar: "from-violet-500 to-indigo-400",
    badge: "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300",
    iconBg: "bg-violet-500/10 text-violet-400",
  },
  emerald: {
    bar: "from-emerald-500 to-teal-400",
    badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
    iconBg: "bg-emerald-500/10 text-emerald-400",
  },
};

export default function SkillsPage() {
  const { skillGroups, certifications } = usePortfolio();
  const groupIcons = [Code2, Terminal, Database];

  return (
    <>
      <PageMeta
        title="Technical Skills"
        description="Explore the technical skills of Dhinesh Kumar across Java development, AI engineering & architecture, DevOps practices, databases, and modern web technologies."
        path="/skills"
        pageType="CollectionPage"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Skills", path: "/skills" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Technical Skills"
          title="Languages, Frameworks & AI Stack"
          description="Structured overview of the core engineering technologies, databases, and design tools used by Dhinesh Kumar across real production builds, internships, and AI research prototypes."
        />

        {/* Core Focus Domains */}
        <div className="mb-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FOCUS_AREAS.map((area, idx) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="glass-panel rounded-3xl p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
                  <Icon size={20} />
                </span>
                <h2 className="mt-4 font-display text-lg font-bold text-[var(--text)]">
                  {area.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {area.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Categorized Animated Skill Meters */}
        <div className="grid gap-7 lg:grid-cols-3">
          {skillGroups.map((group, gIdx) => {
            const styles = ACCENT_STYLES[group.accent];
            const Icon = groupIcons[gIdx % groupIcons.length];
            return (
              <motion.section
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: gIdx * 0.08 }}
                className="glass-panel flex flex-col rounded-3xl p-7"
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${styles.iconBg}`}
                  >
                    <Icon size={20} />
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-bold text-[var(--text)]">
                      {group.category}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {group.description}
                    </p>
                  </div>
                </div>

                <ul className="mt-7 space-y-4">
                  {group.skills.map((skill, sIdx) => (
                    <li key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
                        <span className="font-semibold text-[var(--text)]">{skill.name}</span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] font-medium ${styles.badge}`}
                        >
                          {skill.level}
                        </span>
                      </div>
                      <div
                        className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800/80"
                        role="progressbar"
                        aria-label={`${skill.name} proficiency`}
                        aria-valuenow={skill.proficiency}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.proficiency}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.65, delay: sIdx * 0.05, ease: "easeOut" }}
                          className={`h-full rounded-full bg-gradient-to-r ${styles.bar}`}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.section>
            );
          })}
        </div>

        {/* Note on Visual Meters + CTA */}
        <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
          Bars reflect relative hands-on focus across Dhinesh Kumar&apos;s coursework, internships,
          and deployed projects.
        </p>

        <div className="mt-12 glass-panel flex flex-col items-start justify-between gap-6 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-8">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
              <Award size={14} />
              Verified Backing
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text)]">
              See these skills in live projects &amp; credentials
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Backed by {certifications.length} verified certificates and real GitHub repositories.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white"
            >
              View Projects
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/certifications"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-cyan-400"
            >
              Certifications
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
