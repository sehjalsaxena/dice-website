import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"
import {
  buildRouteSeoCatalog,
  renderSeoHeadBlock,
  SITE_ORIGIN,
  type DatasetsForSeo,
} from "./src/lib/seoRules.ts"

function htmlBasePlugin(basePath: string): Plugin {
  return {
    name: "html-base-url",
    transformIndexHtml(html) {
      return html.replace(/%BASE_URL%/g, basePath)
    },
  }
}

function seoPrerenderPlugin(basePath: string): Plugin {
  return {
    name: "seo-prerender-routes",
    closeBundle() {
      const rootDir = import.meta.dirname
      const distDir = resolve(rootDir, "./dist")
      const indexHtmlPath = resolve(distDir, "index.html")
      if (!existsSync(indexHtmlPath)) return

      const assetsDir = resolve(distDir, "assets")
      const fontPreloadPatterns = [
        /^plus-jakarta-sans-latin-wght-normal-.*\.woff2$/,
        /^michroma-latin-400-normal-.*\.woff2$/,
        /^ibm-plex-mono-latin-400-normal-.*\.woff2$/,
        /^ibm-plex-mono-latin-600-normal-.*\.woff2$/,
      ]
      const fontPreloadTags = existsSync(assetsDir)
        ? readdirSync(assetsDir)
            .filter((file) => fontPreloadPatterns.some((re) => re.test(file)))
            .sort()
            .map(
              (file) =>
                `<link rel="preload" as="font" type="font/woff2" crossorigin href="${basePath}assets/${file}" />`
            )
            .join("\n    ")
        : ""

      const rawTemplateHtml = readFileSync(indexHtmlPath, "utf8")
      const templateHtml = fontPreloadTags
        ? rawTemplateHtml.replace(
            "<!-- SEO_META_START -->",
            `${fontPreloadTags}\n    <!-- SEO_META_START -->`
          )
        : rawTemplateHtml
      const notFoundHtmlPath = resolve(distDir, "404.html")
      writeFileSync(notFoundHtmlPath, templateHtml, "utf8")

      const rawSite = JSON.parse(
        readFileSync(resolve(rootDir, "./src/data/site-data.json"), "utf8")
      ) as DatasetsForSeo
      const cmsChronicle = JSON.parse(
        readFileSync(resolve(rootDir, "./src/data/cms-chronicle.json"), "utf8")
      ) as { items?: DatasetsForSeo["cmsChronicle"] }

      const catalog = buildRouteSeoCatalog(
        { ...rawSite, cmsChronicle: cmsChronicle.items || [] },
        (relPath) => existsSync(resolve(distDir, relPath))
      )

      const markerRegex = /<!-- SEO_META_START -->[\s\S]*?<!-- SEO_META_END -->/
      const sitemapUrls: string[] = []
      let generatedCount = 0

      for (const routeMeta of catalog) {
        const replacement = `<!-- SEO_META_START -->\n    ${renderSeoHeadBlock(routeMeta)}\n    <!-- SEO_META_END -->`
        const renderedHtml = templateHtml.replace(markerRegex, replacement)
        const targetPath =
          routeMeta.path === "/"
            ? indexHtmlPath
            : resolve(distDir, routeMeta.path.replace(/^\//, ""), "index.html")

        mkdirSync(dirname(targetPath), { recursive: true })
        writeFileSync(targetPath, renderedHtml, "utf8")
        generatedCount += 1

        if (routeMeta.indexable !== false && !sitemapUrls.includes(`${SITE_ORIGIN}${routeMeta.path}`)) {
          sitemapUrls.push(`${SITE_ORIGIN}${routeMeta.path}`)
        }
      }

      const sitemapXml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...sitemapUrls.map((u) => `  <url><loc>${u}</loc></url>`),
        "</urlset>",
        "",
      ].join("\n")

      writeFileSync(resolve(distDir, "sitemap.xml"), sitemapXml, "utf8")
      console.log(
        `[seo-prerender] Generated ${generatedCount} route HTML files and ${sitemapUrls.length} sitemap URLs`
      )
    },
  }
}

export default defineConfig(() => {
  const basePath = process.env.GITHUB_PAGES === "true" ? "/dice-website/" : "/"

  return {
    base: basePath,
    plugins: [react(), tailwindcss(), htmlBasePlugin(basePath), seoPrerenderPlugin(basePath)],
    resolve: {
      alias: {
        "@": resolve(import.meta.dirname, "./src"),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("node_modules/motion")) return "vendor-motion"
            if (id.includes("node_modules/radix-ui")) return "vendor-radix"
            if (
              id.includes("node_modules/react") ||
              id.includes("node_modules/react-dom") ||
              id.includes("node_modules/react-router")
            ) {
              return "vendor-react"
            }
            if (id.includes("node_modules/lucide-react")) return "vendor-icons"
            return undefined
          },
        },
      },
    },
  }
})
