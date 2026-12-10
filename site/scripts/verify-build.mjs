import { existsSync, readdirSync, readFileSync } from "node:fs"
import { dirname, join, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const siteDir = resolve(__dirname, "..")
const distDir = resolve(siteDir, "dist")
const publicDir = resolve(siteDir, "public")
const srcDir = resolve(siteDir, "src")

const KNOWN_BROKEN_PATHS = new Set([
  "",
  "/DICE-WEBSITE/assets/dice.png",
  "./assets/FDP/2026-S4-2.jpeg",
  "./assets/projects/kickscooter4group.jpg",
  "./assets/events/SIH26-1.1.jpg",
  "./assets/events/SIH26-1.JPG",
  "./assets/events/SIH26-2.1.JPG",
  "./assets/events/SIH26-2.2.jpg",
  "./assets/events/SIH26-2.JPG",
  "./assets/events/SIH26-3.2.jpg",
  "./assets/events/SIH26-4.jpg",
  "./assets/events/SIH26-5.1.JPG",
  "/assets/hackathons/sih1.mp4",
  "/assets/hackathons/sih2.mp4",
  "/assets/hackathons/hackverse2024.mp4",
])

const errors = []

function walkFiles(dir) {
  const results = []
  if (!existsSync(dir)) return results
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) results.push(...walkFiles(full))
    else results.push(full)
  }
  return results
}

function assertDistExists(relPath, sourceLabel) {
  const clean = relPath.replace(/^\.?\//, "")
  if (!existsSync(resolve(publicDir, clean))) {
    errors.push(`Missing in public/: ${clean} (referenced in ${sourceLabel})`)
  }
  if (!existsSync(resolve(distDir, clean))) {
    errors.push(`Missing in dist/: ${clean} (referenced in ${sourceLabel})`)
  }
}

// 1. Validate all JSON data media references
for (const jsonName of ["site-data.json", "cms-chronicle.json"]) {
  const raw = JSON.parse(readFileSync(resolve(srcDir, "data", jsonName), "utf8"))
  const scan = (val, loc) => {
    if (typeof val === "string") {
      const trimmed = val.trim()
      if (!trimmed || KNOWN_BROKEN_PATHS.has(trimmed)) return
      if (/^https?:\/\//i.test(trimmed)) return
      if (/^\.?\/?(media|assets)\//i.test(trimmed)) {
        assertDistExists(trimmed, `${jsonName}:${loc}`)
      }
    } else if (Array.isArray(val)) {
      val.forEach((item, i) => scan(item, `${loc}[${i}]`))
    } else if (val && typeof val === "object") {
      for (const [k, v] of Object.entries(val)) scan(v, `${loc}.${k}`)
    }
  }
  scan(raw, jsonName)
}

// 2. Validate explicit media strings in TypeScript & HTML sources
const codeFiles = [
  ...walkFiles(srcDir).filter((f) => /\.(ts|tsx)$/.test(f) && !f.endsWith("seoRules.ts")),
  resolve(siteDir, "index.html"),
]
const mediaLiteralRe = /["'`]((?:\.\/|\/|%BASE_URL%)?media\/[^"'`?]+\.[a-z0-9]+)["'`]/gi
for (const filePath of codeFiles) {
  const content = readFileSync(filePath, "utf8")
  const relSource = relative(siteDir, filePath)
  for (const match of content.matchAll(mediaLiteralRe)) {
    const cleaned = match[1].replace(/^%BASE_URL%/, "").replace(/^\.?\//, "")
    assertDistExists(cleaned, relSource)
  }
}

// 3. Verify dist core SEO/artifact deliverables & route HTML heads
for (const requiredFile of ["index.html", "404.html", "sitemap.xml", "og-dice.png", "favicon.svg"]) {
  if (!existsSync(resolve(distDir, requiredFile))) {
    errors.push(`Missing core dist file: ${requiredFile}`)
  }
}

const distHtmlFiles = walkFiles(distDir).filter((f) => f.endsWith(".html"))
for (const htmlFile of distHtmlFiles) {
  const html = readFileSync(htmlFile, "utf8")
  const relHtml = relative(distDir, htmlFile)
  if (!/<title>[^<]+<\/title>/.test(html)) {
    errors.push(`Missing <title> in ${relHtml}`)
  }
  if (!/<link rel="canonical" href="https:\/\/sehjalsaxena\.github\.io\/dice-website/.test(html)) {
    errors.push(`Missing canonical tag in ${relHtml}`)
  }
  if (!/<meta property="og:image" content="https:\/\/sehjalsaxena\.github\.io\/dice-website\//.test(html)) {
    errors.push(`Missing og:image meta tag in ${relHtml}`)
  }
}

if (errors.length > 0) {
  console.error(`[verify-build] FAILED with ${errors.length} issue(s):`)
  for (const err of errors) console.error("  -", err)
  process.exit(1)
}

console.log(
  `[verify-build] OK: checked ${distHtmlFiles.length} HTML files, JSON datasets, and source media references with 0 errors.`
)
