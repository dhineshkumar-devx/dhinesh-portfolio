import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const publicDir = path.join(rootDir, "public");

const SITE_URL = "https://dhinesh-kumar.vercel.app";
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
const BUILD_DATE = new Date().toISOString().slice(0, 10);

const PERSON_SCHEMA = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Dhinesh Kumar",
  alternateName: "Dhinesh Kumar G",
  url: `${SITE_URL}/`,
  image: DEFAULT_OG_IMAGE,
  jobTitle: "Software Developer",
  description:
    "Software developer specializing in full-stack web development, AI-powered applications, agentic AI workflows, modern web technologies, and UI/UX design.",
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
    "React.js",
    "Node.js",
    "JavaScript",
    "TypeScript",
    "PostgreSQL",
    "MySQL",
    "Java",
    "C",
    "Python",
    "HTML",
    "CSS",
    "UI/UX Design",
    "Full Stack Web Development",
    "Artificial Intelligence",
    "Agentic AI",
    "Large Language Models",
  ],
  sameAs: [
    "https://www.linkedin.com/in/dhinesh-kumar-240479304/",
    "https://github.com/dhineshkumar-devx",
  ],
};

const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "Dhinesh Kumar — Software Developer Portfolio",
  alternateName: "Dhinesh Kumar G Portfolio",
  description:
    "Dhinesh Kumar is a software developer specializing in full-stack web development, AI-powered applications, modern web technologies and user-focused digital experiences.",
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

const ROUTES = [
  {
    path: "/",
    title: "Dhinesh Kumar | Software Developer & AI Enthusiast",
    description:
      "Dhinesh Kumar is a software developer specializing in full-stack web development, AI-powered applications, modern web technologies and user-focused digital experiences.",
    pageType: "ProfilePage",
    priority: "1.0",
    changefreq: "weekly",
    lastmod: BUILD_DATE,
  },
  {
    path: "/about",
    title: "About Dhinesh Kumar | Dhinesh Kumar",
    description:
      "Learn about Dhinesh Kumar (Dhinesh Kumar G), a Software Developer and B.Tech Information Technology student at University College of Engineering, Villupuram.",
    pageType: "AboutPage",
    priority: "0.9",
    changefreq: "monthly",
    lastmod: BUILD_DATE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ],
  },
  {
    path: "/projects",
    title: "Projects & Case Studies | Dhinesh Kumar",
    description:
      "Explore verified production projects and AI applications by Dhinesh Kumar, including Dr. Arthi's Dentophilic Centre, ON OFF Dance Studio, SIGNOVA AI, and CodeAlpha AI builds.",
    pageType: "CollectionPage",
    priority: "0.9",
    changefreq: "weekly",
    lastmod: BUILD_DATE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
    ],
  },
  {
    path: "/projects/dr-arthis-dentophilic-centre",
    title: "Dr. Arthi's Dentophilic Centre | Dhinesh Kumar",
    description:
      "Dual-system full-stack dental clinic website and clinical practice management portal built with React.js, Node.js, Express.js, and Tailwind CSS.",
    pageType: "WebPage",
    ogImage: `${SITE_URL}/projects/dental-clinic.png`,
    priority: "0.8",
    changefreq: "monthly",
    lastmod: BUILD_DATE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
      { name: "Dr. Arthi's Dentophilic Centre", path: "/projects/dr-arthis-dentophilic-centre" },
    ],
  },
  {
    path: "/projects/onoff-dance-studio",
    title: "ON OFF Dance Studio | Dhinesh Kumar",
    description:
      "Responsive business website for ON OFF Dance Studio in Madipakkam, Chennai featuring Western & Classical masters, batch schedules, and admissions enquiries.",
    pageType: "WebPage",
    ogImage: `${SITE_URL}/projects/dance-studio.png`,
    priority: "0.8",
    changefreq: "monthly",
    lastmod: BUILD_DATE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
      { name: "ON OFF Dance Studio", path: "/projects/onoff-dance-studio" },
    ],
  },
  {
    path: "/projects/signova-ai",
    title: "SIGNOVA AI — Indian Sign Language Research System | Dhinesh Kumar",
    description:
      "Accessibility-focused full-stack AI research system with MediaPipe Holistic landmarks, FastAPI WebSockets, PyTorch sequence pipelines, PostgreSQL, and a 3D ISL avatar prototype.",
    pageType: "WebPage",
    priority: "0.8",
    changefreq: "monthly",
    lastmod: BUILD_DATE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
      { name: "SIGNOVA AI", path: "/projects/signova-ai" },
    ],
  },
  {
    path: "/projects/codealpha-language-translation-tool",
    title: "Language Translation Tool | Dhinesh Kumar",
    description:
      "Multi-engine FastAPI language translator supporting 38+ languages with neural text-to-speech playback (edge-tts), auto-detect, and responsive dark/light UI.",
    pageType: "WebPage",
    priority: "0.7",
    changefreq: "monthly",
    lastmod: BUILD_DATE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
      { name: "Language Translation Tool", path: "/projects/codealpha-language-translation-tool" },
    ],
  },
  {
    path: "/projects/codealpha-music-generation-ai",
    title: "Music Generation with AI | Dhinesh Kumar",
    description:
      "Interactive PyTorch LSTM symbolic music generation studio built with music21 and FastAPI, exporting WAV audio and MIDI tracks with a Piano Roll visualizer.",
    pageType: "WebPage",
    priority: "0.7",
    changefreq: "monthly",
    lastmod: BUILD_DATE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
      { name: "Music Generation with AI", path: "/projects/codealpha-music-generation-ai" },
    ],
  },
  {
    path: "/projects/dhinesh-developer-platform",
    title: "Dhinesh Kumar Developer Platform | Dhinesh Kumar",
    description:
      "Multi-page personal identity platform built with React 19, TypeScript, Express, Prisma, PostgreSQL, Schema.org JSON-LD, and a grounded AI Portfolio Assistant.",
    pageType: "WebPage",
    priority: "0.7",
    changefreq: "monthly",
    lastmod: BUILD_DATE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
      { name: "Developer Platform", path: "/projects/dhinesh-developer-platform" },
    ],
  },
  {
    path: "/skills",
    title: "Technical Skills | Dhinesh Kumar",
    description:
      "Explore the technical skills of Dhinesh Kumar: React.js, Node.js, JavaScript, PostgreSQL, MySQL, Java, C, Python, HTML, CSS, UI/UX Design, and AI-powered applications.",
    pageType: "CollectionPage",
    priority: "0.85",
    changefreq: "monthly",
    lastmod: BUILD_DATE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Skills", path: "/skills" },
    ],
  },
  {
    path: "/experience",
    title: "Experience & Internships | Dhinesh Kumar",
    description:
      "Verified internship and production web development experience of Dhinesh Kumar at Zigainfotech Chennai, TechnoHacks Solutions, and client deployments.",
    pageType: "CollectionPage",
    priority: "0.85",
    changefreq: "monthly",
    lastmod: BUILD_DATE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Experience", path: "/experience" },
    ],
  },
  {
    path: "/articles",
    title: "Technical Articles | Dhinesh Kumar",
    description:
      "Original technical articles and architecture notes by Dhinesh Kumar covering full-stack systems, AI pipelines, computer vision, and application security.",
    pageType: "CollectionPage",
    priority: "0.85",
    changefreq: "weekly",
    lastmod: BUILD_DATE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Articles", path: "/articles" },
    ],
  },
  {
    path: "/articles/preventing-double-bookings-dual-system-clinic-architecture",
    title: "Preventing Double Bookings in a Dual-System Dental Clinic Ecosystem | Dhinesh Kumar",
    description:
      "Architectural lessons from building both a public patient booking website and an internal clinic management portal for Dr. Arthi's Dentophilic Centre.",
    pageType: "WebPage",
    ogType: "article",
    priority: "0.7",
    changefreq: "monthly",
    lastmod: "2026-11-18",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Articles", path: "/articles" },
      {
        name: "Preventing Double Bookings in a Dual-System Dental Clinic Ecosystem",
        path: "/articles/preventing-double-bookings-dual-system-clinic-architecture",
      },
    ],
  },
  {
    path: "/articles/signova-ai-mediapipe-holistic-to-3d-avatar-architecture",
    title: "Designing SIGNOVA AI: From 543 Landmarks to a 3D ISL Signing Prototype | Dhinesh Kumar",
    description:
      "How combining MediaPipe Holistic keypoint extraction, FastAPI WebSockets, PyTorch sequence pipelines, and a Three.js avatar creates a grounded Indian Sign Language research platform.",
    pageType: "WebPage",
    ogType: "article",
    priority: "0.7",
    changefreq: "monthly",
    lastmod: "2026-12-01",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Articles", path: "/articles" },
      {
        name: "Designing SIGNOVA AI",
        path: "/articles/signova-ai-mediapipe-holistic-to-3d-avatar-architecture",
      },
    ],
  },
  {
    path: "/articles/security-first-full-stack-portfolio-architecture",
    title: "Designing a Security-First Full Stack Developer Platform | Dhinesh Kumar",
    description:
      "Moving beyond static brochure sites: HTTP-only session cookies, Zod request validation, Helmet CSP headers, technical SEO, and grounded AI assistants.",
    pageType: "WebPage",
    ogType: "article",
    priority: "0.7",
    changefreq: "monthly",
    lastmod: "2026-12-10",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Articles", path: "/articles" },
      {
        name: "Security-First Full Stack Portfolio Architecture",
        path: "/articles/security-first-full-stack-portfolio-architecture",
      },
    ],
  },
  {
    path: "/ai-lab",
    title: "AI Laboratory | Dhinesh Kumar",
    description:
      "Interactive AI Portfolio Assistant, developer terminal, and verified AI & computer vision projects by Dhinesh Kumar.",
    pageType: "WebPage",
    priority: "0.8",
    changefreq: "weekly",
    lastmod: BUILD_DATE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "AI Lab", path: "/ai-lab" },
    ],
  },
  {
    path: "/certifications",
    title: "Certifications & Credentials | Dhinesh Kumar",
    description:
      "Verified technical certifications and internship credentials of Dhinesh Kumar, including IBM Skills Network AI Agents, Ziga Infotech, Naan Mudhalvan, and Infosys Springboard.",
    pageType: "CollectionPage",
    priority: "0.8",
    changefreq: "monthly",
    lastmod: BUILD_DATE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Certifications", path: "/certifications" },
    ],
  },
  {
    path: "/contact",
    title: "Contact | Dhinesh Kumar",
    description:
      "Contact Dhinesh Kumar for software developer roles, full-stack web development projects, or AI application collaborations.",
    pageType: "ContactPage",
    priority: "0.8",
    changefreq: "monthly",
    lastmod: BUILD_DATE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ],
  },
];

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function canonicalFor(routePath) {
  return routePath === "/" ? `${SITE_URL}/` : `${SITE_URL}${routePath}`;
}

function buildSitemapXml() {
  const urls = ROUTES.map(
    (route) => `  <url>
    <loc>${canonicalFor(route.path)}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  ).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildJsonLd(route) {
  const canonicalUrl = canonicalFor(route.path);
  const graph = [
    PERSON_SCHEMA,
    WEBSITE_SCHEMA,
    {
      "@type": route.pageType || "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      inLanguage: "en",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
    },
  ];

  if (route.breadcrumbs?.length) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: route.breadcrumbs.map((b, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: b.name,
        item: canonicalFor(b.path),
      })),
    });
  }

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

function injectRouteMeta(baseHtml, route) {
  const canonicalUrl = canonicalFor(route.path);
  const ogImage = route.ogImage || DEFAULT_OG_IMAGE;
  const ogType = route.ogType || "website";
  const escTitle = escapeHtml(route.title);
  const escDesc = escapeHtml(route.description);

  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escDesc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${ogImage}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${ogImage}" />`
  );
  html = html.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">${buildJsonLd(route)}</script>`
  );

  return html;
}

const sitemapXml = buildSitemapXml();
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf8");

if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");
  const indexHtmlPath = path.join(distDir, "index.html");
  const baseHtml = fs.readFileSync(indexHtmlPath, "utf8");

  for (const route of ROUTES) {
    const rendered = injectRouteMeta(baseHtml, route);
    if (route.path === "/") {
      fs.writeFileSync(indexHtmlPath, rendered, "utf8");
    } else {
      const targetDir = path.join(distDir, route.path.replace(/^\/+/, ""));
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, "index.html"), rendered, "utf8");
    }
  }
  console.log(`Generated sitemap.xml and pre-rendered metadata HTML for ${ROUTES.length} routes.`);
} else {
  console.log(`Updated public/sitemap.xml (${ROUTES.length} canonical URLs).`);
}
