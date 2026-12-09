import { slugifyTitle, siteData } from "@/data/diceData"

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

function buildChronicleEntries(): ChronicleEntry[] {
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

  const combined = [...events, ...hacks, ...comps, ...visits, ...fdps]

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
