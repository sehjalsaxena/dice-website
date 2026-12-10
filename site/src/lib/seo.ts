import { findChronicleBySlug } from "@/data/chronicleData"
import { findPrototypeBySlug } from "@/data/diceData"
import {
  DEFAULT_OG_ALT,
  DEFAULT_OG_IMAGE,
  resolvePublicAssetUrl,
  SITE_ORIGIN,
  STATIC_ROUTE_INPUTS,
  type StaticSeoInput,
} from "@/lib/seoRules"

const STATIC_MAP = new Map<string, StaticSeoInput>(
  STATIC_ROUTE_INPUTS.map((entry) => [entry.path.toLowerCase(), entry])
)

function upsertMeta(
  selector: string,
  attrName: "name" | "property",
  attrValue: string,
  content: string
) {
  let el = document.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement("link")
    link.setAttribute("rel", "canonical")
    document.head.appendChild(link)
  }
  link.setAttribute("href", href)
}

/** Updates document title, canonical URL, and OpenGraph/Twitter tags on SPA route transitions. */
export function applyRouteSeo(pathname: string) {
  if (typeof document === "undefined") return
  const lower = (pathname === "/" ? "/" : pathname.replace(/\/$/, "")).toLowerCase()

  let title = "DICE | Department of Interdisciplinary Courses in Engineering"
  let description =
    "Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University: student hardware prototypes, 20 published patents, funded grants, workshops, and faculty research."
  let canonicalPath = lower
  let ogType: "website" | "article" | "profile" = "website"
  let imageUrl = DEFAULT_OG_IMAGE
  let imageAlt = DEFAULT_OG_ALT

  const staticMatch = STATIC_MAP.get(lower)
  if (staticMatch) {
    title = staticMatch.title
    description = staticMatch.description
    canonicalPath = staticMatch.canonicalPath ?? staticMatch.path
    ogType = staticMatch.ogType ?? "website"
    const resolved = resolvePublicAssetUrl(staticMatch.imagePath)
    if (resolved) {
      imageUrl = resolved
      imageAlt = staticMatch.imageAlt || staticMatch.title
    }
  } else if (lower.startsWith("/work/") || lower.startsWith("/projects/")) {
    const slug = pathname.split("/").filter(Boolean)[1]
    const match = findPrototypeBySlug(slug)
    if (match) {
      title = `${match.project.title} | DICE Prototypes`
      description =
        match.project.description ||
        `${match.project.title} hardware prototype engineered in the DICE Lab at Chitkara University.`
      canonicalPath = `/work/${slug}`
      ogType = "article"
      const firstImage = match.project.images
        .map((img) => resolvePublicAssetUrl(img))
        .find(Boolean)
      if (firstImage) {
        imageUrl = firstImage
        imageAlt = `${match.project.title} hardware build at DICE Lab`
      }
    }
  } else if (lower.startsWith("/chronicle/")) {
    const slug = pathname.slice("/chronicle/".length).split("/")[0]
    const match = findChronicleBySlug(slug)
    if (match) {
      const snippet = match.entry.body.replace(/\s+/g, " ").trim().slice(0, 155)
      title = `${match.entry.title} | DICE Field Chronicle`
      description = snippet || `${match.entry.categoryLabel} · ${match.entry.date}`
      canonicalPath = `/chronicle/${match.entry.slug}`
      ogType = "article"
      const firstSlide = match.entry.slides
        .map((s) => resolvePublicAssetUrl(s.url))
        .find(Boolean)
      if (firstSlide) {
        imageUrl = firstSlide
        imageAlt = `${match.entry.title} dispatch photo`
      }
    }
  }

  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`
  const ogUrl = `${SITE_ORIGIN}${lower}`

  document.title = title
  upsertCanonical(canonicalUrl)
  upsertMeta('meta[name="description"]', "name", "description", description)
  upsertMeta('meta[property="og:type"]', "property", "og:type", ogType)
  upsertMeta('meta[property="og:url"]', "property", "og:url", ogUrl)
  upsertMeta('meta[property="og:title"]', "property", "og:title", title)
  upsertMeta('meta[property="og:description"]', "property", "og:description", description)
  upsertMeta('meta[property="og:image"]', "property", "og:image", imageUrl)
  upsertMeta('meta[property="og:image:alt"]', "property", "og:image:alt", imageAlt)
  upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", title)
  upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", description)
  upsertMeta('meta[name="twitter:image"]', "name", "twitter:image", imageUrl)
}
