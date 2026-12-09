import { useEffect, useState } from "react"
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react"
import AnimatedContent from "@/components/AnimatedContent"
import SpotlightCard from "@/components/SpotlightCard"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { MediaRenderer } from "@/components/MediaRenderer"
import { Badge } from "@/components/ui/badge"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import { siteData, type HackathonItem } from "@/data/diceData"

function HackathonSection({
  hack,
  reverse,
}: {
  hack: HackathonItem
  reverse: boolean
}) {
  const theme = useResolvedTheme()
  const slides = [
    ...hack.images.map((src) => ({ type: "image" as const, src })),
    ...(hack.videos || []).map((src) => ({ type: "video" as const, src })),
  ]
  const [slideIdx, setSlideIdx] = useState(0)

  useEffect(() => {
    if (slides.length <= 1) return
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [slides.length])

  const current = slides[slideIdx]

  return (
    <SpotlightCard
      theme={theme}
      spotlightColor="rgba(220, 38, 38, 0.16)"
      className="p-6 sm:p-8 rounded-3xl border border-border/80"
    >
      <div
        className={`flex flex-col lg:flex-row ${
          reverse ? "lg:flex-row-reverse" : ""
        } items-center gap-8 lg:gap-12`}
      >
        <div className="w-full lg:w-1/2 space-y-3">
          <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-zinc-900 border border-border/60">
            <MediaRenderer
              src={current?.src}
              alt={`${hack.name} slide ${slideIdx + 1}`}
              videoControls
              videoAutoPlay
              videoMuted
              videoLoop
              className="w-full h-full object-cover"
            />

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-black/60 text-white inline-flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer"
                  aria-label="Previous media"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % slides.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-black/60 text-white inline-flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer"
                  aria-label="Next media"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <span className="absolute top-3 right-3 rounded-full bg-black/65 px-2.5 py-0.5 text-xs font-mono text-white">
                  {slideIdx + 1}/{slides.length}
                </span>
              </>
            )}
          </div>

          {slides.length > 1 && (
            <div className="flex flex-wrap justify-center gap-1.5 pt-1">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === slideIdx ? "w-7 bg-red-600" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                  }`}
                  aria-label={`Select slide ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="w-full lg:w-1/2 space-y-4">
          <Badge variant="outline" className="font-mono text-xs border-red-500/35 text-red-500 gap-1.5">
            <Calendar className="h-3 w-3" />
            Year: {hack.year}
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
            {hack.name}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
            {hack.description}
          </p>
        </div>
      </div>
    </SpotlightCard>
  )
}

export function HackathonsPage() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Mentorship & Innovation Sprints"
        title="Hackathons"
        subtitle="We mentor, support, and guide students through internal and national hackathons — from Smart India Hackathon to SAP Hackfest and PPCB challenges."
        badgeText={`${siteData.hackathons.length} Flagship Hackathons`}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
        {siteData.hackathons.map((hack, idx) => (
          <AnimatedContent key={`${hack.name}-${hack.year}-${idx}`} distance={28} duration={0.6}>
            <HackathonSection hack={hack} reverse={idx % 2 !== 0} />
          </AnimatedContent>
        ))}
      </section>
    </Layout>
  )
}
