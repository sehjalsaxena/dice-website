import { useMemo, useState } from "react"
import { BookOpen, FileBadge2, Search, ZoomIn } from "lucide-react"
import AnimatedContent from "@/components/AnimatedContent"
import CountUp from "@/components/CountUp"
import SpotlightCard from "@/components/SpotlightCard"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { FaqSection } from "@/components/FaqSection"
import { MediaRenderer } from "@/components/MediaRenderer"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import { CORE_MEDIA, QPS_APS_STATS, siteData } from "@/data/diceData"

export function ResearchPage() {
  const theme = useResolvedTheme()
  const [query, setQuery] = useState("")
  const [chartZoomOpen, setChartZoomOpen] = useState(false)

  const filteredPublications = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return siteData.research.publications
    return siteData.research.publications.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.faculty.toLowerCase().includes(q) ||
        p.database.toLowerCase().includes(q)
    )
  }, [query])

  const filteredPatents = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return siteData.research.patentsTable
    return siteData.research.patentsTable.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.inventor.toLowerCase().includes(q) ||
        p.applicationNo.toLowerCase().includes(q) ||
        p.journalNo.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <Layout>
      <PageHeader
        eyebrow="Academic Output & IP"
        title="Research & Patents"
        subtitle="Peer-reviewed SCI/SCIE/Scopus publications, annual QPS/APS performance, and 20 published DICE patents."
        badgeText={`${siteData.research.publications.length} Publications • ${siteData.research.patentsTable.length} Patents`}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        {/* Highlight Telemetry */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {QPS_APS_STATS.qps.map((q) => (
            <div
              key={q.year}
              className="rounded-2xl border border-border bg-card/80 p-4 text-center"
            >
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                QPS Score • {q.year}
              </span>
              <div className="mt-1 text-2xl sm:text-3xl font-bold font-mono text-red-500">
                <CountUp to={q.value} decimals={2} duration={1.4} />
              </div>
            </div>
          ))}
        </div>

        <Tabs defaultValue="publications" className="space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <TabsList className="h-11 p-1 rounded-full">
              <TabsTrigger value="publications" className="rounded-full px-6 gap-2">
                <BookOpen className="h-4 w-4" />
                <span>Publications ({filteredPublications.length})</span>
              </TabsTrigger>
              <TabsTrigger value="patents" className="rounded-full px-6 gap-2">
                <FileBadge2 className="h-4 w-4" />
                <span>Patents ({filteredPatents.length})</span>
              </TabsTrigger>
            </TabsList>

            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by title, author, database, patent no..."
                className="pl-10 h-10 rounded-xl"
              />
            </div>
          </div>

          <TabsContent value="publications" className="space-y-10">
            {/* QPS / APS Chart */}
            <AnimatedContent distance={25} duration={0.6}>
              <div className="rounded-3xl border border-border bg-card/70 p-6 flex flex-col lg:flex-row items-center gap-8">
                <div
                  onClick={() => setChartZoomOpen(true)}
                  className="relative max-w-md w-full rounded-2xl overflow-hidden border border-border bg-white cursor-pointer group"
                >
                  <MediaRenderer
                    src={CORE_MEDIA.researchChart}
                    alt="Publications QPS and APS chart"
                    className="w-full h-auto object-contain"
                  />
                  <div className="absolute bottom-3 right-3 rounded-full bg-black/70 text-white px-3 py-1 text-xs inline-flex items-center gap-1.5 opacity-90 group-hover:bg-red-600 transition-colors">
                    <ZoomIn className="h-3.5 w-3.5" />
                    <span>Zoom Chart</span>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <Badge variant="outline" className="border-red-500/40 text-red-500">
                    Publication Metrics (QPS & APS)
                  </Badge>
                  <h2 className="text-2xl sm:text-3xl font-bold">
                    Annual Research Performance
                  </h2>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    Qualitative Publication Score (QPS) and Absolute Publication Score (APS) across Chitkara University Institute of Engineering and Technology — Department of Interdisciplinary Courses in Engineering (DICE).
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    {QPS_APS_STATS.aps.map((a) => (
                      <div key={a.year} className="rounded-xl border border-border/70 bg-background/60 p-3">
                        <div className="text-[11px] font-mono text-muted-foreground">APS {a.year}</div>
                        <div className="text-lg font-bold font-mono">{a.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedContent>

            {/* Publication Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPublications.map((pub, idx) => (
                <AnimatedContent key={`${pub.title}-${idx}`} distance={20} duration={0.5} delay={(idx % 3) * 0.05}>
                  <SpotlightCard
                    theme={theme}
                    spotlightColor="rgba(220, 38, 38, 0.16)"
                    className="p-6 rounded-2xl border border-border/80 flex flex-col justify-between gap-4 h-full"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <Badge className="bg-red-600/15 text-red-500 border border-red-500/30 hover:bg-red-600/20">
                          {pub.database}
                        </Badge>
                        <Badge variant="outline" className="text-xs font-mono">
                          {pub.status}
                        </Badge>
                      </div>
                      <h3 className="text-base font-bold leading-snug">{pub.title}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground pt-2 border-t border-border/60">
                      <span className="font-semibold text-foreground">Faculty:</span> {pub.faculty}
                    </p>
                  </SpotlightCard>
                </AnimatedContent>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="patents" className="space-y-6">
            <div className="rounded-3xl border border-border bg-card/75 overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="text-xl font-bold">Published Patents — DICE Department</h2>
                <span className="text-xs font-mono text-muted-foreground">
                  Showing {filteredPatents.length} of {siteData.research.patentsTable.length} filings
                </span>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="w-16">Sr No.</TableHead>
                      <TableHead className="min-w-[260px]">Title</TableHead>
                      <TableHead className="min-w-[220px]">Inventor(s)</TableHead>
                      <TableHead>Dept.</TableHead>
                      <TableHead className="min-w-[220px]">Applicant</TableHead>
                      <TableHead className="whitespace-nowrap">Filing Date</TableHead>
                      <TableHead className="whitespace-nowrap">Application No.</TableHead>
                      <TableHead className="whitespace-nowrap">Publication Date</TableHead>
                      <TableHead className="whitespace-nowrap">Journal No.</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPatents.map((pat) => (
                      <TableRow key={pat.srNo} className="hover:bg-red-500/5">
                        <TableCell className="font-mono font-semibold text-red-500">
                          {pat.srNo}
                        </TableCell>
                        <TableCell className="font-medium text-xs sm:text-sm">
                          {pat.title}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {pat.inventor}
                        </TableCell>
                        <TableCell className="font-mono text-xs">{pat.department}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {pat.applicant}
                        </TableCell>
                        <TableCell className="font-mono text-xs whitespace-nowrap">
                          {pat.filingDate}
                        </TableCell>
                        <TableCell className="font-mono text-xs whitespace-nowrap">
                          {pat.applicationNo}
                        </TableCell>
                        <TableCell className="font-mono text-xs whitespace-nowrap">
                          {pat.publicationDate}
                        </TableCell>
                        <TableCell className="font-mono text-xs whitespace-nowrap">
                          {pat.journalNo}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </section>

      <FaqSection />

      <Dialog open={chartZoomOpen} onOpenChange={setChartZoomOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>DICE Publications Performance Chart (QPS & APS)</DialogTitle>
          </DialogHeader>
          <div className="bg-white rounded-xl p-2">
            <MediaRenderer
              src={CORE_MEDIA.researchChart}
              alt="Publications chart enlarged"
              className="w-full h-auto"
            />
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  )
}
