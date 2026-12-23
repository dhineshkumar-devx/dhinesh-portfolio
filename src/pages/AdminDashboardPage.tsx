import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  Award,
  BookOpen,
  Briefcase,
  Code2,
  LogOut,
  Mail,
  Plus,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { PageMeta } from "../components/common/PageMeta";
import { usePortfolio } from "../context/PortfolioContext";

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface OverviewCounts {
  projects: number;
  posts: number;
  experiences: number;
  certifications: number;
  enquiries: number;
  unreadEnquiries: number;
}

interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "NEW" | "READ" | "REPLIED" | "ARCHIVED";
  createdAt: string;
}

interface BlogRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  readingTime: string;
}

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { refreshPortfolio } = usePortfolio();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [counts, setCounts] = useState<OverviewCounts | null>(null);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [posts, setPosts] = useState<BlogRecord[]>([]);
  const [activeTab, setActiveTab] = useState<"overview" | "enquiries" | "blog">("overview");
  const [statusMsg, setStatusMsg] = useState("");

  // New Blog Post quick form
  const [postTitle, setPostTitle] = useState("");
  const [postSlug, setPostSlug] = useState("");
  const [postCategory, setPostCategory] = useState("Engineering");
  const [postExcerpt, setPostExcerpt] = useState("");
  const [postContent, setPostContent] = useState("");

  const loadDashboardData = useCallback(async () => {
    const [ovRes, enqRes, postRes] = await Promise.all([
      fetch("/api/admin/overview", { credentials: "include" }),
      fetch("/api/admin/enquiries", { credentials: "include" }),
      fetch("/api/admin/posts", { credentials: "include" }),
    ]);

    if (ovRes.ok) {
      const d = (await ovRes.json()) as { counts: OverviewCounts };
      setCounts(d.counts);
    }
    if (enqRes.ok) {
      const d = (await enqRes.json()) as { items: EnquiryRecord[] };
      setEnquiries(d.items);
    }
    if (postRes.ok) {
      const d = (await postRes.json()) as { items: BlogRecord[] };
      setPosts(d.items);
    }
  }, []);

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await fetch("/api/auth/me", { credentials: "include" });
        if (!res.ok) {
          navigate("/admin/login");
          return;
        }
        const data = (await res.json()) as { user: AdminUser };
        setUser(data.user);
        await loadDashboardData();
      } catch {
        navigate("/admin/login");
      } finally {
        setChecking(false);
      }
    };
    void verify();
  }, [navigate, loadDashboardData]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    navigate("/admin/login");
  };

  const updateEnquiryStatus = async (id: string, status: EnquiryRecord["status"]) => {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await loadDashboardData();
      setStatusMsg("Enquiry status updated.");
    }
  };

  const createPost = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMsg("");
    const res = await fetch("/api/admin/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        title: postTitle,
        slug: postSlug,
        category: postCategory,
        excerpt: postExcerpt,
        content: postContent,
        tags: [postCategory],
        readingTime: "4 min read",
        published: true,
      }),
    });
    if (res.ok) {
      setPostTitle("");
      setPostSlug("");
      setPostExcerpt("");
      setPostContent("");
      await loadDashboardData();
      await refreshPortfolio();
      setStatusMsg("Blog post published to PostgreSQL.");
    } else {
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      setStatusMsg(err.error || "Unable to create post.");
    }
  };

  const deletePost = async (id: string) => {
    const res = await fetch(`/api/admin/posts/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (res.ok) {
      await loadDashboardData();
      await refreshPortfolio();
      setStatusMsg("Post removed.");
    }
  };

  if (checking) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-center font-mono-tech text-sm text-cyan-400">
        Verifying admin session...
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title="Admin Dashboard"
        description="Protected administrative dashboard."
        path="/admin/dashboard"
        noindex
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500 to-violet-600 text-white">
              <ShieldCheck size={20} />
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold text-[var(--text)]">
                Admin Dashboard
              </h1>
              <p className="font-mono-tech text-xs text-[var(--text-secondary)]">
                Signed in as {user?.email} ({user?.role})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--text)] hover:border-rose-400 hover:text-rose-400"
          >
            <LogOut size={14} />
            Sign Out
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {(["overview", "enquiries", "blog"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold capitalize transition ${
                activeTab === tab
                  ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white"
                  : "glass-panel text-[var(--text-secondary)]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {statusMsg && (
          <div className="mt-4 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 text-xs text-cyan-400">
            {statusMsg}
          </div>
        )}

        {activeTab === "overview" && counts && (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: "Projects", value: counts.projects, icon: Code2 },
              { label: "Blog Posts", value: counts.posts, icon: BookOpen },
              { label: "Experiences", value: counts.experiences, icon: Briefcase },
              { label: "Credentials", value: counts.certifications, icon: Award },
              { label: "Unread Enquiries", value: counts.unreadEnquiries, icon: Mail },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.label} className="glass-panel rounded-2xl p-5">
                  <Icon size={18} className="text-cyan-400" />
                  <div className="mt-3 font-display text-3xl font-bold text-[var(--text)]">
                    {card.value}
                  </div>
                  <div className="mt-1 font-mono-tech text-xs text-[var(--text-muted)]">
                    {card.label}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "enquiries" && (
          <div className="mt-6 space-y-4">
            {enquiries.length === 0 ? (
              <div className="glass-panel rounded-3xl p-10 text-center text-sm text-[var(--text-secondary)]">
                No contact enquiries recorded yet.
              </div>
            ) : (
              enquiries.map((item) => (
                <div key={item.id} className="glass-panel rounded-2xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--text)]">
                        {item.subject}
                      </h3>
                      <p className="font-mono-tech text-xs text-cyan-400">
                        {item.name} · {item.email}
                      </p>
                    </div>
                    <select
                      aria-label="Enquiry status"
                      value={item.status}
                      onChange={(e) =>
                        void updateEnquiryStatus(item.id, e.target.value as EnquiryRecord["status"])
                      }
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs text-[var(--text)]"
                    >
                      <option value="NEW">NEW</option>
                      <option value="READ">READ</option>
                      <option value="REPLIED">REPLIED</option>
                      <option value="ARCHIVED">ARCHIVED</option>
                    </select>
                  </div>
                  <p className="mt-3 text-sm text-[var(--text-secondary)]">{item.message}</p>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "blog" && (
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={createPost}
              className="glass-panel space-y-4 rounded-3xl p-6 lg:col-span-6"
            >
              <h2 className="font-display text-lg font-bold text-[var(--text)]">
                Publish New Article
              </h2>
              <input
                type="text"
                required
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                placeholder="Article Title"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)]"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={postSlug}
                  onChange={(e) => setPostSlug(e.target.value)}
                  placeholder="url-slug-format"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)]"
                />
                <input
                  type="text"
                  required
                  value={postCategory}
                  onChange={(e) => setPostCategory(e.target.value)}
                  placeholder="Category"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)]"
                />
              </div>
              <input
                type="text"
                required
                value={postExcerpt}
                onChange={(e) => setPostExcerpt(e.target.value)}
                placeholder="Short excerpt"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)]"
              />
              <textarea
                rows={5}
                required
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="Markdown / article body..."
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white"
              >
                <Plus size={15} />
                Publish Post
              </button>
            </form>

            <div className="space-y-3 lg:col-span-6">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="glass-panel flex items-center justify-between gap-4 rounded-2xl p-4"
                >
                  <div>
                    <h3 className="font-display text-sm font-bold text-[var(--text)]">
                      {post.title}
                    </h3>
                    <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                      /{post.slug} · {post.category}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void deletePost(post.id)}
                    aria-label={`Delete ${post.title}`}
                    className="rounded-lg border border-[var(--border)] p-2 text-rose-400 hover:bg-rose-500/10"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
