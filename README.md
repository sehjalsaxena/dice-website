# DICE Website Redesign — Chitkara University

Complete source extraction, media archive, placement documentation, and redesigned Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui + React Bits web application for the **Department of Interdisciplinary Courses in Engineering (DICE)** at Chitkara University.

## Repository Structure

- [`site/`](./site) — Redesigned DICE website built with React 19, Vite 8, Tailwind CSS v4, React Router v6, shadcn/ui, and React Bits (`@react-bits/*-TS-TW`).
- [`extracted-site/`](./extracted-site) — Exact downloaded mirror of the original deployed site (`index.html`, production JS/CSS bundles, all `252` reachable images, videos, and external assets).
- [`readable-source/`](./readable-source) — Formatted application source slice (`app-code-formatted.js`, `index-formatted.css`), extracted structured JSON (`site-data.json`), asset download manifest (`download-manifest.json`), and media-to-location index (`media-placement-index.json`).
- [`WEBSITE_CONTENT_AND_MEDIA_RECORD.md`](./WEBSITE_CONTENT_AND_MEDIA_RECORD.md) — Complete page-by-page, section-by-section record of all verbatim content, media placements, and upstream broken asset diagnostics.

## Running the Redesigned Site

```bash
cd site
npm install
npm run dev
```

To build for production:

```bash
cd site
npm run typecheck
npm run build
```
