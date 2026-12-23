import { type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { PageMeta } from "../components/common/PageMeta";
import { usePortfolio } from "../context/PortfolioContext";
import { buildArticleSchema } from "../lib/seo";

/** Safe inline formatter supporting **bold** and `code` without dangerouslySetInnerHTML. */
function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[var(--text)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono-tech text-[0.9em] text-cyan-500 dark:text-cyan-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { blogPosts, profile } = usePortfolio();

  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-24 text-center">
        <PageMeta
          title="Article Not Found"
          description="Requested technical article was not found."
          path={slug ? `/articles/${slug}` : "/articles"}
          noindex
        />
        <div className="glass-panel rounded-3xl p-10">
          <h1 className="font-display text-3xl font-bold text-[var(--text)]">Article Not Found</h1>
          <Link
            to="/articles"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft size={16} />
            Back to Articles
          </Link>
        </div>
      </section>
    );
  }

  const blocks = post.content.split(/\n\n+/);

  return (
    <>
      <PageMeta
        title={post.title}
        description={post.excerpt}
        path={`/articles/${post.slug}`}
        ogType="article"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Articles", path: "/articles" },
          { name: post.title, path: `/articles/${post.slug}` },
        ]}
        extraSchema={[buildArticleSchema(post)]}
      />

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[var(--text-muted)]">
          <Link to="/" className="hover:text-cyan-400">Home</Link>
          <span>/</span>
          <Link to="/articles" className="hover:text-cyan-400">Articles</Link>
          <span>/</span>
          <span className="text-[var(--text)]">{post.title}</span>
        </nav>

        <Link
          to="/articles"
          className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-cyan-400 hover:underline"
        >
          <ArrowLeft size={14} />
          All Articles
        </Link>

        <div className="mt-6 glass-panel rounded-3xl p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-4 font-mono-tech text-xs text-[var(--text-secondary)]">
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-400">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={13} />
              {String(post.publishedAt).slice(0, 10)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} />
              {post.readingTime}
            </span>
            <span>By {profile.name}</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-base text-[var(--text-secondary)]">{post.excerpt}</p>

          <div className="mt-5 flex flex-wrap gap-2 border-b border-[var(--border)] pb-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tech text-xs text-[var(--text-secondary)]"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-7 space-y-5 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
            {blocks.map((block, index) => {
              const lines = block.split("\n");
              if (lines[0]?.startsWith("### ")) {
                const heading = lines[0].replace(/^###\s+/, "");
                const rest = lines.slice(1).filter(Boolean);
                return (
                  <div key={index} className="space-y-3 pt-3">
                    <h2 className="font-display text-xl font-bold text-[var(--text)]">
                      {heading}
                    </h2>
                    {rest.length > 0 && rest.every((l) => l.trim().startsWith("- ")) ? (
                      <ul className="list-disc space-y-2 pl-5">
                        {rest.map((item, liIdx) => (
                          <li key={liIdx}>{renderInline(item.trim().replace(/^-\s+/, ""))}</li>
                        ))}
                      </ul>
                    ) : rest.length > 0 ? (
                      <p>{renderInline(rest.join(" "))}</p>
                    ) : null}
                  </div>
                );
              }
              if (lines.every((l) => l.trim().startsWith("- "))) {
                return (
                  <ul key={index} className="list-disc space-y-2 pl-5">
                    {lines.map((item, liIdx) => (
                      <li key={liIdx}>{renderInline(item.trim().replace(/^-\s+/, ""))}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={index}>{renderInline(block)}</p>;
            })}
          </div>
        </div>
      </article>
    </>
  );
}
