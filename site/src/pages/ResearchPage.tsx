import { useMemo, useState } from "react"
import { BookOpen, FileBadge2, Search, ZoomIn } from "lucide-react"
import AnimatedContent from "@/components/AnimatedContent"
import CountUp from "@/components/CountUp"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { FaqSection } from "@/components/FaqSection"
import { MediaRenderer } from "@/components/MediaRenderer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
import { CORE_MEDIA, QPS_APS_STATS, siteData } from "@/data/diceData"

export function ResearchPage() {
  const [query, setQuery] = useState("")
  const [chartOpen, setChartOpen] = useState(false)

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
        indexLabel="03 / ACADEMIC OUTPUT"
        title="Research & Patents"
        subtitle="Peer-reviewed SCI, SCIE, and Scopus publications alongside 20 published patents filed by DICE faculty and student researchers."
        meta={`${siteData.research.publications.length} Papers • ${siteData.research.patentsTable.length} Patents`}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* Clean Native QPS & APS Metric Bars + Reference Chart Trigger */}
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-red-600">
                  Annual Output Metrics
                </span>
                <h2 className="text-2xl font-bold mt-1">QPS & APS Growth (2023–2026)</h2>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setChartOpen(true)}
                className="rounded-full gap-1.5"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                <span>Original Chart</span>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Qualitative Publication Score (QPS)
                </div>
                {QPS_APS_STATS.qps.map((item) => (
                  <div key={item.year} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span>{item.year}</span>
                      <span className="font-bold text-red-600">
                        <CountUp to={item.value} decimals={2} duration={1.2} />
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-red-600"
                        style={{ width: `${Math.min(100, (item.value / 100) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Absolute Publication Score (APS)
                </div>
                {QPS_APS_STATS.aps.map((item) => (
                  <div key={item.year} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span>{item.year}</span>
                      <span className="font-bold">
                        <CountUp to={item.value} decimals={2} duration={1.2} />
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-foreground/75"
                        style={{ width: `${Math.min(100, (item.value / 35) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <button
              type="button"
              onClick={() => setChartOpen(true)}
              className="w-full max-w-[260px] rounded-2xl border border-border overflow-hidden bg-white p-2 hover:border-red-500/50 transition-colors cursor-pointer"
            >
              <MediaRenderer
                src={CORE_MEDIA.researchChart}
                alt="Publications chart"
                className="w-full h-auto object-contain"
              />
            </button>
          </div>
        </div>

        {/* Publications & Patents Tabs */}
        <Tabs defaultValue="publications" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, faculty, inventor, patent no..."
                className="pl-9 h-10 rounded-xl"
              />
            </div>
          </div>

          <TabsContent value="publications">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPublications.map((pub, idx) => (
                <AnimatedContent key={`${pub.title}-${idx}`} distance={14} duration={0.4} delay={(idx % 3) * 0.04}>
                  <div className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between gap-4 h-full">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="font-mono text-[11px] border-red-500/35 text-red-600">
                          {pub.database}
                        </Badge>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {pub.status}
                        </span>
                      </div>
                      <h3 className="text-base font-bold leading-snug">{pub.title}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground pt-3 border-t border-border">
                      <span className="font-semibold text-foreground">Authors:</span> {pub.faculty}
                    </p>
                  </div>
                </AnimatedContent>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="patents">
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/60">
                      <TableHead className="w-16">Sr.</TableHead>
                      <TableHead className="min-w-[260px]">Title</TableHead>
                      <TableHead className="min-w-[220px]">Inventor(s)</TableHead>
                      <TableHead>Dept.</TableHead>
                      <TableHead className="min-w-[220px]">Applicant</TableHead>
                      <TableHead>Filing Date</TableHead>
                      <TableHead>Application No.</TableHead>
                      <TableHead>Pub. Date</TableHead>
                      <TableHead>Journal No.</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPatents.map((pat) => (
                      <TableRow key={pat.srNo} className="hover:bg-muted/40">
                        <TableCell className="font-mono font-semibold text-red-600">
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

      <Dialog open={chartOpen} onOpenChange={setChartOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>DICE Publications Chart (QPS & APS)</DialogTitle>
          </DialogHeader>
          <div className="bg-white rounded-xl p-2">
            <MediaRenderer
              src={CORE_MEDIA.researchChart}
              alt="Publications QPS and APS chart"
              className="w-full h-auto"
            />
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  )
}
