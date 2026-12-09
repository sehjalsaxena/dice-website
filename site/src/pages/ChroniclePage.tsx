import { useMemo, useState } from "react"
import { Calendar, ChevronLeft, ChevronRight, Film, MapPin, Search, Trophy } from "lucide-react"
import { HazardBar } from "@/components/LabStripe"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { PanelSwitch } from "@/components/PanelTransition"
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
      venue: `${c.organizedBy} · ${c.venue}`,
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

  const filters: { key: ChronicleCategory; label: string; count: number }[] = [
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
        indexLabel="02 · Field Chronicle"
        title="Events, Hackathons & Wins"
        subtitle="A unified archive of DICE workshops, hackathons, IIT techfest podiums, industrial expos, and faculty development programmes."
        meta={`${counts.all} Archived Milestones`}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Highlight Bar: Past Events Film + Intake Notice */}
        <div className="lab-reticle rounded-sm border border-border bg-card overflow-hidden">
          <HazardBar height="thin" />
          <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-ink">
                Upcoming & Participation Desk
              </span>
              <p className="text-sm sm:text-base font-medium text-foreground">
                {CONTACT_INFO.upcomingEventsNotice}
              </p>
            </div>

            <Button
              variant="outline"
              onClick={() => setVideoOpen(true)}
              className="min-h-[44px] rounded-sm shrink-0 gap-2 border-foreground/30 hover:bg-[#111113] hover:text-[#FACC15]"
            >
              <Film className="h-4 w-4" aria-hidden="true" />
              <span>Watch Past Events Glimpse</span>
            </Button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter chronicle categories">
            {filters.map((f) => (
              <Button
                key={f.key}
                variant={category === f.key ? "default" : "outline"}
                onClick={() => setCategory(f.key)}
                className="min-h-[40px] rounded-sm font-mono text-xs"
              >
                {f.label} ({f.count})
              </Button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="chronicle-search" className="sr-only">
              Search chronicle entries
            </label>
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="chronicle-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, venues, dates..."
              className="pl-9 min-h-[42px] rounded-sm"
            />
          </div>
        </div>

        {/* Empty State or Unified Grid */}
        <PanelSwitch switchKey={category}>
          {filtered.length === 0 ? (
            <div className="rounded-md border border-border bg-card p-10 text-center space-y-4">
              <p className="text-base font-medium text-foreground">
                No chronicle entries match "{query.trim() || category}".
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setCategory("all")
                  setQuery("")
                }}
                className="min-h-[44px] rounded-sm"
              >
                Reset search and filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((entry) => (
                <article
                  key={entry.uid}
                  className="rounded-md border border-border bg-card overflow-hidden flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-muted overflow-hidden">
                      <MediaRenderer
                        src={entry.slides[0]?.url}
                        alt={entry.title}
                        label={entry.title}
                        width={640}
                        height={400}
                        className="w-full h-full object-cover"
                      />
                      {entry.slides.length > 1 && (
                        <span className="absolute top-2.5 right-2.5 rounded-sm bg-[#111113]/90 px-2.5 py-0.5 text-[11px] font-mono text-[#FACC15]">
                          {entry.slides.length} media
                        </span>
                      )}
                    </div>

                    <div className="p-5 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="outline" className="font-mono text-[11px] uppercase">
                          {entry.categoryLabel}
                        </Badge>
                        <span className="font-mono text-xs text-muted-foreground inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          {entry.date}
                        </span>
                      </div>

                      <h2 className="text-lg font-bold leading-snug text-foreground">
                        {entry.title}
                      </h2>

                      {entry.meta && (
                        <p className="text-xs font-semibold text-foreground bg-[#FACC15]/25 px-2 py-1 inline-flex items-center gap-1.5">
                          <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                          {entry.meta}
                        </p>
                      )}

                      {entry.venue && (
                        <p className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-brand-ink shrink-0" aria-hidden="true" />
                          <span className="line-clamp-1">{entry.venue}</span>
                        </p>
                      )}

                      <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                        {entry.body}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-4 pt-2 border-t border-border">
                    <button
                      type="button"
                      onClick={() => setActive({ item: entry, idx: 0 })}
                      className="min-h-[40px] w-full text-left font-mono text-xs font-semibold uppercase tracking-wider text-brand-ink hover:underline"
                    >
                      Read Full Entry
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </PanelSwitch>
      </section>

      {/* Reader Modal */}
      <Dialog open={Boolean(active)} onOpenChange={() => setActive(null)}>
        <DialogContent className="sm:max-w-4xl">
          {active && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-brand-ink">
                  <span>{active.item.categoryLabel}</span>
                  <span>·</span>
                  <span>{active.item.date}</span>
                </div>
                <DialogTitle className="text-xl sm:text-2xl">{active.item.title}</DialogTitle>
                {active.item.venue && (
                  <p className="text-xs text-muted-foreground">{active.item.venue}</p>
                )}
              </DialogHeader>

              {active.item.slides.length > 0 && (
                <div className="space-y-3">
                  <div className="relative aspect-[16/10] rounded-sm overflow-hidden bg-zinc-950 border border-border">
                    <MediaRenderer
                      src={active.item.slides[active.idx]?.url}
                      alt={active.item.slides[active.idx]?.caption || active.item.title}
                      videoControls
                      videoAutoPlay
                      width={800}
                      height={500}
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
                          className="absolute left-3 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-sm bg-[#111113]/90 text-white inline-flex items-center justify-center hover:bg-[#FACC15] hover:text-[#111113]"
                          aria-label="Previous media"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActive({
                              ...active,
                              idx: (active.idx + 1) % active.item.slides.length,
                            })
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-sm bg-[#111113]/90 text-white inline-flex items-center justify-center hover:bg-[#FACC15] hover:text-[#111113]"
                          aria-label="Next media"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
                    <span>{active.item.slides[active.idx]?.caption || "Archive Media"}</span>
                    <span>
                      {active.idx + 1} / {active.item.slides.length}
                    </span>
                  </div>
                </div>
              )}

              <DialogDescription className="text-sm sm:text-base text-foreground leading-relaxed whitespace-pre-line pt-2">
                {active.item.body}
              </DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Past Events Video Modal (Constrained height so header, close button & controls stay visible) */}
      <Dialog open={videoOpen} onOpenChange={setVideoOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{HOME_COPY.pastEventsTitle}</DialogTitle>
            <DialogDescription className="text-sm leading-relaxed">
              {HOME_COPY.pastEventsBody}
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center pt-1">
            <div className="w-full max-w-[300px] max-h-[54vh] aspect-[9/16] rounded-sm overflow-hidden bg-black border border-border">
              <MediaRenderer
                src={CORE_MEDIA.pastEventsVideo}
                videoControls
                videoAutoPlay
                videoMuted={false}
                width={360}
                height={640}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  )
}
