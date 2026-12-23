import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PageMeta } from "../components/common/PageMeta";
import { SectionHeading } from "../components/common/SectionHeading";
import { ProjectCard } from "../components/Projects/ProjectCard";
import { usePortfolio } from "../context/PortfolioContext";

const CATEGORIES = ["All", "Full Stack", "AI & ML", "Frontend & UI"] as const;

export default function ProjectsPage() {
  const { projects } = usePortfolio();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCat = category === "All" || p.category === category;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [projects, category, query]);

  return (
    <>
      <PageMeta
        title="Projects & Case Studies"
        description="Explore verified production projects and AI applications by Dhinesh Kumar, including Dr. Arthi's Dentophilic Centre, ON OFF Dance Studio, SIGNOVA AI, and CodeAlpha AI builds."
        path="/projects"
        pageType="CollectionPage"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Projects"
          title="Case Studies & Live Deployments"
          description="Verified repositories and live production applications by Dhinesh Kumar—with architecture breakdowns, challenges, and technical contributions."
        />

        {/* Filter & Search Bar */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  category === cat
                    ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-md"
                    : "glass-panel text-[var(--text-secondary)] hover:text-[var(--text)]"
                }`}
              >
                {cat}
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
              placeholder="Filter by tech or title..."
              aria-label="Filter projects"
              className="glass-panel w-full rounded-xl py-2.5 pl-10 pr-4 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              No projects match your current filter.
            </p>
          </div>
        ) : (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
