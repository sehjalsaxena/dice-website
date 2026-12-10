import { isKnownBrokenAsset, slugifyTitle, siteData } from "@/data/diceData"
import cmsChronicle from "./cms-chronicle.json"

export type ChronicleCategory = "all" | "event" | "competition" | "visit" | "hackathon" | "fdp"

export interface ChronicleSlide {
  url: string
  caption?: string
}

export interface ChronicleEntry {
  uid: string
  slug: string
  category: Exclude<ChronicleCategory, "all">
  categoryLabel: string
  title: string
  date: string
  body: string
  meta?: string
  venue?: string
  organizedBy?: string
  participation?: string
  slides: ChronicleSlide[]
}

interface RawChronicleInput {
  uid: string
  category: Exclude<ChronicleCategory, "all">
  categoryLabel: string
  title: string
  date: string
  body: string
  meta?: string
  venue?: string
  organizedBy?: string
  participation?: string
  slides: ChronicleSlide[]
}

const CATEGORY_LABEL_MAP: Record<Exclude<ChronicleCategory, "all">, string> = {
  event: "Event",
  hackathon: "Hackathon",
  competition: "Competition",
  visit: "Industrial Visit",
  fdp: "FDP",
}

function buildChronicleEntries(): ChronicleEntry[] {
  const cmsItems: RawChronicleInput[] = (
    cmsChronicle.items as Array<{
      title: string
      category?: Exclude<ChronicleCategory, "all">
      date: string
      venue?: string
      body: string
      image?: string
    }>
  ).map((item, idx) => {
    const cat = item.category || "event"
    return {
      uid: `cms-${idx}`,
      category: cat,
      categoryLabel: CATEGORY_LABEL_MAP[cat] || "Event",
      title: item.title.trim(),
      date: item.date,
      body: item.body.trim(),
      venue: item.venue?.trim() || undefined,
      slides: item.image ? [{ url: item.image }] : [],
    }
  })

  const events: RawChronicleInput[] = siteData.events.map((e) => ({
    uid: `event-${e.id}`,
    category: "event",
    categoryLabel: "Event",
    title: e.title.trim(),
    date: e.date,
    body: e.content.trim() || "Poster highlight from DICE event series.",
    slides: e.images.map((url) => ({ url })),
  }))

  const hacks: RawChronicleInput[] = siteData.hackathons.map((h, i) => ({
    uid: `hack-${i}`,
    category: "hackathon",
    categoryLabel: "Hackathon",
    title: h.name.trim(),
    date: h.year,
    body: h.description,
    slides: [
      ...h.images.map((url) => ({ url })),
      ...(h.videos || []).map((url) => ({ url })),
    ],
  }))

  const comps: RawChronicleInput[] = siteData.competitions.map((c) => ({
    uid: `comp-${c.sno}`,
    category: "competition",
    categoryLabel: "Competition",
    title: c.name.trim(),
    date: c.date,
    body: c.description || c.participation,
    meta: c.participation.length <= 45 ? c.participation : undefined,
    venue: c.venue ? `${c.organizedBy} · ${c.venue}` : c.organizedBy,
    organizedBy: c.organizedBy,
    participation: c.participation,
    slides: c.images.map((url) => ({ url })),
  }))

  const visits: RawChronicleInput[] = siteData.industrialVisits.map((v, i) => ({
    uid: `visit-${i}`,
    category: "visit",
    categoryLabel: "Industrial Visit",
    title: v.title.trim(),
    date: v.date,
    body: v.content,
    slides: [{ url: v.image_url }],
  }))

  const fdps: RawChronicleInput[] = siteData.fdps.map((f) => ({
    uid: `fdp-${f.id}`,
    category: "fdp",
    categoryLabel: "FDP",
    title: f.title.trim(),
    date: `${f.date} to ${f.endDate}`,
    body: f.description,
    slides: f.images,
  }))

  const combinedRaw = [...cmsItems, ...events, ...hacks, ...comps, ...visits, ...fdps]
  const combined = combinedRaw.map((item) => ({
    ...item,
    slides: item.slides.filter((s) => !isKnownBrokenAsset(s.url)),
  }))

  // Count base title slugs so collisions disambiguate cleanly using the entry date.
  const baseCounts = new Map<string, number>()
  for (const item of combined) {
    const base = slugifyTitle(item.title)
    baseCounts.set(base, (baseCounts.get(base) ?? 0) + 1)
  }

  const usedSlugs = new Set<string>()
  return combined.map((item) => {
    const base = slugifyTitle(item.title)
    const needsDisambiguation = (baseCounts.get(base) ?? 0) > 1
    const dateSuffix = slugifyTitle(item.date)
    let candidate = needsDisambiguation && dateSuffix ? `${base}-${dateSuffix}` : base

    if (usedSlugs.has(candidate)) {
      let suffix = 2
      while (usedSlugs.has(`${candidate}-${suffix}`)) {
        suffix += 1
      }
      candidate = `${candidate}-${suffix}`
    }
    usedSlugs.add(candidate)

    return {
      ...item,
      slug: candidate,
    }
  })
}

export const CHRONICLE_ENTRIES: ChronicleEntry[] = buildChronicleEntries()

/** Resolves a chronicle milestone and its index in the canonical archive by URL slug. */
export function findChronicleBySlug(
  slug: string | undefined
): { entry: ChronicleEntry; index: number } | null {
  if (!slug) return null
  const normalized = slug.toLowerCase().trim()
  const index = CHRONICLE_ENTRIES.findIndex((item) => item.slug === normalized)
  if (index === -1) return null
  return { entry: CHRONICLE_ENTRIES[index], index }
}

export interface ChronicleScheduleDay {
  dayLabel: string
  dateLabel?: string
  summary: string
}

export interface ChronicleSection {
  eyebrow: string
  paragraphs: string[]
}

export interface ParsedChronicleArticle {
  lead: string
  themes: string[]
  scheduleDays: ChronicleScheduleDay[]
  sections: ChronicleSection[]
  stats: string[]
  sdgs: string[]
  hashtags: string[]
}

const ABBREV_MARKER = "\u0000"
const ABBREV_LIST = [
  "Dr.",
  "Prof.",
  "Mr.",
  "Mrs.",
  "Ms.",
  "Er.",
  "No.",
  "Ph.",
  "i.e.",
  "e.g.",
  "vs.",
  "etc.",
  "Tech.",
]

function sanitizeChronicleCopy(raw: string): string {
  return raw
    .replace(/hashtag#([A-Za-z0-9_]+)/g, "#$1")
    .replace(/\bDr\.([A-Z])/g, "Dr. $1")
    .replace(/([a-z0-9)”"])\.(?=(?:Day\s+\d+|[A-Z][a-z]))/g, "$1. ")
    .replace(/([”"])(?=[a-zA-Z0-9])/g, "$1 ")
    .replace(/,[ \t]+/g, ", ")
    .replace(/[ \t]{2,}/g, " ")
    .trim()
}

function splitCleanSentences(block: string): string[] {
  let masked = block.replace(/(\d)\.(\d)/g, `$1${ABBREV_MARKER}$2`)
  for (const abbr of ABBREV_LIST) {
    const escaped = abbr.replace(".", "\\.")
    masked = masked.replace(new RegExp(escaped, "g"), abbr.replace(".", ABBREV_MARKER))
  }
  const parts = masked
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"“'‘#])/)
    .map((s) => s.replace(new RegExp(ABBREV_MARKER, "g"), ".").trim())
    .filter(Boolean)
  return parts
}

const SECTION_EYEBROWS = [
  "01 · Session Scope & Technical Focus",
  "02 · Activities & Key Engagement",
  "03 · Outcomes & Campus Impact",
  "04 · Extended Highlights",
]

/**
 * Transforms monolithic chronicle copy into structured editorial sections,
 * day-by-day program schedules, extracted scale metrics, themes, and SDG badges.
 */
export function parseChronicleArticle(rawBody: string): ParsedChronicleArticle {
  const cleaned = sanitizeChronicleCopy(rawBody)

  const sdgs = Array.from(
    new Set(
      [...cleaned.matchAll(/\bSDG\s+(\d+)\b/gi)].map((m) => `SDG ${m[1]}`)
    )
  )

  const hashtags = Array.from(
    new Set([...cleaned.matchAll(/#([A-Za-z][A-Za-z0-9_-]+)/g)].map((m) => `#${m[1]}`))
  )

  const stats = Array.from(
    new Set(
      [
        ...cleaned.matchAll(
          /\b(?:over\s+|around\s+|more than\s+)?\d+\+?\s+(?:students|participants|faculty members|presentations|projects|teams)\b/gi
        ),
      ].map((m) => m[0].trim())
    )
  ).slice(0, 4)

  // Extract explicit multi-day schedule when formatted as "Day 1 (date) ... Day 2 (date) ..."
  const scheduleDays: ChronicleScheduleDay[] = []
  let narrativeSource = cleaned
  const dayStartMatch = cleaned.match(/\bDay\s+1\s*\([^)]+\)/)
  if (dayStartMatch && dayStartMatch.index !== undefined) {
    const beforeDays = cleaned.slice(0, dayStartMatch.index).trim()
    const daysSlice = cleaned.slice(dayStartMatch.index)
    const closingMatch = daysSlice.match(
      /\b(?:The Faculty Development Program concluded|Overall,\s+the program)\b/
    )
    const daysBlock =
      closingMatch && closingMatch.index !== undefined
        ? daysSlice.slice(0, closingMatch.index).trim()
        : daysSlice
    const afterDays =
      closingMatch && closingMatch.index !== undefined
        ? daysSlice.slice(closingMatch.index).trim()
        : ""

    const dayMatches = [
      ...daysBlock.matchAll(
        /(Day\s+\d+)\s*\(([^)]+)\)\s*([\s\S]*?)(?=(?:Day\s+\d+\s*\([^)]+\))|$)/g
      ),
    ]
    for (const dm of dayMatches) {
      const summary = dm[3].trim()
      if (summary) {
        scheduleDays.push({
          dayLabel: dm[1].trim(),
          dateLabel: dm[2].trim(),
          summary,
        })
      }
    }
    narrativeSource = [beforeDays, afterDays].filter(Boolean).join("\n\n")
  }

  // Extract listed themes (e.g. "featured 3 themes : A , B , C.")
  const themes: string[] = []
  const themeMatch = narrativeSource.match(
    /\bfeatured\s+\d+\s+themes\s*:\s*([^.\n]+)\./i
  )
  if (themeMatch?.[1]) {
    themes.push(
      ...themeMatch[1]
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    )
  }

  // Group sentences/paragraphs cleanly so every section stays light and readable.
  const explicitBlocks = narrativeSource
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)

  const allSentences = explicitBlocks.flatMap((block) => splitCleanSentences(block))
  if (allSentences.length === 0) {
    return {
      lead: cleaned,
      themes,
      scheduleDays,
      sections: [],
      stats,
      sdgs,
      hashtags,
    }
  }

  const leadCount = allSentences.length > 3 ? 2 : 1
  const lead = allSentences.slice(0, leadCount).join(" ")
  const restSentences = allSentences.slice(leadCount)

  const sections: ChronicleSection[] = []
  if (restSentences.length > 0) {
    // Pair into digestible 2-sentence paragraphs, then group 2 paragraphs per editorial block.
    const miniParas: string[] = []
    for (let i = 0; i < restSentences.length; i += 2) {
      miniParas.push(restSentences.slice(i, i + 2).join(" "))
    }

    for (let i = 0; i < miniParas.length; i += 2) {
      const eyebrow =
        SECTION_EYEBROWS[sections.length] || `0${sections.length + 1} · Dispatch Details`
      sections.push({
        eyebrow,
        paragraphs: miniParas.slice(i, i + 2),
      })
    }
  }

  return {
    lead,
    themes,
    scheduleDays,
    sections,
    stats,
    sdgs,
    hashtags,
  }
}
