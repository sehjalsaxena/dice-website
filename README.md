<div align="center">

<img src="./site/public/dice-logo.svg" alt="DICE - Department of Interdisciplinary Courses in Engineering" width="320" />

# DICE, Chitkara University

**Department of Interdisciplinary Courses in Engineering (DICE)**  
*Where Disciplines Converge: Hardware Prototypes, Patents, Funded Grants, Hackathons & Research*

[![New Website](https://img.shields.io/badge/Redesigned_Site-GitHub_Pages-c81e1e?style=for-the-badge)](https://sehjalsaxena.github.io/dice-website/)
[![Old Website](https://img.shields.io/badge/Original_Site-Reference-111113?style=for-the-badge)](https://rajneeshtalwar.github.io/DICE-WEBSITE/#/)
[![Deploy Status](https://img.shields.io/github/actions/workflow/status/sehjalsaxena/dice-website/deploy.yml?branch=main&style=for-the-badge&label=Deploy)](https://github.com/sehjalsaxena/dice-website/actions/workflows/deploy.yml)
[![React](https://img.shields.io/badge/React-19-111113?style=for-the-badge&logo=react&logoColor=facc15)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-111113?style=for-the-badge&logo=typescript&logoColor=facc15)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4-111113?style=for-the-badge&logo=vite&logoColor=facc15)](https://vite.dev/)

</div>

---

## Overview

A ground-up rebuild of the web platform for the **Department of Interdisciplinary Courses in Engineering (DICE)** at **Chitkara University, Rajpura (Punjab, India)**. Designed around the physical DICE workspace aesthetic (amber-and-black fascia hazard trim, high-contrast light editorial surfaces, rounded 3D DICE vector geometry, and live dot-matrix LED instrumentation), the platform organizes every prototype, grant, publication, patent, event, and faculty profile into a fast, modern, multi-page React application.

### Lab Output Highlights Preserved & Structured
- **9 Hardware & IoT Prototypes** spanning electric mobility, assistive robotics, smart infrastructure, and embedded systems
- **₹11.5L Across 4 Funded Grants** backed by NewGen IEDC and IIT Ropar initiatives
- **8 Open Interdisciplinary Build Tracks** for cross-branch student teams
- **56 Archived Field Chronicle Entries** covering workshops, national hackathons, IIT/NIT techfest podiums, industrial visits, and FDPs
- **20 Published Indian Patents & 9 Indexed Papers** (SCI, SCIE, and Scopus) alongside 2023-2026 QPS & APS output telemetry

---

## Why I Built a New Website

The department's original website ([`rajneeshtalwar.github.io/DICE-WEBSITE/#/`](https://rajneeshtalwar.github.io/DICE-WEBSITE/#/)) held rich real engineering work, student build media, grants, and years of hackathon records, but its presentation, performance, and structure limited how visitors experienced DICE:

| Area | Original Website ([`DICE-WEBSITE`](https://rajneeshtalwar.github.io/DICE-WEBSITE/#/)) | This Rebuild ([`dice-website`](https://sehjalsaxena.github.io/dice-website/)) |
| :--- | :--- | :--- |
| **Architecture** | Compiled legacy SPA bundle without clean domain separation | Ground-up **React 19 + TypeScript + Vite 8** codebase with typed data modules (`diceData.ts`, `chronicleData.ts`) |
| **URLs & Sharing** | Hash routes (`/#/`) with project/event details locked inside generic cards or modals | Clean `BrowserRouter` routes (`/work/:slug`, `/chronicle/:slug`, `/research/patents`, `/about/dr-rajneesh-talwar`) |
| **Visual Identity** | Generic template styling disconnected from the physical campus workspace | Custom physical **DICE Lab aesthetic**: signature yellow-and-black fascia strips, rounded vector DICE die loader & route transitions, and a scrolling P10 LED matrix visitor counter |
| **Media & Speed** | Massive uncompressed JPEGs (21 MB+ single photos), mismatched asset paths, eager media loading | Compressed web-ready imagery (`21 MB -> ~512 KB`), fixed broken legacy asset references, `preload="metadata"` video handling, and lazy-loaded route bundles |
| **Leadership & Content** | Long text walls on Chronicle entries and shared faculty grids with little context | Formatted day-by-day event layouts, normalized Patent directory, and a dedicated profile page for Dean **Prof. (Dr.) Rajneesh Talwar** |
| **Mobile, Accessibility & SEO** | Long unoptimized mobile scrolls and minimal metadata | Responsive mobile/tablet layout spacing, full WCAG keyboard/contrast discipline, vector DICE favicon, Open Graph, JSON-LD `EducationalOrganization`, sitemap, and `robots.txt` |

The full static mirror of the original website is preserved on the dedicated `legacy-archive` Git branch, while [`./archive`](./archive) on `main` keeps the formatted documentation ([`WEBSITE_CONTENT_AND_MEDIA_RECORD.md`](./archive/WEBSITE_CONTENT_AND_MEDIA_RECORD.md) and [`readable-source/`](./archive/readable-source)) for fast repository cloning.

---

## Key Engineered Features

- **Vector DICE Cube & Custom Transitions:** Hand-authored SVG vector geometry ([`diceGeometry.ts`](./site/src/components/diceGeometry.ts)) matching the rounded DICE cube and Chitkara crest, driving the opening loader ([`DiceLabLoader.tsx`](./site/src/components/DiceLabLoader.tsx)), dual caution-shutter route transitions ([`RouteTransition.tsx`](./site/src/components/RouteTransition.tsx)), and vector [`favicon.svg`](./site/public/favicon.svg).
- **Scrolling P10 LED Matrix Visitor Counter:** Hardware-inspired red dot-matrix display ([`LedMatrixCounter.tsx`](./site/src/components/LedMatrixCounter.tsx)) embedded inline inside the footer, streaming the visitor count right-to-left column-by-column across stationary ruby diodes (`prefers-reduced-motion` aware) and synced live with GoatCounter.
- **Standalone Dossiers & Deep Routes:** Every prototype, chronicle event, work category, research ledger, and the Dean profile owns its own clean URL with gallery overlay controls ([`GalleryControls.tsx`](./site/src/components/GalleryControls.tsx)) and full-screen media lightbox support.
- **Lenis Smooth Scrolling:** Powered solely by [`lenis`](./site/src/components/SmoothScroll.tsx) (`autoRaf`, `lerp: 0.1`, anchor offset alignment for the fixed 70px navbar, dialog scroll isolation, and route-transition sync via [`lenis.ts`](./site/src/lib/lenis.ts)) with zero GSAP usage.
- **Performance & SEO Architecture:** Lazy-loaded route chunks via `React.lazy`, Rollup/Rolldown vendor chunk splitting, dynamic per-route document titles & meta descriptions ([`seo.ts`](./site/src/lib/seo.ts)), `EducationalOrganization` JSON-LD, Open Graph/Twitter cards, `sitemap.xml`, `robots.txt`, and `site.webmanifest`.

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
│   └── deploy.yml          # Automated lint, typecheck, build & GitHub Pages deployment
├── .pages.yml              # Pages CMS schema for publishing campus notices
├── archive/
│   ├── readable-source/    # Formatted legacy bundles, JSON schemas & asset manifests
│   └── WEBSITE_CONTENT_AND_MEDIA_RECORD.md
├── site/                   # Main Vite + React + TypeScript application
│   ├── .env.example        # Optional VITE_CONTACT_ENDPOINT & VITE_REGISTER_ENDPOINT hooks
│   ├── public/             # Compressed media, dice-logo.svg, og-dice.png, favicon.svg, sitemap.xml
│   └── src/
│       ├── components/     # Navbar, Footer, LedMatrixCounter, DiceLabLoader, RouteTransition, UI primitives
│       ├── data/           # Typed datasets (diceData.ts, chronicleData.ts, announcements.json)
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

## Extending Content With a CMS & Form Webhooks

Currently all prototypes, events, research records, and faculty entries are statically typed inside [`diceData.ts`](./site/src/data/diceData.ts) and [`chronicleData.ts`](./site/src/data/chronicleData.ts), with live notices wired via [`announcements.json`](./site/src/data/announcements.json):

- **Pages CMS (Zero-cost Git-backed):** Root [`.pages.yml`](./.pages.yml) is pre-configured so faculty coordinators can log into `app.pagescms.org` with GitHub and publish campus announcements directly to [`announcements.json`](./site/src/data/announcements.json) without editing code.
- **Direct Form Webhooks:** Configure `VITE_CONTACT_ENDPOINT` or `VITE_REGISTER_ENDPOINT` (see [`site/.env.example`](./site/.env.example)) using Formspree, Web3Forms, or Google Apps Script to submit inquiries directly in-page (with built-in `mailto:` fallback when unset).
- **Sanity / Supabase:** For full multi-editor roles and instant runtime feeds beyond Git commits, connect Sanity Studio or Supabase (`@chitkara.edu.in` auth).
