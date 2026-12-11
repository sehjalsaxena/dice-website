<div align="center">

<img src="./site/public/dice-logo.svg" alt="DICE - Department of Interdisciplinary Courses in Engineering" width="340" />

# DICE, Chitkara University

**Department of Interdisciplinary Courses in Engineering (DICE)**  
*Where Disciplines Converge: Hardware Prototypes, Patents, Funded Grants, Hackathons & Research*

<p>
  <a href="https://sehjalsaxena.github.io/dice-website/"><img src="https://img.shields.io/badge/Live_Site-GitHub_Pages-c81e1e?style=for-the-badge" alt="Live Site" /></a>
  <a href="https://rajneeshtalwar.github.io/DICE-WEBSITE/#/"><img src="https://img.shields.io/badge/Legacy_Site-Reference-111113?style=for-the-badge" alt="Original Site Reference" /></a>
  <a href="https://github.com/sehjalsaxena/dice-website/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/sehjalsaxena/dice-website/deploy.yml?branch=main&style=for-the-badge&label=Deploy" alt="GitHub Pages Deploy Status" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-111113?style=flat-square&logo=react&logoColor=facc15" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-111113?style=flat-square&logo=typescript&logoColor=facc15" alt="TypeScript 6.0" />
  <img src="https://img.shields.io/badge/Vite-8.4-111113?style=flat-square&logo=vite&logoColor=facc15" alt="Vite 8.4" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-111113?style=flat-square&logo=tailwindcss&logoColor=facc15" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Lenis-Smooth_Scroll-111113?style=flat-square" alt="Lenis Smooth Scroll" />
  <img src="https://img.shields.io/badge/Lighthouse_A11y%20%2F%20SEO-100%20%2F%20100-15803d?style=flat-square" alt="Lighthouse 100 Accessibility and SEO" />
</p>

</div>

---

## Table of Contents

- [Overview](#overview)
- [Why I Built a New Website](#why-i-built-a-new-website)
- [Key Engineered Features](#key-engineered-features)
- [Static SEO & OpenGraph Pipeline](#static-seo--opengraph-pipeline)
- [Application Routes](#application-routes)
- [Repository Structure](#repository-structure)
- [Local Development & Verification](#local-development--verification)
- [GitHub Pages Deployment](#github-pages-deployment)
- [CMS & Form Integration](#cms--form-integration)
- [Verified Performance & Benchmarks](#verified-performance--benchmarks)
- [Built by Team Runtime](#built-by-team-runtime)

---

## Overview

A ground-up rebuild of the official web platform for the **Department of Interdisciplinary Courses in Engineering (DICE)** at **Chitkara University, Rajpura (Punjab, India)**.

Built around the tactile aesthetic of the physical DICE campus workspace (amber-and-black fascia hazard trim, crisp warm-stone editorial surfaces, rounded 3D DICE vector geometry, and live dot-matrix LED instrumentation), the site transforms DICE's portfolio of prototypes, external grants, research telemetry, patents, national hackathons, and student clubs into a structured, accessible multi-page React application.

### Lab Output Preserved & Structured
- **9 Hardware & IoT Prototypes** covering electric mobility, assistive robotics, smart infrastructure, and embedded automation
- **₹11.5L Across 4 Funded Grants** backed by NewGen IEDC and IIT Ropar initiatives
- **8 Open Student Build Tracks** open to cross-branch engineering undergraduates
- **56 Field Chronicle Dispatches** archiving campus workshops, national hackathons, IIT/NIT techfest podium wins, industrial visits, and FDPs
- **20 Published Indian Patents & 9 Indexed Papers** (SCI, SCIE, and Scopus) alongside 2023-2026 QPS & APS output telemetry

---

## Why I Built a New Website

The department's original website ([`rajneeshtalwar.github.io/DICE-WEBSITE/#/`](https://rajneeshtalwar.github.io/DICE-WEBSITE/#/)) held years of student builds, grants, and national achievements, but its legacy implementation held back usability, speed, and discoverability:

| Area | Original Site ([`DICE-WEBSITE`](https://rajneeshtalwar.github.io/DICE-WEBSITE/#/)) | This Rebuild ([`dice-website`](https://sehjalsaxena.github.io/dice-website/)) |
| :--- | :--- | :--- |
| **Codebase** | Opaque compiled legacy bundle | Clean **React 19 + TypeScript + Vite 8** modular architecture with typed datasets |
| **URLs & Deep Links** | Hash routing (`/#/`) with prototype/event details trapped in cards or modals | Clean `BrowserRouter` routes (`/work/:slug`, `/chronicle/:slug`, `/about/dr-rajneesh-talwar`, `/research/patents`) |
| **Brand Language** | Generic templates detached from the real campus studio | Authentic physical **DICE Lab aesthetic**: caution fascia trims, exact rounded 3D DICE vector geometry, and light stone surfaces |
| **Media & Performance** | Multi-megabyte unoptimized photos, heavy upfront videos, and `14` dead 404 assets | Deduplicated kebab-case `/media/` library, `1440px` crisp JPEG compression (`53.99 MB -> 33.22 MB`), lazy `IntersectionObserver` video loading, Latin font preloads, zero-CLS layout locks, and lazy route splitting |
| **Editorial Structure** | Long unformatted chronicle paragraphs and sparse leadership visibility | Multi-day schedules, normalized patent tables, dedicated profile for Dean **Prof. (Dr.) Rajneesh Talwar**, and global `Ctrl+K` quick search |
| **Social & Search Embeds** | Minimal single-shell metadata | Build-time prerendered `<title>`, canonical URLs, JSON-LD schemas, and route-specific `og:image` embeds across **96 static routes** |

The complete static mirror of the legacy site is preserved safely on the [`legacy-archive`](https://github.com/sehjalsaxena/dice-website/tree/legacy-archive) branch, while [`./archive`](./archive) on `main` keeps the structured documentation ([`WEBSITE_CONTENT_AND_MEDIA_RECORD.md`](./archive/WEBSITE_CONTENT_AND_MEDIA_RECORD.md) and [`readable-source/`](./archive/readable-source)) to keep cloning and CI fast.

---

## Key Engineered Features

- **Custom Rounded Vector DICE System ([`diceGeometry.ts`](./site/src/components/diceGeometry.ts)):** Hand-authored SVG geometry matching the official stretched DICE wordmark and rounded 3D Chitkara cube, shared consistently across the refresh intro animation ([`DiceLabLoader.tsx`](./site/src/components/DiceLabLoader.tsx)), dual caution-shutter page transitions ([`RouteTransition.tsx`](./site/src/components/RouteTransition.tsx)), navbar/footer branding ([`DiceBrandMark.tsx`](./site/src/components/DiceBrandMark.tsx)), vector [`favicon.svg`](./site/public/favicon.svg), and square-safe social card [`og-dice.png`](./site/public/og-dice.png).
- **Light-Mode P10 LED Matrix Visitor Counter ([`LedMatrixCounter.tsx`](./site/src/components/LedMatrixCounter.tsx)):** Custom SVG dot-matrix counter embedded directly into the footer on a warm stone perfboard (`#F2EEE5`) with crimson diodes (`#C81E1E`), streaming the live GoatCounter count right-to-left column-by-column while respecting `prefers-reduced-motion`.
- **Ambient Blurred Gallery Viewers & Touch Swipe ([`MediaRenderer.tsx`](./site/src/components/MediaRenderer.tsx), [`useSwipeNavigation.ts`](./site/src/hooks/useSwipeNavigation.ts)):** Automatically replaces harsh black pillarbars on vertical or `4:3` photos with a soft blurred backdrop of the active frame, paired with minimal floating controls ([`GalleryControls.tsx`](./site/src/components/GalleryControls.tsx)), full-screen lightboxes, and `42px`-threshold horizontal touch swipe gestures.
- **Global `Ctrl+K` Quick Search ([`QuickSearchDialog.tsx`](./site/src/components/QuickSearchDialog.tsx)):** Lazy-loaded command modal searching all `9` prototypes, `4` grants, `8` tracks, `56` Field Chronicle entries, `9` publications, `20` patents, and department/Dean pages via keyboard (`Ctrl+K` / `Cmd+K`) or the header search icon.
- **Accessible Mobile Drawer & Lenis Smooth Scroll ([`Navbar.tsx`](./site/src/components/Navbar.tsx), [`SmoothScroll.tsx`](./site/src/components/SmoothScroll.tsx)):** Slide-down mobile navigation drawer with outside click backdrop, numbered architectural rows (`01`-`06`), and automatic background scroll locking, paired globally with `lenis` (`autoRaf`, `lerp: 0.1`, zero GSAP).
- **Deploy-Safe Error Boundary & Custom 404 ([`ErrorBoundary.tsx`](./site/src/components/ErrorBoundary.tsx), [`NotFoundPage.tsx`](./site/src/pages/NotFoundPage.tsx)):** Automatically reloads once on stale lazy-chunk mismatches across GitHub Pages deploys, and renders a branded DICE workbench recovery view for unknown URLs (`*`).

---

## Static SEO & OpenGraph Pipeline

Because WhatsApp, LinkedIn, X/Twitter, Slack, and Discord crawlers parse raw HTML without executing client-side JavaScript, [`vite.config.ts`](./site/vite.config.ts) integrates a build-time static prerender plugin powered by [`seoRules.ts`](./site/src/lib/seoRules.ts):

```text
vite build
  ├── 1. Bundles React + lazy route chunks & transforms %BASE_URL%
  ├── 2. Injects Latin .woff2 font preload links & writes dist/404.html fallback
  ├── 3. Emits 96 static <route>/index.html files with baked-in:
  │      ├── Page-specific <title>, <meta description>, <link rel="canonical">
  │      ├── Route-specific og:image (prototype photo / chronicle photo / Dean portrait / og-dice.png)
  │      └── JSON-LD schemas (EducationalOrganization, CreativeWork, Article, Person, WebPage)
  └── 4. Generates dist/sitemap.xml (77 canonical indexable URLs) + .nojekyll
npm run verify
  └── Validates all 251 media references in JSON/TSX/HTML resolve in dist/ & checks all 97 HTML SEO tags
```

Client navigation in [`RouteTransition.tsx`](./site/src/components/RouteTransition.tsx) also calls [`applyRouteSeo`](./site/src/lib/seo.ts) using the same shared rules so active tab titles, canonical links, and meta tags remain synchronized during in-app transitions.

---

## Application Routes

| Route | View & Purpose |
| :--- | :--- |
| `/` | Split Workbench Hero, output ledger, optional Pages CMS notice bar, flagship prototypes, QPS/APS telemetry preview, partner ticker, and Field Chronicle |
| `/work` · `/work/prototypes` | Searchable & SDG-filterable catalog of all `9` hardware and IoT prototypes |
| `/work/:slug` | Standalone prototype dossier with ambient-backdrop gallery, video walkthroughs, technical specs, and SDG alignments |
| `/work/funded-grants` | Externally & institutionally funded project ledger (`₹11.5L` pool across `4` grants) |
| `/work/open-tracks` | `8` interdisciplinary student build tracks open for participation |
| `/chronicle` | Category-filtered & searchable archive of `56` workshops, hackathons, techfest wins, visits, and FDPs |
| `/chronicle/:slug` | Formatted editorial page per milestone with extracted multi-day schedules, metrics, SDG badges, and media gallery |
| `/research` · `/research/publications` | QPS/APS telemetry bars (`2023-2026`, peak QPS `99.33`) and indexed SCI/SCIE/Scopus papers |
| `/research/patents` | Searchable table of `20` published Indian patents with normalized inventor formatting |
| `/about` | Department overview (*Engineering Across Disciplines*), core pillars, faculty roster, campus inquiry desk, and FAQ |
| `/about/dr-rajneesh-talwar` | Dedicated profile page for Dean **Prof. (Dr.) Rajneesh Talwar** covering biography, patents, mentored grants, and campus gallery |
| `/contact` | Smooth scroll anchor to Campus Lab Desk (`Ms. Navneet`, `dice@chitkara.edu.in`) and direct inquiry form |
| `/register/:eventId` | Standalone event registration workflow |
| `*` | Branded 404 workbench fallback ([`NotFoundPage.tsx`](./site/src/pages/NotFoundPage.tsx)) with `noindex` meta handling |

---

## Repository Structure

```text
.
├── .github/workflows/
│   └── deploy.yml                  # CI pipeline: npm ci -> lint -> typecheck -> build -> verify -> Pages deploy
├── .pages.yml                      # Pages CMS config (Notices, Chronicle, Open Tracks, Research -> public/media/events)
├── archive/
│   ├── readable-source/            # Structured legacy JSON manifests & extracted CSS/JS slices
│   └── WEBSITE_CONTENT_AND_MEDIA_RECORD.md
├── site/                           # Vite + React + TypeScript application
│   ├── .env.example                # Optional VITE_CONTACT_ENDPOINT & VITE_REGISTER_ENDPOINT webhooks
│   ├── public/
│   │   ├── media/                  # Cleanly organized media (hero/, brand/, campus/, team/, prototypes/, grants/, events/, competitions/, hackathons/, fdp/, research/, videos/)
│   │   ├── dice-logo.svg           # Full DICE vector lockup (light-card safe)
│   │   ├── favicon.svg             # Rounded 3D DICE cube vector favicon
│   │   ├── og-dice.png             # 1200x630 OpenGraph banner (logo kept inside 630x630 center safe zone)
│   │   ├── robots.txt
│   │   ├── site.webmanifest
│   │   └── sitemap.xml
│   ├── scripts/
│   │   └── verify-build.mjs        # Post-build integrity check for media URLs, HTML SEO tags, and sitemaps
│   ├── src/
│   │   ├── components/             # Navbar, Footer, ErrorBoundary, LedMatrixCounter, QuickSearchDialog, DiceLabLoader, RouteTransition, GalleryControls, MediaRenderer, SmoothScroll
│   │   ├── data/                   # diceData.ts, chronicleData.ts, site-data.json, CMS JSON overlays
│   │   ├── hooks/                  # useSwipeNavigation.ts
│   │   ├── lib/                    # seoRules.ts, seo.ts, lenis.ts, utils.ts
│   │   ├── pages/                  # Eager HomePage + lazy-loaded route pages (incl. NotFoundPage)
│   │   └── App.tsx                 # ErrorBoundary, Route definitions & BrowserRouter basename configuration
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── .gitignore
└── README.md
```

---

## Local Development & Verification

**Prerequisites:** Node.js 20+ (built and verified on Node v24) and npm.

```bash
cd site
npm ci
npm run dev
```

The local development server runs with clean root URLs at `http://localhost:5173/`.

```bash
cd site
npm run lint       # ESLint check across TypeScript/TSX modules
npm run typecheck  # Strict TypeScript check (tsc --noEmit)
npm run build      # Generates dist/, font preloads, 96 route HTML files, sitemap.xml & 404.html fallback
npm run verify     # Checks all 97 dist/*.html SEO tags & verifies every JSON/source media path exists
npm run preview    # Locally preview the production bundle at http://localhost:4173/
```

---

## GitHub Pages Deployment

Publishing to `https://sehjalsaxena.github.io/dice-website/` is automated via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml):

1. In GitHub repository settings under **Settings -> Pages -> Build and deployment**, set **Source** to **GitHub Actions**.
2. Push to `main` (or trigger **Run workflow** manually under **Actions -> Deploy to GitHub Pages**).
3. CI enforces `npm run lint`, `npm run typecheck`, `GITHUB_PAGES=true npm run build` (`base: "/dice-website/"`), and `npm run verify`, adds `.nojekyll`, and publishes `site/dist/` automatically.

---

## CMS & Form Integration

### Pages CMS (Zero-Backend Content Updates)
Root [`.pages.yml`](./.pages.yml) is pre-wired for **[Pages CMS](https://app.pagescms.org/)**. Any repository collaborator can sign in with GitHub (`sehjalsaxena/dice-website`, branch `main`) to manage `4` collections visually without touching code:
- **Campus Announcements & Notices** ([`announcements.json`](./site/src/data/announcements.json)) -> renders automatically on the Homepage when active
- **New Chronicle Events & Wins** ([`cms-chronicle.json`](./site/src/data/cms-chronicle.json)) -> prepended to `/chronicle` with automatic slug generation
- **Open Student Build Tracks** ([`cms-tracks.json`](./site/src/data/cms-tracks.json)) -> merged live into `/work/open-tracks`
- **Publications & Patents** ([`cms-research.json`](./site/src/data/cms-research.json)) -> merged live into `/research`

### Optional Form Webhooks
[`site/.env.example`](./site/.env.example) documents optional `VITE_CONTACT_ENDPOINT` and `VITE_REGISTER_ENDPOINT` environment variables (Formspree, Web3Forms, or Google Apps Script). When left unset, the Campus Lab Desk inquiry form automatically drafts a prefilled email to `dice@chitkara.edu.in` alongside the direct student Google Form button.

---

## Verified Performance & Benchmarks

Measured with headless Google Lighthouse against the live GitHub Pages deployment (`https://sehjalsaxena.github.io/dice-website/`) and verified across `verify-build.mjs` checks:

| Metric / Category | Desktop | Mobile | Notes |
| :--- | :---: | :---: | :--- |
| **Accessibility** | `100` | `100` | WCAG AA contrast, semantic headings, keyboard navigation |
| **Best Practices** | `100` | `100` | Clean console, HTTPS, zero deprecated APIs |
| **SEO** | `100` | `100` | 96 prerendered HTML routes, canonical URLs, JSON-LD, `sitemap.xml` |
| **CLS / Stability** | `0.000` | `0.000` | Preloaded Latin `.woff2` fonts + locked Hero mobile dimensions |
| **Performance Highlights** | `94` (pre-hold extension) | `87` (pre-hold extension) | Zero startup forced reflow (`LogoLoop` pre-wake, native FAQ CSS transitions), `320px`-buffered video preload; later extended intentional `DiceLabLoader` hold to `1600ms` + restored `1440px` JPEGs |

---

## Built by Team Runtime

Created for the Department of Interdisciplinary Courses in Engineering (Chitkara University) by **Team Runtime**, led and architected by **Sehjal Saxena**:

| Member | Role & Focus | GitHub |
| :--- | :--- | :--- |
| **Sehjal Saxena** | **Team Leader** · System architecture, UI/UX design, full-stack frontend engineering, DICE vector animations, interactive systems (`Ctrl+K` quick search, custom LED counter, Lenis scrolling), WCAG AA accessibility engineering, legacy content migration & data modeling, static SEO pipeline, Pages CMS integration, automated build verification (`verify-build.mjs`), and CI/CD deployment | <a href="https://github.com/sehjalsaxena"><img src="https://img.shields.io/badge/sehjalsaxena-111113?style=flat-square&logo=github&logoColor=facc15" alt="Sehjal Saxena on GitHub" /></a> |
| **Sambhav Jain** | **Team Member** · Lighthouse performance improvement, design improvement suggestions, media asset & compression feedback, accessibility & contrast audits, cross-device UI verification, Pages CMS & documentation review, and repository maintenance across sections | <a href="https://github.com/thesambhavj"><img src="https://img.shields.io/badge/thesambhavj-111113?style=flat-square&logo=github&logoColor=facc15" alt="Sambhav Jain on GitHub" /></a> |
| **Deepak Rawat** | **Team Member** · Quality assurance, content & metadata accuracy checks across prototypes, patents, and Chronicle entries, social link embed & OpenGraph testing, route and responsiveness checks, cross-browser compatibility testing, user-flow validation, and collaborative release support | <a href="https://github.com/DeepakRawat420"><img src="https://img.shields.io/badge/DeepakRawat420-111113?style=flat-square&logo=github&logoColor=facc15" alt="Deepak Rawat on GitHub" /></a> |
