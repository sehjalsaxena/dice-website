import { useMemo, useState } from "react"
import { Calendar, Search } from "lucide-react"
import AnimatedContent from "@/components/AnimatedContent"
import SpotlightCard from "@/components/SpotlightCard"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { MediaRenderer } from "@/components/MediaRenderer"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import { CORE_MEDIA, resolveMediaUrl, siteData } from "@/data/diceData"

export function IndustrialVisitsPage() {
  const theme = useResolvedTheme()
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return siteData.industrialVisits
    return siteData.industrialVisits.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.date.includes(q)
    )
  }, [query])

  return (
    <Layout>
      <div className="relative">
        <div
          className="fixed inset-0 -z-20 opacity-[0.04] dark:opacity-[0.03] bg-cover bg-center pointer-events-none"
          style={{
            backgroundImage: `url(${resolveMediaUrl(CORE_MEDIA.blogsBackdrop)})`,
          }}
        />

        <PageHeader
          eyebrow="Field Exposure & Milestones"
          title="Industrial Visits"
          subtitle="Educational visits to national expos, research collaborations, student exhibitions, and technical workshops led by DICE."
          badgeText={`${siteData.industrialVisits.length} Entries`}
        />

        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search industrial visits, expos, dates..."
              className="pl-10 h-11 rounded-xl"
            />
          </div>

          <div className="space-y-8">
            {filtered.map((entry, idx) => {
              const reverse = idx % 2 !== 0
              return (
                <AnimatedContent key={`${entry.title}-${entry.date}`} distance={28} duration={0.6}>
                  <SpotlightCard
                    theme={theme}
                    spotlightColor="rgba(220, 38, 38, 0.16)"
                    className="p-6 sm:p-8 rounded-3xl border border-border/80"
                  >
                    <div
                      className={`flex flex-col lg:flex-row ${
                        reverse ? "lg:flex-row-reverse" : ""
                      } items-center gap-8`}
                    >
                      <div className="w-full lg:w-5/12 aspect-[4/3] rounded-2xl overflow-hidden bg-muted shrink-0 border border-border/60">
                        <MediaRenderer
                          src={entry.image_url}
                          alt={entry.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="w-full lg:w-7/12 space-y-3">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="font-mono text-xs border-red-500/35 text-red-500 gap-1.5">
                            <Calendar className="h-3 w-3" />
                            {entry.date}
                          </Badge>
                        </div>
                        <h2 className="text-2xl font-bold tracking-tight leading-snug">
                          {entry.title}
                        </h2>
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                          {entry.content}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </AnimatedContent>
              )
            })}
          </div>
        </section>
      </div>
    </Layout>
  )
}
