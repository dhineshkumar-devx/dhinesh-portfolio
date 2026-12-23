# Dhinesh Kumar — Personal Portfolio & Google Search Identity Platform

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-5-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-PostgreSQL-2D3748?style=flat&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> Multi-page software developer portfolio and Google Search identity platform for **Dhinesh Kumar** (`Dhinesh Kumar G`), built with React 19, TypeScript, React Router, Framer Motion, Express, Prisma, and PostgreSQL.

**Live Portfolio:** [https://dhinesh-kumar.vercel.app/](https://dhinesh-kumar.vercel.app/)

---

## Architecture & Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Professional identity, featured work, core capabilities & navigation |
| `/about` | Verified biography, education (UCE Villupuram), interests & career snapshot |
| `/projects` | Filterable showcase of verified client & AI projects |
| `/projects/:slug` | Detailed case studies with architecture, features, screenshots & links |
| `/skills` | Organized technical skills with animated proficiency visualizations |
| `/experience` | Verified internships (Zigainfotech Chennai, TechnoHacks Solutions) & client deliveries |
| `/articles` | Original technical articles (legacy `/blog` URLs redirect here cleanly) |
| `/articles/:slug` | Article detail pages with `TechArticle` structured data & safe markdown rendering |
| `/ai-lab` | Grounded AI Portfolio Assistant, developer terminal & AI experiments |
| `/certifications` | Verified certificates (IBM AI Agents, Ziga Infotech, Naan Mudhalvan, Brand Monk, Infosys) |
| `/contact` | Zod-validated, rate-limited enquiry form with honeypot spam defense |
| `/admin/login` & `/admin/dashboard` | Protected CMS portal (`noindex, nofollow`, HTTP-only cookies & PostgreSQL) |

---

## Technical SEO & Google Search Identity

- **Homepage Title**: `Dhinesh Kumar | Software Developer & AI Enthusiast`
- **Unique Per-Route Metadata**: Dynamic `<title>`, `<meta name="description">`, canonical URLs, Open Graph, and Twitter Card tags via `PageMeta`.
- **Schema.org JSON-LD `@graph`**: Consistent `Person` (`#person`, `alternateName: "Dhinesh Kumar G"`), `WebSite` (`#website`), `WebPage`/`ProfilePage`/`AboutPage`/`CollectionPage`/`ContactPage`, `BreadcrumbList`, `SoftwareSourceCode`, and `TechArticle` structured data.
- **Build-Time Pre-Rendered Route HTML & Sitemap**: `scripts/generate-seo-files.mjs` automatically runs on `npm run build`, outputting `public/sitemap.xml`, `dist/sitemap.xml` (with accurate `<lastmod>` dates), and route-specific `dist/<route>/index.html` files with exact meta tags and JSON-LD for crawlers and social link previews.
- **Robots & Clean URLs**: `public/robots.txt` allows public pages/assets and disallows `/admin/` and `/api/`. `vercel.json` enforces `"cleanUrls": true` and `"trailingSlash": false` to prevent duplicate URLs.

> **Note:** Search indexing, rankings, and Knowledge Panel eligibility are determined independently by Google. This platform provides the clean technical foundation and verified entity consistency required for discovery.

---

## Security & Backend Highlights

- **HTTP-Only Cookie Sessions**: Admin authentication hashes passwords with `bcryptjs` and persists hashed session tokens in PostgreSQL (`Session` model).
- **Strict Input Validation**: `zod` schemas validate contact enquiries, AI queries, auth payloads, and admin mutations.
- **Hardened Headers & Rate Limiting**: `helmet`, strict `cors`, `express-rate-limit`, request size caps (`100kb`), and CSP/security headers in `vercel.json`.
- **Grounded AI Assistant**: Sanitizes prompts, blocks injection attempts, and uses verified portfolio records (with optional server-side `GEMINI_API_KEY` support).

---

## Local Setup & Verification

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables (optional for static preview; required for PostgreSQL/Admin):
```bash
cp .env.example .env
```

3. Run verification checks:
```bash
npm run lint
npm run build
npm test
```

4. Generate SEO files manually without rebuilding:
```bash
npm run seo:generate
```
