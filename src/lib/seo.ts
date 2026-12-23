import { verifiedProfile, type BlogPostItem, type ProjectItem } from "../../shared/verifiedData";

export const SITE_URL = "https://dhinesh-kumar.vercel.app";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PROFILE_IMAGE_URL = `${SITE_URL}/images/dhinesh-kumar.jpg`;
export const DEFAULT_OG_IMAGE = PROFILE_IMAGE_URL;
export const HOMEPAGE_TITLE =
  "Dhinesh Kumar | Java Developer | AI Engineer & Architect | DevOps Engineer";
export const HOMEPAGE_DESCRIPTION =
  "Dhinesh Kumar is a Java Developer, AI Engineer & Architect, and DevOps Engineer building reliable backend systems, AI-powered applications, and scalable cloud-ready web platforms.";

export function formatCanonicalUrl(path = "/"): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

export function buildPersonSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: verifiedProfile.name,
    alternateName: verifiedProfile.alternateName,
    url: `${SITE_URL}/`,
    image: PROFILE_IMAGE_URL,
    jobTitle: "Java Developer, AI Engineer & Architect, DevOps Engineer",
    description: HOMEPAGE_DESCRIPTION,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Villupuram",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University College of Engineering, Villupuram",
    },
    knowsAbout: [
      "Java",
      "AI Engineering",
      "AI Architecture",
      "Agentic AI",
      "Large Language Models",
      "DevOps",
      "React.js",
      "Node.js",
      "JavaScript",
      "TypeScript",
      "PostgreSQL",
      "MySQL",
      "Python",
      "C",
      "HTML",
      "CSS",
      "UI/UX Design",
    ],
    sameAs: [verifiedProfile.linkedinUrl, verifiedProfile.githubUrl],
  };
}

export function buildWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: "Dhinesh Kumar | Java Developer | AI Engineer & Architect | DevOps Engineer",
    alternateName: "Dhinesh Kumar G Portfolio",
    description: HOMEPAGE_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: formatCanonicalUrl(item.path),
    })),
  };
}

export function buildWebPageSchema(options: {
  title: string;
  description: string;
  path: string;
  type?: "WebPage" | "ProfilePage" | "CollectionPage" | "ContactPage" | "AboutPage";
}) {
  const url = formatCanonicalUrl(options.path);
  return {
    "@type": options.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: options.title,
    description: options.description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
  };
}

export function buildProjectSchema(project: ProjectItem) {
  const url = formatCanonicalUrl(`/projects/${project.slug}`);
  const imgUrl =
    project.image && project.image !== "/og-image.png"
      ? project.image.startsWith("http")
        ? project.image
        : `${SITE_URL}${project.image}`
      : PROFILE_IMAGE_URL;
  return {
    "@type": "SoftwareSourceCode",
    "@id": `${url}#software`,
    name: project.title,
    description: project.description,
    url: project.liveUrl || url,
    ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
    programmingLanguage: project.technologies,
    author: { "@id": PERSON_ID },
    creator: { "@id": PERSON_ID },
    image: imgUrl,
  };
}

export function buildArticleSchema(post: BlogPostItem) {
  const url = formatCanonicalUrl(`/articles/${post.slug}`);
  return {
    "@type": "TechArticle",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    keywords: post.tags.join(", "),
    articleSection: post.category,
    inLanguage: "en",
  };
}

export function buildRouteGraph(options: {
  title: string;
  description: string;
  path: string;
  pageType?: "WebPage" | "ProfilePage" | "CollectionPage" | "ContactPage" | "AboutPage";
  breadcrumbs?: BreadcrumbItem[];
  extraNodes?: Record<string, unknown>[];
}) {
  const graph: Record<string, unknown>[] = [
    buildPersonSchema(),
    buildWebSiteSchema(),
    buildWebPageSchema({
      title: options.title,
      description: options.description,
      path: options.path,
      type: options.pageType,
    }),
  ];

  if (options.breadcrumbs && options.breadcrumbs.length > 0) {
    graph.push(buildBreadcrumbSchema(options.breadcrumbs));
  }

  if (options.extraNodes) {
    graph.push(...options.extraNodes);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
