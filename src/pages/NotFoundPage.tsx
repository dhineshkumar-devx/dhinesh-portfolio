import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import { PageMeta } from "../components/common/PageMeta";

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="404 — Page Not Found"
        description="The requested route does not exist."
        path="/404"
        noindex
      />
      <section className="mx-auto flex min-h-[65vh] max-w-2xl items-center justify-center px-4 py-20 text-center">
        <div className="glass-panel w-full rounded-3xl p-10">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
            <Compass size={28} />
          </span>
          <p className="mt-5 font-mono-tech text-xs uppercase tracking-[0.3em] text-violet-400">
            Error 404
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold text-[var(--text)]">
            Route Not Found
          </h1>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            This path isn&apos;t mapped in the portfolio router. Press{" "}
            <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono-tech text-xs">
              Ctrl + K
            </kbd>{" "}
            or head back home.
          </p>
          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft size={16} />
            Return Home
          </Link>
        </div>
      </section>
    </>
  );
}
