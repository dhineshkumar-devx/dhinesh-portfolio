import { useState, type FormEvent } from "react";
import { CheckCircle2, Download, Mail, MapPin, Send, ShieldCheck } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { z } from "zod";
import { PageMeta } from "../components/common/PageMeta";
import { SectionHeading } from "../components/common/SectionHeading";
import { usePortfolio } from "../context/PortfolioContext";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().max(120).pipe(z.email("Please enter a valid email address")),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters").max(140),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000),
});

export default function ContactPage() {
  const { profile } = usePortfolio();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const parsed = contactSchema.safeParse({ name, email, subject, message });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Please complete all fields.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setError(data.error || "Unable to submit right now.");
        return;
      }

      setSuccess(data.message || "Enquiry recorded securely. Thank you for reaching out!");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setError(
        `Backend API unreachable right now. You can reach Dhinesh directly at ${profile.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Contact"
        description="Contact Dhinesh Kumar — Java Developer, AI Engineer & Architect, and DevOps Engineer — for engineering roles, AI architecture, or project collaborations."
        path="/contact"
        pageType="ContactPage"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="Let's Build Together"
          description="Send a project enquiry, role opportunity, or technical collaboration note. All submissions are schema-validated and rate-limited."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-4 lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-500 dark:text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Available for Work &amp; Internships
              </div>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-4 transition hover:border-cyan-400"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                    <Mail size={18} />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[11px] uppercase text-[var(--text-muted)]">
                      Email
                    </div>
                    <div className="truncate text-sm font-semibold text-[var(--text)]">
                      {profile.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <div className="font-mono-tech text-[11px] uppercase text-[var(--text-muted)]">
                      Location
                    </div>
                    <div className="text-sm font-semibold text-[var(--text)]">
                      {profile.location}
                    </div>
                  </div>
                </div>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-4 transition hover:border-cyan-400"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-500/10 text-[var(--text)]">
                    <FaGithub size={18} />
                  </span>
                  <div>
                    <div className="font-mono-tech text-[11px] uppercase text-[var(--text-muted)]">
                      GitHub
                    </div>
                    <div className="text-sm font-semibold text-[var(--text)]">
                      github.com/dhineshkumar-devx
                    </div>
                  </div>
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-4 transition hover:border-cyan-400"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400">
                    <FaLinkedin size={18} />
                  </span>
                  <div>
                    <div className="font-mono-tech text-[11px] uppercase text-[var(--text-muted)]">
                      LinkedIn
                    </div>
                    <div className="text-sm font-semibold text-[var(--text)]">
                      Dhinesh Kumar
                    </div>
                  </div>
                </a>
              </div>

              <a
                href={profile.resumeUrl}
                download="Dhinesh-Kumar-Resume.pdf"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-cyan-400"
              >
                <Download size={16} className="text-cyan-400" />
                Download Resume PDF
              </a>
            </div>
          </div>

          {/* Validated Form */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-[var(--text)]">
                Send an Enquiry
              </h2>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-emerald-400">
                <ShieldCheck size={14} />
                Zod + Rate-Limited
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)] focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)] focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Java / AI / DevOps Role or Project Enquiry"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)] focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, timeline, or idea..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)] focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-400">
                  {error}
                </div>
              )}

              {success && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
                  <CheckCircle2 size={16} />
                  {success}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-95 disabled:opacity-60"
              >
                <Send size={15} />
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
