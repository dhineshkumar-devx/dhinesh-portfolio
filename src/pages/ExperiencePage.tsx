import { motion } from "framer-motion";
import { Building2, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { PageMeta } from "../components/common/PageMeta";
import { SectionHeading } from "../components/common/SectionHeading";
import { usePortfolio } from "../context/PortfolioContext";

export default function ExperiencePage() {
  const { experiences } = usePortfolio();

  return (
    <>
      <PageMeta
        title="Experience & Internships"
        description="Verified internship and production web development experience of Dhinesh Kumar at Zigainfotech Chennai, TechnoHacks Solutions, and client deployments."
        path="/experience"
        pageType="CollectionPage"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Experience", path: "/experience" },
        ]}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Experience"
          title="Internships & Production Journey"
          description="Verified hands-on engineering internships and real client deliverables across frontend, backend APIs, and relational databases."
        />

        <div className="relative space-y-8 before:absolute before:left-4 before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-cyan-400 before:via-violet-500 before:to-transparent md:before:left-6">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative pl-12 md:pl-16"
            >
              <span className="absolute left-2 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-cyan-400 bg-[var(--bg)] md:left-3.5">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
              </span>

              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3 py-1 font-mono-tech text-xs font-medium text-cyan-400">
                        <Calendar size={12} />
                        {exp.period}
                      </span>
                      <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono-tech text-xs text-[var(--text-secondary)]">
                        {exp.mode}
                      </span>
                    </div>

                    <h2 className="mt-3 font-display text-2xl font-bold text-[var(--text)]">
                      {exp.role}
                    </h2>

                    <div className="mt-1.5 flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-violet-400">
                        <Building2 size={15} />
                        {exp.company}
                      </span>
                      {exp.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={14} className="text-cyan-400" />
                          {exp.location}
                        </span>
                      )}
                    </div>
                  </div>

                  {exp.logo && (
                    <img
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      className="h-12 w-auto rounded-xl bg-white/90 p-1.5 object-contain shadow-sm"
                    />
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--text)]"
                    >
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.image && (
                  <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)]">
                    <img
                      src={exp.image}
                      alt={`${exp.company} offline internship session`}
                      loading="lazy"
                      className="max-h-80 w-full object-cover"
                    />
                  </div>
                )}

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono-tech text-xs text-cyan-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
