import { useEffect, useMemo, useState } from "react"
import { Award, Calendar, MapPin, Search, Trophy } from "lucide-react"
import AnimatedContent from "@/components/AnimatedContent"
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
import { siteData, type CompetitionItem } from "@/data/diceData"

function CompetitionCard({
  comp,
  onSelect,
}: {
  comp: CompetitionItem
  onSelect: (c: CompetitionItem) => void
}) {
  const theme = useResolvedTheme()
  const [imgIdx, setImgIdx] = useState(0)

  useEffect(() => {
    if (comp.images.length <= 1) return
    const timer = setInterval(() => {
      setImgIdx((prev) => (prev + 1) % comp.images.length)
    }, 3200)
    return () => clearInterval(timer)
  }, [comp.images.length])

  const longPosition = comp.participation.length > 42

  return (
    <SpotlightCard
      theme={theme}
      spotlightColor="rgba(220, 38, 38, 0.16)"
      className="p-5 rounded-3xl border border-border/80 flex flex-col justify-between gap-4 h-full cursor-pointer"
      onClick={() => onSelect(comp)}
    >
      <div className="space-y-3.5">
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-muted border border-border/60">
          <MediaRenderer
            src={comp.images[imgIdx]}
            alt={`${comp.name} image ${imgIdx + 1}`}
            label={comp.name}
            className="w-full h-full object-cover"
          />
          {comp.images.length > 1 && (
            <span className="absolute top-2.5 right-2.5 rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-mono text-white">
              {imgIdx + 1}/{comp.images.length}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="font-mono text-[11px] border-red-500/35 text-red-500 gap-1">
            <Calendar className="h-3 w-3" />
            {comp.date}
          </Badge>
          {!longPosition && (
            <Badge className="bg-amber-500/15 text-amber-500 border border-amber-500/30 gap-1">
              <Trophy className="h-3 w-3" />
              {comp.participation}
            </Badge>
          )}
        </div>

        <h3 className="text-lg font-bold tracking-tight leading-snug">
          {comp.name}
        </h3>

        <div className="space-y-1 text-xs text-muted-foreground">
          <p className="flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5 text-red-500 shrink-0" />
            <span>{comp.organizedBy}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-red-500 shrink-0" />
            <span>{comp.venue}</span>
          </p>
        </div>

        {(comp.description || longPosition) && (
          <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
            {comp.description || comp.participation}
          </p>
        )}
      </div>

      <span className="text-xs font-semibold text-red-500 hover:underline">
        View competition details →
      </span>
    </SpotlightCard>
  )
}

export function CompetitionsPage() {
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState<CompetitionItem | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return siteData.competitions
    return siteData.competitions.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.organizedBy.toLowerCase().includes(q) ||
        c.venue.toLowerCase().includes(q) ||
        c.participation.toLowerCase().includes(q) ||
        (c.description || "").toLowerCase().includes(q)
    )
  }, [query])

  return (
    <Layout>
      <PageHeader
        eyebrow="National Techfests & Podium Finishes"
        title="Competitions"
        subtitle="DICE teams representing Chitkara University across IIT Mandi, IIT Roorkee, IIT Jodhpur, IIT Ropar, LNMIIT Jaipur, and national engineering challenges."
        badgeText={`${siteData.competitions.length} Competitions`}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search competitions, IITs, venues, prizes..."
            className="pl-10 h-11 rounded-xl"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((comp, idx) => (
            <AnimatedContent key={comp.sno} distance={24} duration={0.5} delay={(idx % 3) * 0.05}>
              <CompetitionCard comp={comp} onSelect={setSelected} />
            </AnimatedContent>
          ))}
        </div>
      </section>

      <FaqSection />

      <Dialog open={Boolean(selected)} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-3xl max-h-[88vh] overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap gap-2 text-xs font-mono text-red-500">
                  <span>{selected.date}</span>
                  <span>•</span>
                  <span>{selected.venue}</span>
                </div>
                <DialogTitle className="text-2xl">{selected.name}</DialogTitle>
                <DialogDescription className="text-sm space-y-2 pt-2 text-foreground/90">
                  <p>
                    <strong>Organized By:</strong> {selected.organizedBy}
                  </p>
                  <p className="whitespace-pre-line">
                    <strong>Participation / Position:</strong> {selected.participation}
                  </p>
                  {selected.description && (
                    <p className="whitespace-pre-line pt-1 text-muted-foreground">
                      {selected.description}
                    </p>
                  )}
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {selected.images.map((img, i) => (
                  <div key={i} className="aspect-[16/10] rounded-xl overflow-hidden bg-muted border border-border">
                    <MediaRenderer
                      src={img}
                      alt={`${selected.name} photo ${i + 1}`}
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
