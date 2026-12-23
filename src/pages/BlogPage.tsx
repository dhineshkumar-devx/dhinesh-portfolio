import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, Search } from "lucide-react";
import { PageMeta } from "../components/common/PageMeta";
import { SectionHeading } from "../components/common/SectionHeading";
import { usePortfolio } from "../context/PortfolioContext";

export default function BlogPage() {
  const { blogPosts } = usePortfolio();
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  const allTags = useMemo(() => {
    const tags = new Set<string>(["All"]);
    blogPosts.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return Array.from(tags);
  }, [blogPosts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesTag = selectedTag === "All" || post.tags.includes(selectedTag);
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesTag && matchesQuery;
    });
  }, [blogPosts, query, selectedTag]);

  return (
    <>
      <PageMeta
        title="Technical Articles"
        description="Original technical articles and architecture notes by Dhinesh Kumar covering backend systems, AI pipelines, computer vision, DevOps practices, and application security."
        path="/articles"
        pageType="CollectionPage"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Articles", path: "/articles" },
        ]}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Technical Articles"
          title="Engineering Notes & Architecture"
          description="Original write-ups grounded in real production builds—database concurrency, computer vision streaming, and backend security."
        />

        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedTag === tag
                    ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white"
                    : "glass-panel text-[var(--text-secondary)] hover:text-[var(--text)]"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search blog posts"
              className="glass-panel w-full rounded-xl py-2.5 pl-10 pr-4 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <article
              key={post.slug}
              className="glass-panel flex flex-col rounded-3xl p-6 transition hover:-translate-y-1 hover:border-cyan-400/40"
            >
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-cyan-400">
                  <BookOpen size={13} />
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 font-mono-tech">
                  <Clock size={12} />
                  {post.readingTime}
                </span>
              </div>

              <Link to={`/articles/${post.slug}`} className="mt-4 block">
                <h2 className="font-display text-xl font-bold leading-snug text-[var(--text)] hover:text-cyan-400">
                  {post.title}
                </h2>
              </Link>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                {post.excerpt}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs">
                <span className="font-mono-tech text-[var(--text-muted)]">
                  {String(post.publishedAt).slice(0, 10)}
                </span>
                <Link
                  to={`/articles/${post.slug}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-cyan-400 hover:underline"
                >
                  Read Article
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
