<div align="center">

<img src="./site/public/favicon.svg" alt="DICE Chitkara University Logo" width="76" height="65" />

# DICE, Chitkara University

**Department of Interdisciplinary Courses in Engineering (DICE)**  
*Where Disciplines Converge: Hardware Prototypes, Patents, Funded Grants, Hackathons & Research*

[![Live Site](https://img.shields.io/badge/Live_Site-GitHub_Pages-c81e1e?style=for-the-badge)](https://sehjalsaxena.github.io/dice-website/)
[![Deploy Status](https://img.shields.io/github/actions/workflow/status/sehjalsaxena/dice-website/deploy.yml?branch=main&style=for-the-badge&label=Deploy)](https://github.com/sehjalsaxena/dice-website/actions/workflows/deploy.yml)
[![React](https://img.shields.io/badge/React-19-111113?style=for-the-badge&logo=react&logoColor=facc15)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-111113?style=for-the-badge&logo=typescript&logoColor=facc15)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4-111113?style=for-the-badge&logo=vite&logoColor=facc15)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-111113?style=for-the-badge&logo=tailwindcss&logoColor=facc15)](https://tailwindcss.com/)

</div>

---

## Overview

Web platform for the **Department of Interdisciplinary Courses in Engineering (DICE)** at **Chitkara University, Rajpura (Punjab, India)**, rebuilt from scratch with an industrial lab aesthetic inspired by the physical DICE workspace (amber-and-black fascia hazard trim, crisp high-contrast light editorial surfaces, rounded 3D DICE vector geometry, and live dot-matrix LED instrumentation).

### Lab Output Highlights Preserved & Structured
- **9 Hardware & IoT Prototypes** spanning electric mobility, assistive robotics, smart infrastructure, and embedded systems
- **₹11.5L Across 4 Funded Grants** backed by NewGen IEDC and IIT Ropar initiatives
- **8 Open Interdisciplinary Build Tracks** for cross-branch student teams
- **56 Archived Field Chronicle Entries** covering workshops, national hackathons, IIT/NIT techfest podiums, industrial visits, and FDPs
- **20 Published Indian Patents & 9 Indexed Papers** (SCI, SCIE, and Scopus) tracked alongside 2023-2026 QPS & APS output telemetry

---

## Key Engineered Features

- **Vector DICE Cube & Custom Transitions:** Hand-authored SVG vector geometry ([`diceGeometry.ts`](./site/src/components/diceGeometry.ts)) matching the rounded DICE cube and Chitkara crest, driving the opening loader ([`DiceLabLoader.tsx`](./site/src/components/DiceLabLoader.tsx)), dual caution-shutter route transitions ([`RouteTransition.tsx`](./site/src/components/RouteTransition.tsx)), and vector [`favicon.svg`](./site/public/favicon.svg).
- **Scrolling P10 LED Matrix Visitor Counter:** Hardware-inspired red dot-matrix display ([`LedMatrixCounter.tsx`](./site/src/components/LedMatrixCounter.tsx)) embedded inline inside the footer, streaming the visitor count right-to-left column-by-column across stationary ruby diodes (`prefers-reduced-motion` aware) and synced live with GoatCounter.
- **Standalone Dossiers & Deep Routes:** Every prototype (`/work/:slug`), chronicle post (`/chronicle/:slug`), work category (`/work/prototypes`, `/work/funded-grants`, `/work/open-tracks`), research ledger (`/research/publications`, `/research/patents`), and the dedicated Dean profile (`/about/dr-rajneesh-talwar`) resolves cleanly without hash fragments via `BrowserRouter`.
- **Lenis Smooth Scrolling:** Powered solely by [`lenis`](./site/src/components/SmoothScroll.tsx) (`autoRaf`, `lerp: 0.1`, anchor offset alignment for the fixed 70px navbar, dialog scroll isolation, and route-transition sync via [`lenis.ts`](./site/src/lib/lenis.ts)) with zero GSAP usage.
- **Performance & SEO Architecture:** Lazy-loaded route chunks via `React.lazy`, Rollup/Rolldown vendor chunk splitting, compressed large media assets, metadata-first `<video preload="metadata">`, dynamic per-route document titles & meta descriptions ([`seo.ts`](./site/src/lib/seo.ts)), `EducationalOrganization` JSON-LD, Open Graph/Twitter cards, `sitemap.xml`, `robots.txt`, and `site.webmanifest`.

---

## Application Routes

| Route | View & Purpose |
| :--- | :--- |
| `/` | Lab overview split hero, metric ledger, selected hardware, QPS/APS snapshot, partner ticker, and recent chronicle highlights |
| `/work` · `/work/prototypes` | Complete directory of 9 student/faculty hardware & IoT prototypes with SDG filters |
| `/work/:slug` | Dedicated dossier page per prototype with gallery viewer, video walkthroughs, and technical notes |
| `/work/funded-grants` | Externally & institutionally funded project ledger (`₹11.5L` pool) |
| `/work/open-tracks` | 8 active cross-branch student build tracks open for participation |
| `/chronicle` | Filterable archive of 56 workshops, hackathons, techfest wins, visits, and FDPs |
| `/chronicle/:slug` | Structured multi-day schedules, winners, metrics, and media galleries per event |
| `/research` · `/research/publications` | QPS/APS instrumentation panel and searchable SCI/SCIE/Scopus publication catalog |
| `/research/patents` | Searchable directory of 20 published patent filings |
| `/about` | Department overview, core pillars, leadership/faculty roster, and lab FAQ |
| `/about/dr-rajneesh-talwar` | Dedicated profile for Dean **Prof. (Dr.) Rajneesh Talwar** covering biography, patents, grants, and gallery |
| `/contact` | Direct scroll to Campus Lab Desk, coordinator contact highlights, and inquiry form |
| `/register/:eventId` | Standalone event registration workflow |

---

## Repository Structure

```text
.
├── .github/workflows/
│   └── deploy.yml          # Automated GitHub Pages build & deployment pipeline
├── archive/
│   ├── extracted-site/     # Snapshot mirror of the legacy deployed website
│   ├── readable-source/    # Formatted legacy bundles, JSON schemas & asset manifests
│   └── WEBSITE_CONTENT_AND_MEDIA_RECORD.md
├── site/                   # Main Vite + React + TypeScript application
│   ├── public/             # Images, videos, favicon.svg, robots.txt, sitemap.xml, manifest
│   └── src/
│       ├── components/     # Navbar, Footer, LedMatrixCounter, DiceLabLoader, RouteTransition, UI primitives
│       ├── data/           # Structured datasets (diceData.ts, chronicleData.ts)
│       ├── lib/            # Utilities (lenis.ts, seo.ts, utils.ts)
│       ├── pages/          # Eager HomePage + lazy-loaded route pages
│       └── App.tsx         # Route table & BrowserRouter basename wiring
├── .gitignore
└── README.md
```

---

## Local Development

**Prerequisites:** Node.js 20+ (tested on Node 24) and npm.

```bash
cd site
npm ci
npm run dev
```

The development server serves clean root routes at `http://localhost:5173/`.

### Verification Commands

```bash
cd site
npm run lint       # ESLint check across all TypeScript/TSX modules
npm run typecheck  # Strict TypeScript compilation check (tsc --noEmit)
npm run build      # Production build to site/dist/ + SPA 404.html generation
npm run preview    # Preview the built dist bundle locally
```

---

## GitHub Pages Deployment

The project is pre-configured for automated **GitHub Actions -> GitHub Pages** publishing via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

1. On GitHub, open **Settings -> Pages -> Build and deployment** and set **Source** to **GitHub Actions**.
2. Push to `main` (or trigger **Run workflow** manually under **Actions -> Deploy to GitHub Pages**).
3. During CI, Vite builds with `GITHUB_PAGES=true`, automatically setting `base: "/dice-website/"`, updating HTML `%BASE_URL%` favicon/manifest references, generating `site/dist/404.html` so direct refreshes on clean subroutes work seamlessly, and writing `site/dist/.nojekyll`.

---

## Extending Content With a CMS

Currently all prototypes, events, research records, and faculty entries are statically typed inside [`diceData.ts`](./site/src/data/diceData.ts) and [`chronicleData.ts`](./site/src/data/chronicleData.ts) for maximum speed and zero backend maintenance. To let faculty coordinators publish live announcements and notices without touching code:

- **Decap CMS / Pages CMS (Zero-cost Git-backed):** Add an authenticated `/admin` panel that commits JSON/Markdown updates directly to this repository and triggers the GitHub Pages workflow automatically.
- **Sanity / Contentful (Instant Non-Technical Publishing):** Move dynamic `Chronicle`, `Announcements`, and `Open Tracks` collections into a hosted studio with optimized image delivery.
- **Supabase (Interactive Intake + University Auth):** Pair Postgres + Storage with `@chitkara.edu.in` auth to power a live Campus Notice Board alongside direct database capture for the Join DICE & Contact forms.
