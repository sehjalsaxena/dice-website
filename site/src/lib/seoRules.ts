export const SITE_ORIGIN = "https://sehjalsaxena.github.io/dice-website"
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-dice.png?v=3`
export const DEFAULT_OG_ALT =
  "DICE - Department of Interdisciplinary Courses in Engineering, Chitkara University"

export interface RouteSeoMeta {
  path: string
  canonicalPath?: string
  title: string
  description: string
  ogType: "website" | "article" | "profile"
  imageUrl: string
  imageAlt: string
  isDefaultLogoImage: boolean
  indexable?: boolean
  jsonLd?: Record<string, unknown>
}

export interface StaticSeoInput {
  path: string
  canonicalPath?: string
  title: string
  description: string
  ogType?: "website" | "article" | "profile"
  imagePath?: string
  imageAlt?: string
  indexable?: boolean
}

export interface PrototypeInput {
  id: number
  title: string
  description?: string
  images?: string[]
  sdgs?: number[]
}

export interface ChronicleCmsItemInput {
  title: string
  category?: string
  date: string
  venue?: string
  body: string
  image?: string
}

export interface DatasetsForSeo {
  events: Array<{ id: number; title: string; date: string; content: string; images: string[] }>
  hackathons: Array<{ name: string; year: string; description: string; images: string[] }>
  competitions: Array<{
    sno: number
    name: string
    date: string
    organizedBy?: string
    venue?: string
    participation: string
    description?: string
    images: string[]
  }>
  industrialVisits: Array<{ title: string; date: string; content: string; image_url: string }>
  fdps: Array<{
    id: number
    title: string
    date: string
    endDate: string
    description: string
    images: Array<{ url: string; caption?: string }>
  }>
  projects: PrototypeInput[]
  staff: {
    founder: { name: string; image?: string }
  }
  cmsChronicle?: ChronicleCmsItemInput[]
}

const KNOWN_BROKEN_PATHS = new Set<string>([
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

const EXTERNAL_ASSET_MAP: Record<string, string> = {
  "https://www.chitkara.edu.in/wp-content/themes/chitkara/images/CU_logo-5.svg":
    "external-assets/www.chitkara.edu.in_CU_logo-5.svg",
  "https://cdn.vectorstock.com/i/preview-1x/82/52/white-soft-light-background-vector-26318252.jpg":
    "external-assets/cdn.vectorstock.com_white-soft-light-background-vector-26318252.jpg",
  "https://img.freepik.com/free-vector/blurred-bokeh-banner-perfect-backdrop-your-creative-project-vector_1017-48613.jpg":
    "external-assets/img.freepik.com_blurred-bokeh-banner-perfect-backdrop-your-creative-project-vector_1017-48613.jpg",
  "https://lh5.googleusercontent.com/p/AF1QipNE9uw_rVqgH7aQEdIw1PjVERXRPItNwYNmoiOg=s709-k-no":
    "external-assets/lh5.googleusercontent.com_aboutHero-lh5-googleusercontent.jpg",
}

const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v)(\?.*)?$/i

export function slugifySeoTitle(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export function normalizeAssetRelPath(rawPath: string | undefined | null): string | null {
  if (!rawPath) return null
  const trimmed = rawPath.trim()
  if (!trimmed || KNOWN_BROKEN_PATHS.has(trimmed) || VIDEO_EXT_RE.test(trimmed)) {
    return null
  }
  if (EXTERNAL_ASSET_MAP[trimmed]) return EXTERNAL_ASSET_MAP[trimmed]
  if (trimmed === "/public/assets/about45.jpg") return "assets/slider/about45.jpg"
  if (trimmed === "/assests/slider/about2.jpg") return "assets/slider/about2.jpg"
  if (trimmed.startsWith("/DICE-WEBSITE/")) return trimmed.slice("/DICE-WEBSITE/".length)
  if (trimmed.startsWith("./")) return trimmed.slice(2)
  if (trimmed.startsWith("/")) return trimmed.slice(1)
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return trimmed
}

export function resolvePublicAssetUrl(
  rawPath: string | undefined | null,
  origin = SITE_ORIGIN
): string | null {
  const rel = normalizeAssetRelPath(rawPath)
  if (!rel) return null
  if (/^https?:\/\//i.test(rel)) return rel
  const encoded = rel
    .split("/")
    .filter(Boolean)
    .map((seg) => encodeURIComponent(seg))
    .join("/")
  return `${origin.replace(/\/$/, "")}/${encoded}`
}

export const STATIC_ROUTE_INPUTS: StaticSeoInput[] = [
  {
    path: "/",
    title: "DICE | Department of Interdisciplinary Courses in Engineering",
    description:
      "Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University: student hardware prototypes, 20 published patents, funded grants, workshops, and faculty research.",
    indexable: true,
  },
  {
    path: "/work",
    title: "Prototypes & Hardware Builds | DICE Lab, Chitkara University",
    description:
      "Inspect 9 hardware and IoT prototypes, ₹11.5L in funded grants, and 8 open student build tracks at DICE Lab, Chitkara University.",
    indexable: true,
  },
  {
    path: "/work/prototypes",
    title: "Hardware & IoT Prototypes (9) | DICE Lab, Chitkara University",
    description:
      "Explore electric vehicles, assistive mobility rigs, smart infrastructure, and IoT prototypes engineered in DICE Lab.",
    indexable: true,
  },
  {
    path: "/work/funded-grants",
    title: "Funded Grants (₹11.5L Pool) | DICE Lab, Chitkara University",
    description:
      "Externally and institutionally funded hardware and AI-smart farming projects backed by NewGen IEDC and IIT Ropar.",
    indexable: true,
  },
  {
    path: "/work/open-tracks",
    title: "Open Student Build Tracks | DICE Lab, Chitkara University",
    description:
      "Apply to join 8 active interdisciplinary student engineering teams building hardware, drones, EVs, and automation systems.",
    indexable: true,
  },
  {
    path: "/work/grants",
    canonicalPath: "/work/funded-grants",
    title: "Funded Grants | DICE Lab, Chitkara University",
    description:
      "Externally and institutionally funded hardware and AI-smart farming projects backed by NewGen IEDC and IIT Ropar.",
    indexable: false,
  },
  {
    path: "/work/tracks",
    canonicalPath: "/work/open-tracks",
    title: "Open Student Build Tracks | DICE Lab, Chitkara University",
    description:
      "Apply to join 8 active interdisciplinary student engineering teams inside DICE Lab.",
    indexable: false,
  },
  {
    path: "/projects",
    canonicalPath: "/work/prototypes",
    title: "Hardware & IoT Prototypes | DICE Lab, Chitkara University",
    description:
      "Inspect hardware and IoT prototypes engineered by DICE students and faculty at Chitkara University.",
    indexable: false,
  },
  {
    path: "/funding",
    canonicalPath: "/work/funded-grants",
    title: "Funded Grants | DICE Lab, Chitkara University",
    description:
      "Funded student hardware and AI-smart farming grants backed by NewGen IEDC and IIT Ropar.",
    indexable: false,
  },
  {
    path: "/chronicle",
    title: "Field Chronicle (56 Dispatches) | DICE Lab, Chitkara University",
    description:
      "Browse 56 archived DICE workshops, hackathons, IIT/NIT techfest wins, industrial visits, and faculty development programmes.",
    indexable: true,
  },
  {
    path: "/event",
    canonicalPath: "/chronicle",
    title: "Events Archive | DICE Field Chronicle, Chitkara University",
    description:
      "Workshops, campus expos, Engineers Day showcases, and interdisciplinary events organized by DICE.",
    indexable: false,
  },
  {
    path: "/hackathons",
    canonicalPath: "/chronicle",
    title: "Hackathons Archive | DICE Field Chronicle, Chitkara University",
    description:
      "National and campus hackathon participations, problem tracks, and podium finishes by DICE student teams.",
    indexable: false,
  },
  {
    path: "/competitions",
    canonicalPath: "/chronicle",
    title: "National Techfest Competitions | DICE Field Chronicle",
    description:
      "DICE student competition wins across IIT Mandi, IIT Roorkee, IIT Jodhpur, and LNMIIT Jaipur.",
    indexable: false,
  },
  {
    path: "/national",
    canonicalPath: "/chronicle",
    title: "Industrial Visits | DICE Field Chronicle",
    description:
      "Technical field visits and industry exposure dispatches from DICE, Chitkara University.",
    indexable: false,
  },
  {
    path: "/fdp",
    canonicalPath: "/chronicle",
    title: "Faculty Development Programmes | DICE Field Chronicle",
    description:
      "Multi-day Faculty Development Programmes (FDPs) hosted by DICE at Chitkara University.",
    indexable: false,
  },
  {
    path: "/research",
    title: "Research & Published Patents | DICE Lab, Chitkara University",
    description:
      "Peer-reviewed SCI, SCIE, and Scopus publications alongside 20 published patents and QPS/APS telemetry from DICE.",
    indexable: true,
  },
  {
    path: "/research/publications",
    title: "Indexed Publications (9 Papers) | DICE Lab, Chitkara University",
    description:
      "SCI, SCIE, and Scopus research papers authored by DICE faculty and scholars at Chitkara University.",
    indexable: true,
  },
  {
    path: "/research/patents",
    title: "Published Patents (20 Filings) | DICE Lab, Chitkara University",
    description:
      "Directory of 20 published Indian patent filings engineered inside DICE Lab at Chitkara University.",
    indexable: true,
  },
  {
    path: "/about",
    title: "Department & Faculty | DICE, Chitkara University",
    description:
      "Learn about DICE's interdisciplinary engineering curriculum, core lab pillars, faculty mentors, and campus desk.",
    indexable: true,
  },
  {
    path: "/about/dr-rajneesh-talwar",
    title: "Prof. (Dr.) Rajneesh Talwar | Dean, DICE Chitkara University",
    description:
      "Profile, academic pedigree, U.S. & Indian patents, mentored grants, and campus leadership of Dean Prof. (Dr.) Rajneesh Talwar.",
    ogType: "profile",
    imagePath: "./assets/rajneesh-talwar.jpg",
    imageAlt: "Prof. (Dr.) Rajneesh Talwar, Dean of DICE at Chitkara University",
    indexable: true,
  },
  {
    path: "/dean",
    canonicalPath: "/about/dr-rajneesh-talwar",
    title: "Prof. (Dr.) Rajneesh Talwar | Dean, DICE Chitkara University",
    description:
      "Profile, academic pedigree, U.S. & Indian patents, mentored grants, and campus leadership of Dean Prof. (Dr.) Rajneesh Talwar.",
    ogType: "profile",
    imagePath: "./assets/rajneesh-talwar.jpg",
    imageAlt: "Prof. (Dr.) Rajneesh Talwar, Dean of DICE at Chitkara University",
    indexable: false,
  },
  {
    path: "/contact",
    title: "Contact & Campus Desk | DICE Lab, Chitkara University",
    description:
      "Contact the DICE department desk at Chitkara University, Rajpura for student onboarding, project mentorship, and collaborations.",
    indexable: true,
  },
]

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University",
  alternateName: "DICE CUIET",
  url: `${SITE_ORIGIN}/`,
  email: "dice@chitkara.edu.in",
  telephone: "+91 798 657 7702",
  logo: DEFAULT_OG_IMAGE,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rajpura",
    addressRegion: "Punjab",
    addressCountry: "IN",
  },
}

function truncateDescription(raw: string, maxLen = 160): string {
  const clean = raw.replace(/\s+/g, " ").trim()
  if (clean.length <= maxLen) return clean
  const sliced = clean.slice(0, maxLen - 3)
  const lastSpace = sliced.lastIndexOf(" ")
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim()}...`
}

function buildMetaFromStatic(
  entry: StaticSeoInput,
  validateAsset?: (relPath: string) => boolean
): RouteSeoMeta {
  const rel = normalizeAssetRelPath(entry.imagePath)
  const resolved =
    rel && (!validateAsset || /^https?:\/\//i.test(rel) || validateAsset(rel))
      ? resolvePublicAssetUrl(entry.imagePath)
      : null

  const canonical = `${SITE_ORIGIN}${entry.canonicalPath ?? entry.path}`
  let jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: entry.title,
    description: entry.description,
    url: canonical,
  }

  if (entry.path === "/") {
    jsonLd = ORG_JSON_LD
  } else if (entry.ogType === "profile") {
    jsonLd = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Prof. (Dr.) Rajneesh Talwar",
      jobTitle: "Dean, DICE & Head CSE Examination",
      affiliation: {
        "@type": "EducationalOrganization",
        name: "Chitkara University, Punjab",
      },
      url: canonical,
      image: resolved || DEFAULT_OG_IMAGE,
    }
  }

  return {
    path: entry.path,
    canonicalPath: entry.canonicalPath ?? entry.path,
    title: entry.title,
    description: entry.description,
    ogType: entry.ogType ?? "website",
    imageUrl: resolved || DEFAULT_OG_IMAGE,
    imageAlt: resolved ? entry.imageAlt || entry.title : DEFAULT_OG_ALT,
    isDefaultLogoImage: !resolved,
    indexable: entry.indexable ?? true,
    jsonLd,
  }
}

function firstValidImageUrl(
  candidates: Array<string | undefined | null>,
  validateAsset?: (relPath: string) => boolean
): string | null {
  for (const candidate of candidates) {
    const rel = normalizeAssetRelPath(candidate)
    if (!rel) continue
    if (!validateAsset || /^https?:\/\//i.test(rel) || validateAsset(rel)) {
      return resolvePublicAssetUrl(candidate)
    }
  }
  return null
}

/**
 * Generates SEO & OpenGraph metadata for every static and dynamic route in the DICE web app.
 */
export function buildRouteSeoCatalog(
  datasets: DatasetsForSeo,
  validateAsset?: (relPath: string) => boolean
): RouteSeoMeta[] {
  const routes: RouteSeoMeta[] = STATIC_ROUTE_INPUTS.map((s) =>
    buildMetaFromStatic(s, validateAsset)
  )

  // Dynamic prototypes: /work/:slug (canonical) + /projects/:slug (alias)
  for (const project of datasets.projects) {
    const slug = slugifySeoTitle(project.title)
    if (!slug) continue
    const desc = truncateDescription(
      project.description ||
        `${project.title} hardware & IoT prototype engineered by DICE students at Chitkara University.`
    )
    const imageUrl = firstValidImageUrl(project.images || [], validateAsset)
    const canonicalPath = `/work/${slug}`

    const baseProtoMeta: RouteSeoMeta = {
      path: canonicalPath,
      canonicalPath,
      title: `${project.title} | DICE Prototypes`,
      description: desc,
      ogType: "article",
      imageUrl: imageUrl || DEFAULT_OG_IMAGE,
      imageAlt: imageUrl ? `${project.title} hardware build at DICE Lab` : DEFAULT_OG_ALT,
      isDefaultLogoImage: !imageUrl,
      indexable: true,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        description: desc,
        url: `${SITE_ORIGIN}${canonicalPath}`,
        image: imageUrl || DEFAULT_OG_IMAGE,
        creator: {
          "@type": "EducationalOrganization",
          name: "DICE, Chitkara University",
        },
      },
    }

    routes.push(baseProtoMeta)
    routes.push({
      ...baseProtoMeta,
      path: `/projects/${slug}`,
      indexable: false,
    })
  }

  // Dynamic Field Chronicle entries matching chronicleData.ts slug generation exactly
  const rawChronicles = [
    ...(datasets.cmsChronicle || []).map((item) => ({
      categoryLabel: item.category ? item.category.toUpperCase() : "Event",
      title: item.title.trim(),
      date: item.date,
      body: item.body.trim(),
      slideUrls: item.image ? [item.image] : [],
    })),
    ...datasets.events.map((e) => ({
      categoryLabel: "Event",
      title: e.title.trim(),
      date: e.date,
      body: e.content.trim() || "Poster highlight from DICE event series.",
      slideUrls: e.images,
    })),
    ...datasets.hackathons.map((h) => ({
      categoryLabel: "Hackathon",
      title: h.name.trim(),
      date: h.year,
      body: h.description,
      slideUrls: h.images,
    })),
    ...datasets.competitions.map((c) => ({
      categoryLabel: "Competition",
      title: c.name.trim(),
      date: c.date,
      body: c.description || c.participation,
      slideUrls: c.images,
    })),
    ...datasets.industrialVisits.map((v) => ({
      categoryLabel: "Industrial Visit",
      title: v.title.trim(),
      date: v.date,
      body: v.content,
      slideUrls: [v.image_url],
    })),
    ...datasets.fdps.map((f) => ({
      categoryLabel: "FDP",
      title: f.title.trim(),
      date: `${f.date} to ${f.endDate}`,
      body: f.description,
      slideUrls: f.images.map((img) => img.url),
    })),
  ]

  const baseCounts = new Map<string, number>()
  for (const item of rawChronicles) {
    const base = slugifySeoTitle(item.title)
    baseCounts.set(base, (baseCounts.get(base) ?? 0) + 1)
  }

  const usedSlugs = new Set<string>()
  for (const item of rawChronicles) {
    const base = slugifySeoTitle(item.title)
    const needsDisambiguation = (baseCounts.get(base) ?? 0) > 1
    const dateSuffix = slugifySeoTitle(item.date)
    let slug = needsDisambiguation && dateSuffix ? `${base}-${dateSuffix}` : base

    if (usedSlugs.has(slug)) {
      let suffix = 2
      while (usedSlugs.has(`${slug}-${suffix}`)) {
        suffix += 1
      }
      slug = `${slug}-${suffix}`
    }
    usedSlugs.add(slug)

    const canonicalPath = `/chronicle/${slug}`
    const desc = truncateDescription(
      item.body || `${item.categoryLabel} (${item.date}) at DICE, Chitkara University.`
    )
    const imageUrl = firstValidImageUrl(item.slideUrls, validateAsset)

    routes.push({
      path: canonicalPath,
      canonicalPath,
      title: `${item.title} | DICE Field Chronicle`,
      description: desc,
      ogType: "article",
      imageUrl: imageUrl || DEFAULT_OG_IMAGE,
      imageAlt: imageUrl ? `${item.title} dispatch photo` : DEFAULT_OG_ALT,
      isDefaultLogoImage: !imageUrl,
      indexable: true,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: item.title,
        description: desc,
        url: `${SITE_ORIGIN}${canonicalPath}`,
        image: imageUrl || DEFAULT_OG_IMAGE,
        publisher: {
          "@type": "EducationalOrganization",
          name: "DICE, Chitkara University",
        },
      },
    })
  }

  return routes
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

/** Builds clean HTML head tags between SEO_META_START and SEO_META_END for static prerendering. */
export function renderSeoHeadBlock(meta: RouteSeoMeta): string {
  const canonical = `${SITE_ORIGIN}${meta.canonicalPath ?? meta.path}`
  const ogUrl = `${SITE_ORIGIN}${meta.path}`
  const robots = meta.indexable === false ? "noindex, follow" : "index, follow"

  const lines = [
    `<title>${escapeHtmlAttr(meta.title)}</title>`,
    `    <meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    `    <meta name="robots" content="${robots}" />`,
    `    <meta name="author" content="DICE, Chitkara University" />`,
    `    <meta name="copyright" content="© 2026 DICE CUIET, Chitkara University" />`,
    `    <meta name="theme-color" content="#FAF8F4" />`,
    `    <link rel="canonical" href="${escapeHtmlAttr(canonical)}" />`,
    ``,
    `    <meta property="og:type" content="${meta.ogType}" />`,
    `    <meta property="og:site_name" content="DICE · Chitkara University" />`,
    `    <meta property="og:url" content="${escapeHtmlAttr(ogUrl)}" />`,
    `    <meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `    <meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `    <meta property="og:image" content="${escapeHtmlAttr(meta.imageUrl)}" />`,
  ]

  if (meta.isDefaultLogoImage) {
    lines.push(
      `    <meta property="og:image:type" content="image/png" />`,
      `    <meta property="og:image:width" content="1200" />`,
      `    <meta property="og:image:height" content="630" />`
    )
  }

  lines.push(
    `    <meta property="og:image:alt" content="${escapeHtmlAttr(meta.imageAlt)}" />`,
    ``,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtmlAttr(meta.imageUrl)}" />`
  )

  if (meta.jsonLd) {
    const safeJson = JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c")
    lines.push(
      ``,
      `    <script type="application/ld+json">${safeJson}</script>`
    )
  }

  return lines.join("\n")
}
