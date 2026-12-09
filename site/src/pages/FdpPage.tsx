import { useEffect, useState } from "react"
import { Calendar, ChevronLeft, ChevronRight, Expand } from "lucide-react"
import AnimatedContent from "@/components/AnimatedContent"
import SpotlightCard from "@/components/SpotlightCard"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { MediaRenderer } from "@/components/MediaRenderer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import { siteData, type FdpItem } from "@/data/diceData"

function formatFdpDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

function FdpCard({
  fdp,
  onInspect,
}: {
  fdp: FdpItem
  onInspect: (fdp: FdpItem, idx: number) => void
}) {
  const theme = useResolvedTheme()
  const [slideIdx, setSlideIdx] = useState(0)

  useEffect(() => {
    if (fdp.images.length <= 1) return
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % fdp.images.length)
    }, 3200)
    return () => clearInterval(timer)
  }, [fdp.images.length])

  const current = fdp.images[slideIdx]

  return (
    <SpotlightCard
      theme={theme}
      spotlightColor="rgba(220, 38, 38, 0.18)"
      className="p-6 rounded-3xl border border-border/80 flex flex-col justify-between gap-5 h-full"
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Badge variant="outline" className="font-mono text-xs border-red-500/35 text-red-500 gap-1.5">
            <Calendar className="h-3 w-3" />
            {formatFdpDate(fdp.date)} — {formatFdpDate(fdp.endDate)}
          </Badge>
          <h2 className="text-xl font-bold tracking-tight leading-snug">{fdp.title}</h2>
        </div>

        {/* Slideshow */}
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900 border border-border/60">
          <MediaRenderer
            src={current?.url}
            alt={`${fdp.title} — ${current?.caption}`}
            onClick={() => onInspect(fdp, slideIdx)}
            className="w-full h-full object-cover cursor-pointer"
          />

          <button
            type="button"
            onClick={() => onInspect(fdp, slideIdx)}
            className="absolute top-2.5 right-2.5 h-8 w-8 rounded-full bg-black/65 text-white inline-flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer"
            aria-label="Inspect FDP gallery"
          >
            <Expand className="h-3.5 w-3.5" />
          </button>

          {fdp.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setSlideIdx((prev) => (prev - 1 + fdp.images.length) % fdp.images.length)
                }
                className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-black/60 text-white inline-flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer"
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSlideIdx((prev) => (prev + 1) % fdp.images.length)}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-black/60 text-white inline-flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer"
                aria-label="Next slide"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-4 py-2.5 text-white flex items-center justify-between gap-2">
            <span className="text-xs font-medium truncate">{current?.caption}</span>
            <span className="text-[11px] font-mono opacity-80 shrink-0">
              {slideIdx + 1}/{fdp.images.length}
            </span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-6">
          {fdp.description}
        </p>
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={() => onInspect(fdp, slideIdx)}
        className="w-full rounded-xl"
      >
        Read Full Summary & Browse {fdp.images.length} Slides
      </Button>
    </SpotlightCard>
  )
}

export function FdpPage() {
  const [active, setActive] = useState<{ fdp: FdpItem; idx: number } | null>(null)

  return (
    <Layout>
      <PageHeader
        eyebrow="Academic Upskilling"
        title="Faculty Development Programme"
        subtitle="Five-day interdisciplinary FDPs covering IoT, Arduino, Raspberry Pi, Python, AR/VR, AI, Generative & Agentic AI, Blockchain, and Bibliometric Analysis."
        badgeText="3 Editions (2024–2026)"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {siteData.fdps.map((fdp, idx) => (
            <AnimatedContent key={fdp.id} distance={24} duration={0.6} delay={idx * 0.08}>
              <FdpCard
                fdp={fdp}
                onInspect={(item, slideIdx) => setActive({ fdp: item, idx: slideIdx })}
              />
            </AnimatedContent>
          ))}
        </div>
      </section>

      <Dialog open={Boolean(active)} onOpenChange={() => setActive(null)}>
        <DialogContent className="max-w-4xl max-h-[88vh] overflow-y-auto">
          {active && (
            <>
              <DialogHeader>
                <div className="text-xs font-mono text-red-500">
                  {formatFdpDate(active.fdp.date)} — {formatFdpDate(active.fdp.endDate)}
                </div>
                <DialogTitle className="text-2xl">{active.fdp.title}</DialogTitle>
                <DialogDescription className="text-sm text-foreground/90 leading-relaxed pt-2">
                  {active.fdp.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3 pt-2">
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-zinc-900 border border-border">
                  <MediaRenderer
                    src={active.fdp.images[active.idx]?.url}
                    alt={active.fdp.images[active.idx]?.caption}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-medium">
                  <span>{active.fdp.images[active.idx]?.caption}</span>
                  <span className="font-mono text-muted-foreground">
                    Slide {active.idx + 1} / {active.fdp.images.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {active.fdp.images.map((_, i) => (
                    <Button
                      key={i}
                      size="sm"
                      variant={i === active.idx ? "default" : "outline"}
                      onClick={() => setActive({ ...active, idx: i })}
                      className={`h-7 px-2.5 text-xs ${
                        i === active.idx ? "bg-red-600 text-white" : ""
                      }`}
                    >
                      {i + 1}
                    </Button>
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  )
}
