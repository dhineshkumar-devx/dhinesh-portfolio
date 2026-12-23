import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle2, ExternalLink, Eye, X } from "lucide-react";
import { PageMeta } from "../components/common/PageMeta";
import { SectionHeading } from "../components/common/SectionHeading";
import { usePortfolio } from "../context/PortfolioContext";
import type { CertificationItem } from "../../shared/verifiedData";

const CERT_CATEGORIES = ["All", "AI & Agents", "Full Stack", "UI/UX Design", "Data & Languages"] as const;

export default function CertificationsPage() {
  const { certifications } = usePortfolio();
  const [category, setCategory] = useState<(typeof CERT_CATEGORIES)[number]>("All");
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);

  const filtered = useMemo(
    () =>
      category === "All"
        ? certifications
        : certifications.filter((c) => c.category === category),
    [certifications, category]
  );

  return (
    <>
      <PageMeta
        title="Certifications & Credentials"
        description="Verified technical certifications and internship credentials of Dhinesh Kumar, including IBM Skills Network AI Agents, Ziga Infotech, Naan Mudhalvan, and Infosys Springboard."
        path="/certifications"
        pageType="CollectionPage"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Certifications", path: "/certifications" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Verified Credentials"
          title="Certifications & Learning Achievements"
          description="Authentic certificates backed by real scan documents, credential IDs, and verified resume records."
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {CERT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                category === cat
                  ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white"
                  : "glass-panel text-[var(--text-secondary)] hover:text-[var(--text)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="glass-panel flex flex-col overflow-hidden rounded-3xl"
            >
              {cert.image ? (
                <button
                  type="button"
                  onClick={() => setPreviewCert(cert)}
                  className="group relative aspect-[16/11] w-full overflow-hidden border-b border-[var(--border)] bg-slate-900/50 text-left"
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/70 px-3 py-1 font-mono-tech text-[11px] text-white backdrop-blur-md">
                    <Eye size={12} />
                    Inspect
                  </span>
                </button>
              ) : (
                <div className="flex aspect-[16/11] w-full flex-col items-center justify-center border-b border-[var(--border)] bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/15 p-6 text-center">
                  <Award size={36} className="text-cyan-400" />
                  <span className="mt-3 font-mono-tech text-xs uppercase tracking-widest text-[var(--text-secondary)]">
                    {cert.organization}
                  </span>
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-cyan-500/10 px-3 py-1 font-mono-tech text-[11px] text-cyan-400">
                    {cert.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-500 dark:text-emerald-300">
                    <CheckCircle2 size={13} />
                    Verified
                  </span>
                </div>

                <h2 className="mt-3 font-display text-lg font-bold text-[var(--text)]">
                  {cert.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{cert.organization}</p>
                <p className="mt-1 font-mono-tech text-xs text-[var(--text-muted)]">
                  Issued: {cert.issueDate}
                </p>

                {cert.credentialId && (
                  <p className="mt-2 truncate font-mono-tech text-[11px] text-[var(--text-muted)]">
                    ID: {cert.credentialId}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  {cert.image && (
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="text-xs font-semibold text-cyan-400 hover:underline"
                    >
                      View Certificate
                    </button>
                  )}
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-violet-400 hover:underline"
                    >
                      Verify Credential
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {previewCert && previewCert.image && (
        <div
          onClick={() => setPreviewCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={previewCert.title}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-w-4xl w-full overflow-hidden rounded-3xl p-4 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[var(--text)]">
                  {previewCert.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {previewCert.organization} · {previewCert.issueDate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="rounded-xl border border-[var(--border)] p-2 text-[var(--text)]"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={previewCert.image}
              alt={previewCert.title}
              className="max-h-[75vh] w-full rounded-2xl object-contain bg-white"
            />
          </div>
        </div>
      )}
    </>
  );
}
