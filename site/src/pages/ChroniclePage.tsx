import { useMemo, useState } from "react"
import { Calendar, ChevronLeft, ChevronRight, Film, MapPin, Search, Trophy } from "lucide-react"
import AnimatedContent from "@/components/AnimatedContent"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { MediaRenderer } from "@/components/MediaRenderer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { CONTACT_INFO, CORE_MEDIA, HOME_COPY, siteData } from "@/data/diceData"

type ChronicleCategory = "all" | "event" | "competition" | "visit" | "hackathon" | "fdp"

interface ChronicleEntry {
  uid: string
  category: Exclude<ChronicleCategory, "all">
  categoryLabel: string
  title: string
  date: string
  body: string
  meta?: string
  venue?: string
  slides: { url: string; caption?: string }[]
}

export function ChroniclePage({
  initialCategory = "all",
}: {
  initialCategory?: ChronicleCategory
}) {
  const [category, setCategory] = useState<ChronicleCategory>(initialCategory)
  const [query, setQuery] = useState("")
  const [active, setActive] = useState<{ item: ChronicleEntry; idx: number } | null>(null)
  const [videoOpen, setVideoOpen] = useState(false)

  const allEntries = useMemo<ChronicleEntry[]>(() => {
    const events: ChronicleEntry[] = siteData.events.map((e) => ({
      uid: `event-${e.id}`,
      category: "event",
      categoryLabel: "Event",
      title: e.title.trim(),
      date: e.date,
      body: e.content.trim() || "Poster highlight from DICE event series.",
      slides: e.images.map((url) => ({ url })),
    }))

    const comps: ChronicleEntry[] = siteData.competitions.map((c) => ({
      uid: `comp-${c.sno}`,
      category: "competition",
      categoryLabel: "Competition",
      title: c.name,
      date: c.date,
      body: c.description || c.participation,
      meta: c.participation.length <= 45 ? c.participation : undefined,
      venue: `${c.organizedBy} • ${c.venue}`,
      slides: c.images.map((url) => ({ url })),
    }))

    const visits: ChronicleEntry[] = siteData.industrialVisits.map((v, i) => ({
      uid: `visit-${i}`,
      category: "visit",
      categoryLabel: "Industrial Visit",
      title: v.title,
      date: v.date,
      body: v.content,
      slides: [{ url: v.image_url }],
    }))

    const hacks: ChronicleEntry[] = siteData.hackathons.map((h, i) => ({
      uid: `hack-${i}`,
      category: "hackathon",
      categoryLabel: "Hackathon",
      title: h.name,
      date: h.year,
      body: h.description,
      slides: [
        ...h.images.map((url) => ({ url })),
        ...(h.videos || []).map((url) => ({ url })),
      ],
    }))

    const fdps: ChronicleEntry[] = siteData.fdps.map((f) => ({
      uid: `fdp-${f.id}`,
      category: "fdp",
      categoryLabel: "FDP",
      title: f.title,
      date: `${f.date} to ${f.endDate}`,
      body: f.description,
      slides: f.images,
    }))

    return [...events, ...hacks, ...comps, ...visits, ...fdps]
  }, [])

  const counts = useMemo(
    () => ({
      all: allEntries.length,
      event: siteData.events.length,
      competition: siteData.competitions.length,
      visit: siteData.industrialVisits.length,
      hackathon: siteData.hackathons.length,
      fdp: siteData.fdps.length,
    }),
    [allEntries.length]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allEntries.filter((entry) => {
      if (category !== "all" && entry.category !== category) return false
      if (!q) return true
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.body.toLowerCase().includes(q) ||
        entry.date.toLowerCase().includes(q) ||
        (entry.venue || "").toLowerCase().includes(q)
      )
    })
  }, [allEntries, category, query])

  const pills: { key: ChronicleCategory; label: string; count: number }[] = [
    { key: "all", label: "All", count: counts.all },
    { key: "event", label: "Events", count: counts.event },
    { key: "hackathon", label: "Hackathons", count: counts.hackathon },
    { key: "competition", label: "Competitions", count: counts.competition },
    { key: "visit", label: "Industrial Visits", count: counts.visit },
    { key: "fdp", label: "FDPs", count: counts.fdp },
  ]

  return (
    <Layout>
      <PageHeader
        indexLabel="02 / FIELD CHRONICLE"
        title="Events, Hackathons & Wins"
        subtitle="A unified archive of DICE workshops, hackathons, IIT techfest podiums, industrial expos, and faculty development programmes."
        meta={`${counts.all} Archived Milestones`}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Highlight Bar: Past Events Film + Ms Navneet Notice */}
        <div className="rounded-2xl border border-border bg-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-red-600">
              Upcoming & Participation
            </span>
            <p className="text-sm sm:text-base font-medium">
              {CONTACT_INFO.upcomingEventsNotice}
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => setVideoOpen(true)}
            className="rounded-full shrink-0 gap-2"
          >
            <Film className="h-4 w-4 text-red-600" />
            <span>Watch Past Events Glimpse</span>
          </Button>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {pills.map((p) => (
              <Button
                key={p.key}
                size="sm"
                variant={category === p.key ? "default" : "outline"}
                onClick={() => setCategory(p.key)}
                className={
                  category === p.key
                    ? "rounded-full bg-red-600 hover:bg-red-700 text-white"
                    : "rounded-full"
                }
              >
                {p.label} ({p.count})
              </Button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, venues, dates..."
              className="pl-9 h-10 rounded-xl"
            />
          </div>
        </div>

        {/* Unified Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((entry, idx) => (
            <AnimatedContent key={entry.uid} distance={16} duration={0.45} delay={(idx % 3) * 0.04}>
              <article
                onClick={() => setActive({ item: entry, idx: 0 })}
                className="group rounded-2xl border border-border bg-card overflow-hidden flex flex-col justify-between h-full cursor-pointer hover:border-red-500/50 transition-colors"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-muted overflow-hidden">
                    <MediaRenderer
                      src={entry.slides[0]?.url}
                      alt={entry.title}
                      label={entry.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    {entry.slides.length > 1 && (
                      <span className="absolute top-2.5 right-2.5 rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-mono text-white">
                        {entry.slides.length} slides
                      </span>
                    )}
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="outline" className="font-mono text-[10px] uppercase border-red-500/35 text-red-600">
                        {entry.categoryLabel}
                      </Badge>
                      <span className="font-mono text-[11px] text-muted-foreground inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {entry.date}
                      </span>
                    </div>

                    <h2 className="text-lg font-bold leading-snug group-hover:text-red-600 transition-colors">
                      {entry.title}
                    </h2>

                    {entry.meta && (
                      <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 inline-flex items-center gap-1">
                        <Trophy className="h-3.5 w-3.5" />
                        {entry.meta}
                      </p>
                    )}

                    {entry.venue && (
                      <p className="text-xs text-muted-foreground inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-red-600 shrink-0" />
                        <span className="line-clamp-1">{entry.venue}</span>
                      </p>
                    )}

                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {entry.body}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-4 text-xs font-semibold text-red-600">
                  Read full entry →
                </div>
              </article>
            </AnimatedContent>
          ))}
        </div>
      </section>

      {/* Reader Modal */}
      <Dialog open={Boolean(active)} onOpenChange={() => setActive(null)}>
        <DialogContent className="max-w-4xl max-h-[88vh] overflow-y-auto">
          {active && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-red-600">
                  <span>{active.item.categoryLabel}</span>
                  <span>•</span>
                  <span>{active.item.date}</span>
                </div>
                <DialogTitle className="text-2xl">{active.item.title}</DialogTitle>
                {active.item.venue && (
                  <p className="text-xs text-muted-foreground">{active.item.venue}</p>
                )}
              </DialogHeader>

              {active.item.slides.length > 0 && (
                <div className="space-y-3">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-zinc-900 border border-border">
                    <MediaRenderer
                      src={active.item.slides[active.idx]?.url}
                      alt={active.item.slides[active.idx]?.caption || active.item.title}
                      videoControls
                      videoAutoPlay
                      className="w-full h-full object-contain"
                    />
                    {active.item.slides.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActive({
                              ...active,
                              idx:
                                (active.idx - 1 + active.item.slides.length) %
                                active.item.slides.length,
                            })
                          }
                          className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-black/65 text-white inline-flex items-center justify-center hover:bg-red-600 cursor-pointer"
                          aria-label="Previous media"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActive({
                              ...active,
                              idx: (active.idx + 1) % active.item.slides.length,
                            })
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-black/65 text-white inline-flex items-center justify-center hover:bg-red-600 cursor-pointer"
                          aria-label="Next media"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
                    <span>{active.item.slides[active.idx]?.caption || "Gallery Media"}</span>
                    <span>
                      {active.idx + 1} / {active.item.slides.length}
                    </span>
                  </div>
                </div>
              )}

              <DialogDescription className="text-sm sm:text-base text-foreground/90 leading-relaxed whitespace-pre-line pt-2">
                {active.item.body}
              </DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Past Events Video Modal */}
      <Dialog open={videoOpen} onOpenChange={setVideoOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{HOME_COPY.pastEventsTitle}</DialogTitle>
            <DialogDescription className="text-sm leading-relaxed">
              {HOME_COPY.pastEventsBody}
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center pt-2">
            <MediaRenderer
              src={CORE_MEDIA.pastEventsVideo}
              videoControls
              videoAutoPlay
              videoMuted={false}
              className="rounded-2xl max-h-[520px] w-auto bg-black"
            />
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  )
}
