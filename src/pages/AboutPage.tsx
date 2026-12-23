import { motion } from "framer-motion";
import { Award, BookOpen, Compass, Cpu, GraduationCap, MapPin, ShieldCheck } from "lucide-react";
import { PageMeta } from "../components/common/PageMeta";
import { SectionHeading } from "../components/common/SectionHeading";
import { usePortfolio } from "../context/PortfolioContext";

const INTERESTS = [
  {
    icon: Cpu,
    title: "AI Agents & Computer Vision",
    text: "Designing MediaPipe Holistic keypoint pipelines, LangGraph/ReAct agent workflows, and grounded LLM assistants.",
  },
  {
    icon: ShieldCheck,
    title: "Backend & Security Engineering",
    text: "Building Node.js, Express, PostgreSQL, and Prisma architectures with Zod validation, HTTP-only sessions, and clean APIs.",
  },
  {
    icon: Compass,
    title: "UI/UX & Product Systems",
    text: "Translating real-world clinic and studio workflows into accessible, responsive React + TypeScript interfaces.",
  },
];

export default function AboutPage() {
  const { profile, education, skillGroups, experiences } = usePortfolio();

  return (
    <>
      <PageMeta
        title="About Dhinesh Kumar | Java Developer | AI Engineer & Architect | DevOps Engineer"
        description="Learn about Dhinesh Kumar (Dhinesh Kumar G) — Java Developer, AI Engineer & Architect, and DevOps Engineer studying B.Tech Information Technology at University College of Engineering, Villupuram."
        path="/about"
        pageType="AboutPage"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="About Me"
          title="Engineering Reliable Products from UI to Database"
          description={profile.summary}
        />

        {/* Profile Split with Real Lanyard ID Card */}
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4"
          >
            <div className="glass-panel mx-auto max-w-sm overflow-hidden rounded-3xl p-5 shadow-2xl">
              <div className="flex items-center justify-between pb-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-widest text-cyan-400">
                  Verified Identity
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>

              <div className="aspect-square overflow-hidden rounded-2xl border border-[var(--border)] bg-slate-900">
                <img
                  src="/images/dhinesh-kumar.jpg"
                  alt="Dhinesh Kumar — Java Developer, AI Engineer & Architect, DevOps Engineer"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
                <h3 className="font-display text-xl font-bold text-[var(--text)]">
                  {profile.name}
                </h3>
                <p className="text-sm font-medium text-cyan-400">{profile.role}</p>
                <p className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                  <MapPin size={13} className="text-violet-400" />
                  {profile.location}
                </p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-8 lg:col-span-8">
            <div className="glass-panel rounded-3xl p-7 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                Development Journey &amp; Goals
              </h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                <p>
                  I am <strong>Dhinesh Kumar</strong> (also credited as{" "}
                  <strong>Dhinesh Kumar G</strong>) — a{" "}
                  <strong>Java Developer</strong>,{" "}
                  <strong>AI Engineer &amp; Architect</strong>, and{" "}
                  <strong>DevOps Engineer</strong> pursuing final-year{" "}
                  <strong>B.Tech — Information Technology</strong> at{" "}
                  <strong>University College of Engineering, Villupuram</strong> (A Constituent
                  College of Anna University). My engineering focus centers on reliable backend
                  systems, relational databases, practical AI architectures, and modern deployment
                  practices.
                </p>
                <p>
                  Through my one-month offline internship at{" "}
                  <strong>Zigainfotech, Chennai</strong> and online internship at{" "}
                  <strong>TechnoHacks Solutions</strong>, along with live client websites for Dr.
                  Arthi&apos;s Dentophilic Centre and ON OFF Dance Studio, I have delivered real
                  production web platforms from architecture through deployment.
                </p>
                <p>
                  Alongside Java, Python, PostgreSQL, and MySQL engineering, I design AI-powered
                  and agentic LLM workflows—including <strong>SIGNOVA AI</strong>, CodeAlpha AI
                  projects, and IBM Skills Network&apos;s{" "}
                  <em>Fundamentals of AI Agents</em> course.
                </p>
              </div>
            </div>

            {/* Technical Interests */}
            <div className="grid gap-4 sm:grid-cols-3">
              {INTERESTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="glass-panel rounded-2xl p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                      <Icon size={18} />
                    </span>
                    <h4 className="mt-3 font-display text-base font-bold text-[var(--text)]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Education Timeline */}
        <div className="mt-16">
          <SectionHeading
            eyebrow="Education"
            title="Academic Background"
            description="Formal foundations in Information Technology and software engineering."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {education.map((item) => (
              <div key={item.degree} className="glass-panel rounded-3xl p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                    <GraduationCap size={20} />
                  </span>
                  <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono-tech text-[11px] text-cyan-400">
                    {item.period}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[var(--text)]">
                  {item.degree}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{item.institution}</p>
                {item.detail && (
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2.5 py-1 font-mono-tech text-xs font-medium text-emerald-500 dark:text-emerald-300">
                    <Award size={12} />
                    {item.detail}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills Matrix */}
        <div className="mt-16">
          <SectionHeading
            eyebrow="Skills Matrix"
            title="Technologies & Tools"
            description="Verified technical capabilities across frontend, backend, relational databases, and AI."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.category} className="glass-panel rounded-3xl p-6">
                <h3 className="font-display text-lg font-bold text-[var(--text)]">
                  {group.category}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{group.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-3.5 py-2 text-sm"
                    >
                      <span className="font-medium text-[var(--text)]">{skill.name}</span>
                      <span className="font-mono-tech text-[11px] text-cyan-400">
                        {skill.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Career Snapshot Timeline */}
        <div className="mt-16">
          <SectionHeading
            eyebrow="Career Timeline"
            title="Milestones & Practical Experience"
          />
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-6 md:flex-row md:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tech text-xs font-semibold text-cyan-400">
                      {exp.period}
                    </span>
                    <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] text-[var(--text-secondary)]">
                      {exp.mode}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[var(--text)]">
                    {exp.role} · <span className="text-violet-400">{exp.company}</span>
                  </h3>
                  <p className="mt-1.5 max-w-3xl text-sm text-[var(--text-secondary)]">
                    {exp.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 md:max-w-xs md:justify-end">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                    >
                      <BookOpen size={10} className="mr-1 inline text-cyan-400" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
