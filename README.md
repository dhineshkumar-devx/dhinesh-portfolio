# Dhinesh Kumar — Java Developer | AI Engineer & Architect | DevOps Engineer

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-5-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-PostgreSQL-2D3748?style=flat&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> Multi-page personal portfolio and Google Search identity platform for **Dhinesh Kumar** (`Dhinesh Kumar G`) — **Java Developer | AI Engineer & Architect | DevOps Engineer**.

**Live Portfolio:** [https://dhinesh-kumar.vercel.app/](https://dhinesh-kumar.vercel.app/)

---

## Architecture & Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Professional identity, verified portrait, featured work, core capabilities & navigation |
| `/about` | Verified biography, education (UCE Villupuram), interests & career snapshot |
| `/projects` | Filterable showcase of verified client & AI projects |
| `/projects/:slug` | Detailed case studies with architecture, features, screenshots & links |
| `/skills` | Organized technical skills across Java, AI Engineering & Architecture, DevOps, and Web |
| `/experience` | Verified internships (Zigainfotech Chennai, TechnoHacks Solutions) & client deliveries |
| `/articles` | Original technical articles (legacy `/blog` URLs redirect here cleanly) |
| `/articles/:slug` | Article detail pages with `TechArticle` structured data & safe markdown rendering |
| `/ai-lab` | Grounded AI Portfolio Assistant, developer terminal & AI experiments |
| `/certifications` | Verified certificates (IBM AI Agents, Ziga Infotech, Naan Mudhalvan, Brand Monk, Infosys) |
| `/contact` | Zod v4-validated, rate-limited enquiry form with honeypot spam defense |
| `/admin/login` & `/admin/dashboard` | Protected CMS portal (`noindex, nofollow`, HTTP-only cookies & PostgreSQL) |

---

## Technical SEO & Google Search Identity

- **Homepage Title**: `Dhinesh Kumar | Java Developer | AI Engineer & Architect | DevOps Engineer`
- **Profile Image**: Verified photograph served publicly at `/images/dhinesh-kumar.jpg`, used across the site, Open Graph/Twitter cards, and Schema.org `Person.image`.
- **Schema.org JSON-LD `@graph`**: Consistent `Person` (`#person`, `alternateName: "Dhinesh Kumar G"`, `jobTitle: "Java Developer, AI Engineer & Architect, DevOps Engineer"`), `WebSite` (`#website`), page subtypes, `BreadcrumbList`, `SoftwareSourceCode`, and `TechArticle`.
- **Build-Time Pre-Rendered Route HTML & Sitemap**: `scripts/generate-seo-files.mjs` outputs `public/sitemap.xml`, `dist/sitemap.xml` (18 canonical URLs), and per-route `dist/<route>/index.html` metadata.
- **Robots & Clean URLs**: `public/robots.txt` allows public pages/assets and disallows `/admin/` and `/api/`. `vercel.json` enforces `"cleanUrls": true` and `"trailingSlash": false`.

---

## Security & Backend Highlights

- **Zod v4 Validation**: Strict schema validation with bounded string and array caps on all public and admin endpoints.
- **HTTP-Only Cookie Sessions**: Admin authentication hashes passwords with `bcryptjs` and persists hashed session tokens in PostgreSQL (`Session` model).
- **Hardened Headers & Rate Limiting**: `helmet`, strict `cors`, `express-rate-limit`, `100kb` JSON body limit, and CSP/HSTS/X-Frame-Options headers in `vercel.json`.
- **Patched Transitive Deps**: `effect` overridden to `^3.22.6` (patching GHSA-7589-6fvf-x4pw).

---

## Local Setup & Verification

```bash
npm install
npm run lint
npm run build
npm run build:server
npm test
```
