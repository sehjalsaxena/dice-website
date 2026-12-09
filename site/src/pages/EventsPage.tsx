import { useEffect, useMemo, useState } from "react"
import { Calendar, PhoneCall, Search } from "lucide-react"
import AnimatedContent from "@/components/AnimatedContent"
import BlurText from "@/components/BlurText"
import Particles from "@/components/Particles"
import ScrollVelocity from "@/components/ScrollVelocity"
import SpotlightCard from "@/components/SpotlightCard"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { FaqSection } from "@/components/FaqSection"
import { MediaRenderer } from "@/components/MediaRenderer"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import {
  CONTACT_INFO,
  CORE_MEDIA,
  HOME_COPY,
  siteData,
  type EventItem,
} from "@/data/diceData"

function EventCard({
  event,
  onSelect,
}: {
  event: EventItem
  onSelect: (ev: EventItem) => void
}) {
  const theme = useResolvedTheme()
  const [imgIdx, setImgIdx] = useState(0)

  useEffect(() => {
    if (event.images.length <= 1) return
    const timer = setInterval(() => {
      setImgIdx((prev) => (prev + 1) % event.images.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [event.images.length])

  return (
    <SpotlightCard
      theme={theme}
      spotlightColor="rgba(220, 38, 38, 0.18)"
      className="p-5 rounded-3xl border border-border/80 flex flex-col justify-between gap-4 h-full cursor-pointer"
      onClick={() => onSelect(event)}
    >
      <div className="space-y-3.5">
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-muted border border-border/60">
          <MediaRenderer
            src={event.images[imgIdx]}
            alt={`${event.title.trim()} image ${imgIdx + 1}`}
            className="w-full h-full object-cover"
          />
          {event.images.length > 1 && (
            <span className="absolute top-2.5 right-2.5 rounded-full bg-black/65 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-mono text-white">
              {imgIdx + 1}/{event.images.length}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <Badge variant="outline" className="font-mono text-xs border-red-500/35 text-red-500 gap-1">
            <Calendar className="h-3 w-3" />
            {event.date}
          </Badge>
          <span className="text-[11px] font-mono text-muted-foreground">#{event.id}</span>
        </div>

        <h3 className="text-lg font-bold tracking-tight leading-snug">
          {event.title.trim()}
        </h3>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
          {event.content.trim() || "Poster & visual highlight from DICE event series."}
        </p>
      </div>

      <span className="text-xs font-semibold text-red-500 hover:underline pt-1">
        Read full details & view all photos →
      </span>
    </SpotlightCard>
  )
}

export function EventsPage() {
  const [query, setQuery] = useState("")
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null)

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return siteData.events
    return siteData.events.filter(
      (ev) =>
        ev.title.toLowerCase().includes(q) ||
        ev.content.toLowerCase().includes(q) ||
        ev.date.includes(q)
    )
  }, [query])

  return (
    <Layout>
      <PageHeader
        eyebrow="Workshops, Webinars & Expos"
        title="DICE Events"
        subtitle="Explore upcoming technical workshops, build tracks, and all 20 documented DICE events."
        badgeText={`${siteData.events.length} Events Archived`}
      />

      {/* Upcoming Events & Kinetic Ticker */}
      <section className="py-12 space-y-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500">
            Upcoming & Ongoing Tracks
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold">Upcoming Events</h2>
        </div>

        <div className="py-4 bg-zinc-950 text-white border-y border-red-500/30 overflow-hidden">
          <ScrollVelocity
            texts={[CONTACT_INFO.upcomingMarqueeText]}
            velocity={42}
            className="text-base sm:text-lg font-semibold tracking-wide"
          />
        </div>

        <div className="max-w-3xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 rounded-2xl border border-red-500/30 bg-red-500/8 px-6 py-4 text-center sm:text-left">
            <PhoneCall className="h-5 w-5 text-red-500 shrink-0" />
            <p className="text-sm sm:text-base font-medium">
              {CONTACT_INFO.upcomingEventsNotice}
            </p>
          </div>
        </div>
      </section>

      {/* All Events Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Past Events Archive ({filteredEvents.length})
          </h2>
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events, topics, dates..."
              className="pl-10 h-10 rounded-xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((ev, idx) => (
            <AnimatedContent key={ev.id} distance={24} duration={0.5} delay={(idx % 3) * 0.05}>
              <EventCard event={ev} onSelect={setSelectedEvent} />
            </AnimatedContent>
          ))}
        </div>
      </section>

      {/* Past Events Video Glimpse */}
      <section className="relative overflow-hidden py-20 mt-8 bg-zinc-950 text-white border-y border-border/60">
        <div className="absolute inset-0 opacity-50 pointer-events-none">
          <Particles
            particleCount={90}
            particleSpread={9}
            speed={0.07}
            particleColors={["#ef4444", "#ffffff"]}
            particleBaseSize={70}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <Badge variant="outline" className="border-red-500/40 text-red-400">
              Visual Story
            </Badge>
            <BlurText
              text={HOME_COPY.pastEventsTitle}
              animateBy="words"
              delay={60}
              className="text-3xl sm:text-4xl font-bold text-white"
            />
            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
              {HOME_COPY.pastEventsBody}
            </p>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="rounded-full p-2 border border-red-500/35 bg-gradient-to-b from-red-600/20 to-transparent shadow-2xl shadow-red-600/20">
              <MediaRenderer
                src={CORE_MEDIA.pastEventsVideo}
                videoControls
                videoAutoPlay
                videoMuted
                videoLoop
                className="rounded-full w-[280px] sm:w-[320px] h-[440px] sm:h-[520px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <FaqSection />

      {/* Full Event Modal */}
      <Dialog open={Boolean(selectedEvent)} onOpenChange={() => setSelectedEvent(null)}>
        <DialogContent className="max-w-3xl max-h-[88vh] overflow-y-auto">
          {selectedEvent && (
            <>
              <DialogHeader>
                <div className="text-xs font-mono text-red-500">{selectedEvent.date}</div>
                <DialogTitle className="text-2xl">{selectedEvent.title.trim()}</DialogTitle>
                <DialogDescription className="text-sm text-foreground/90 leading-relaxed pt-2 whitespace-pre-line">
                  {selectedEvent.content.trim() || "Event gallery."}
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {selectedEvent.images.map((img, i) => (
                  <div key={i} className="aspect-[16/10] rounded-xl overflow-hidden bg-muted border border-border/60">
                    <MediaRenderer
                      src={img}
                      alt={`${selectedEvent.title} photo ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  )
}
