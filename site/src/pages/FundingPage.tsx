import { useEffect, useState } from "react"
import { ExternalLink, IndianRupee, Video } from "lucide-react"
import AnimatedContent from "@/components/AnimatedContent"
import CountUp from "@/components/CountUp"
import SpotlightCard from "@/components/SpotlightCard"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { MediaRenderer } from "@/components/MediaRenderer"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import { siteData, type FundedProject } from "@/data/diceData"

function ThumbnailSlideshow({ urls, alt }: { urls: string[]; alt: string }) {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    if (urls.length <= 1) return
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % urls.length)
    }, 2200)
    return () => clearInterval(timer)
  }, [urls.length])

  return (
    <div className="w-28 h-18 rounded-lg overflow-hidden bg-muted border border-border/60">
      <MediaRenderer src={urls[idx]} alt={alt} className="w-full h-full object-cover" />
    </div>
  )
}

export function FundingPage() {
  const theme = useResolvedTheme()
  const [selected, setSelected] = useState<FundedProject | null>(null)

  const totalFunding = siteData.fundedProjects.reduce((sum, p) => {
    const val = Number(p.funding.replace(/[^0-9]/g, ""))
    return sum + (Number.isFinite(val) ? val : 0)
  }, 0)

  const completedCount = siteData.fundedProjects.filter(
    (p) => p.status === "Completed"
  ).length
  const ongoingCount = siteData.fundedProjects.filter(
    (p) => p.status === "Ongoing"
  ).length

  return (
    <Layout>
      <PageHeader
        eyebrow="Sponsored Grants & Seed Support"
        title="Funded Projects"
        subtitle="Interdisciplinary prototypes backed by NewGen IEDC and Awadh IIT Ropar-TIF. Click any project row to inspect its media and grant details."
        badgeText={`${siteData.fundedProjects.length} Grants`}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        {/* Funding Summary Telemetry */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <SpotlightCard
            theme={theme}
            spotlightColor="rgba(220, 38, 38, 0.2)"
            className="p-6 rounded-2xl border border-border/80"
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
              <IndianRupee className="h-3.5 w-3.5 text-red-500" />
              <span>Total Grant Value</span>
            </div>
            <div className="mt-2 text-3xl font-bold font-mono text-red-500">
              ₹<CountUp to={totalFunding} separator="," duration={1.5} />
            </div>
          </SpotlightCard>

          <SpotlightCard
            theme={theme}
            spotlightColor="rgba(34, 197, 94, 0.18)"
            className="p-6 rounded-2xl border border-border/80"
          >
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Completed Projects
            </span>
            <div className="mt-2 text-3xl font-bold font-mono text-emerald-500">
              <CountUp to={completedCount} duration={1.2} />
            </div>
          </SpotlightCard>

          <SpotlightCard
            theme={theme}
            spotlightColor="rgba(245, 158, 11, 0.18)"
            className="p-6 rounded-2xl border border-border/80"
          >
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Ongoing Projects
            </span>
            <div className="mt-2 text-3xl font-bold font-mono text-amber-500">
              <CountUp to={ongoingCount} duration={1.2} />
            </div>
          </SpotlightCard>
        </div>

        {/* Funded Projects Table */}
        <AnimatedContent distance={24} duration={0.6}>
          <div className="rounded-3xl border border-border bg-card/75 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-red-600 hover:bg-red-600 text-white">
                    <TableHead className="text-white font-semibold">S.No.</TableHead>
                    <TableHead className="text-white font-semibold">Project Name</TableHead>
                    <TableHead className="text-white font-semibold">Funding</TableHead>
                    <TableHead className="text-white font-semibold">Funding Agency</TableHead>
                    <TableHead className="text-white font-semibold">Mentor/PI</TableHead>
                    <TableHead className="text-white font-semibold">Status</TableHead>
                    <TableHead className="text-white font-semibold">Media</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {siteData.fundedProjects.map((proj, idx) => (
                    <TableRow
                      key={proj.id}
                      onClick={() => setSelected(proj)}
                      className="cursor-pointer hover:bg-red-500/8 transition-colors"
                    >
                      <TableCell className="font-mono font-semibold">{idx + 1}</TableCell>
                      <TableCell className="font-semibold text-base">{proj.name}</TableCell>
                      <TableCell className="font-mono font-semibold text-red-500">
                        {proj.funding}
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{proj.sponsor}</div>
                          {proj.sponsorLink && (
                            <a
                              href={proj.sponsorLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 text-xs text-red-500 hover:underline"
                            >
                              Visit Site <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{proj.mentor}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            proj.status === "Ongoing"
                              ? "bg-amber-500/15 text-amber-500 border border-amber-500/30"
                              : "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                          }
                        >
                          {proj.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {proj.mediaType === "video" ? (
                          <div className="w-28 h-18 rounded-lg bg-muted border border-border/60 flex flex-col items-center justify-center gap-1 text-red-500">
                            <Video className="h-5 w-5" />
                            <span className="text-[10px] font-mono">Play Video</span>
                          </div>
                        ) : (
                          <ThumbnailSlideshow urls={proj.mediaUrls} alt={proj.name} />
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </AnimatedContent>
      </section>

      {/* Detail Modal */}
      <Dialog open={Boolean(selected)} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-3xl max-h-[88vh] overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    className={
                      selected.status === "Ongoing"
                        ? "bg-amber-500/15 text-amber-500 border border-amber-500/30"
                        : "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                    }
                  >
                    {selected.status}
                  </Badge>
                  <span className="font-mono text-sm font-bold text-red-500">
                    {selected.funding}
                  </span>
                </div>
                <DialogTitle className="text-2xl">{selected.name}</DialogTitle>
                <DialogDescription className="space-y-1 pt-1 text-sm text-foreground/85">
                  <div>
                    <strong>Funding Agency:</strong> {selected.sponsor}{" "}
                    {selected.sponsorLink && (
                      <a
                        href={selected.sponsorLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-red-500 underline ml-2"
                      >
                        Visit Site <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <div>
                    <strong>Mentor / PI:</strong> {selected.mentor}
                  </div>
                </DialogDescription>
              </DialogHeader>

              <div className="pt-3">
                {selected.mediaType === "video" ? (
                  <div className="aspect-video rounded-xl overflow-hidden bg-black">
                    <MediaRenderer
                      src={selected.mediaUrls[0]}
                      videoControls
                      videoAutoPlay
                      videoMuted={false}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selected.mediaUrls.map((u, i) => (
                      <div key={i} className="aspect-[16/10] rounded-xl overflow-hidden bg-muted border border-border">
                        <MediaRenderer
                          src={u}
                          alt={`${selected.name} ${i + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  )
}
