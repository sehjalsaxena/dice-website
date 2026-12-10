# DICE Website, Chitkara University

Redesigned web application for the **Department of Interdisciplinary Courses in Engineering (DICE)** at Chitkara University, built with React 19, Vite 8, TypeScript, Tailwind CSS v4, shadcn/ui, and Lenis.

## Repository Structure

- [`site/`](./site): Production Vite + React + TypeScript application deployed to GitHub Pages.
- [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml): Automated GitHub Pages build and deployment pipeline.
- [`archive/`](./archive): Reference extraction from the original site (`extracted-site/`, `readable-source/`, and `WEBSITE_CONTENT_AND_MEDIA_RECORD.md`).

## Local Development

```bash
cd site
npm ci
npm run dev
```

## Production Build & GitHub Pages Deployment

```bash
cd site
npm run lint
npm run typecheck
npm run build
```

1. Push to `main` (configured for `https://sehjalsaxena.github.io/dice-website/`).
2. In the GitHub repository settings under **Pages -> Build and deployment**, select **GitHub Actions** as the source.
3. The workflow builds `site/dist` with `GITHUB_PAGES=true` (`base: "/dice-website/"`), generates `404.html` for clean BrowserRouter routes, and publishes automatically.
