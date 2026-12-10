import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { Calendar, Film, MapPin, Search, Trophy } from "lucide-react"
import { ForwardMark } from "@/components/DiceIcons"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { ParticipationNotice } from "@/components/ParticipationNotice"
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
import { CHRONICLE_ENTRIES, type ChronicleCategory } from "@/data/chronicleData"
import { CORE_MEDIA, HOME_COPY, siteData } from "@/data/diceData"

export function ChroniclePage({
  initialCategory = "all",
}: {
  initialCategory?: ChronicleCategory
}) {
  const [category, setCategory] = useState<ChronicleCategory>(initialCategory)
  const [query, setQuery] = useState("")
  const [videoOpen, setVideoOpen] = useState(false)

  const counts = useMemo(
    () => ({
      all: CHRONICLE_ENTRIES.length,
      event: siteData.events.length,
      competition: siteData.competitions.length,
      visit: siteData.industrialVisits.length,
      hackathon: siteData.hackathons.length,
      fdp: siteData.fdps.length,
    }),
    []
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return CHRONICLE_ENTRIES.filter((entry) => {
      if (category !== "all" && entry.category !== category) return false
      if (!q) return true
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.body.toLowerCase().includes(q) ||
        entry.date.toLowerCase().includes(q) ||
        (entry.venue || "").toLowerCase().includes(q)
      )
    })
  }, [category, query])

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

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8">
        {/* Highlight Bar: Past Events Film + Intake Notice */}
        <div className="rounded-sm border border-border border-l-4 border-l-primary bg-card overflow-hidden">
          <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-ink">
                Upcoming & Participation Desk
              </span>
              <ParticipationNotice />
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
          <div className="flex flex-wrap gap-1.5 sm:gap-2" role="group" aria-label="Filter chronicle categories">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filtered.map((entry) => (
                <Link
                  key={entry.uid}
                  to={`/chronicle/${entry.slug}`}
                  className="group rounded-sm border border-border bg-card hover:border-foreground/50 overflow-hidden flex flex-col justify-between h-full transition-colors"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-muted overflow-hidden">
                      <MediaRenderer
                        src={entry.slides[0]?.url}
                        alt={entry.title}
                        label={entry.title}
                        width={640}
                        height={400}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-4 sm:p-5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="outline" className="font-mono text-[11px] uppercase">
                          {entry.categoryLabel}
                        </Badge>
                        <span className="font-mono text-xs text-muted-foreground inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          {entry.date}
                        </span>
                      </div>

                      <h2 className="text-lg font-bold leading-snug text-foreground group-hover:text-brand-ink transition-colors">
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

                      <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        {entry.body}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 min-h-[44px] border-t border-border bg-secondary/35 group-hover:bg-[#FACC15] group-hover:text-[#111113] flex items-center justify-between gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition-colors">
                    <span>
                      Open Entry{entry.slides.length > 1 ? ` · ${entry.slides.length} Media` : ""}
                    </span>
                    <ForwardMark className="h-3.5 w-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </PanelSwitch>
      </section>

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
