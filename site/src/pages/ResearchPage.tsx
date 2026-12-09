import { useMemo, useState } from "react"
import { BookOpen, FileBadge2, Search, ZoomIn } from "lucide-react"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { PanelSwitch } from "@/components/PanelTransition"
import { FaqSection } from "@/components/FaqSection"
import { MediaRenderer } from "@/components/MediaRenderer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { CORE_MEDIA, QPS_APS_STATS, siteData } from "@/data/diceData"

export function ResearchPage() {
  const [activeTab, setActiveTab] = useState("publications")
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
        indexLabel="03 · Academic Output"
        title="Research & Patents"
        subtitle="Peer-reviewed SCI, SCIE, and Scopus publications alongside 20 published patents filed by DICE faculty and student researchers."
        meta={`${siteData.research.publications.length} Papers · ${siteData.research.patentsTable.length} Patents`}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* QPS & APS Instrumentation Panel */}
        <div className="lab-reticle rounded-sm border border-border bg-card overflow-hidden">
          <div className="w-full bg-[#111113] text-[#FACC15] border-b border-white/10 px-6 sm:px-8 py-2 flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
              Annual Index · QPS & APS Telemetry
            </span>
            <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-300 uppercase">
              2023-2026
            </span>
          </div>
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-ink">
                    Annual Output Metrics
                  </span>
                  <h2 className="text-2xl font-bold mt-1">QPS & APS Growth (2023-2026)</h2>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setChartOpen(true)}
                  className="min-h-[40px] rounded-sm gap-2 font-mono text-xs"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect Original Chart</span>
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3 rounded-sm border border-border bg-background p-4">
                  <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Qualitative Publication Score (QPS)
                  </div>
                  {QPS_APS_STATS.qps.map((item) => (
                    <div key={item.year} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span>{item.year}</span>
                        <span className="font-bold text-brand-ink tabular-nums">{item.value}</span>
                      </div>
                      <div className="h-3 rounded-sm bg-muted overflow-hidden border border-border/50">
                        <div
                          className="h-full lab-seg-fill text-primary"
                          style={{ width: `${Math.min(100, (item.value / 100) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 rounded-sm border border-border bg-background p-4">
                  <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Absolute Publication Score (APS)
                  </div>
                  {QPS_APS_STATS.aps.map((item) => (
                    <div key={item.year} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span>{item.year}</span>
                        <span className="font-bold tabular-nums">{item.value}</span>
                      </div>
                      <div className="h-3 rounded-sm bg-muted overflow-hidden border border-border/50">
                        <div
                          className="h-full lab-seg-fill text-[#111113] dark:text-[#FACC15]"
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
                className="w-full max-w-[280px] rounded-sm border border-border overflow-hidden bg-white p-2 hover:border-foreground/50 transition-colors"
                aria-label="Open full-size DICE publications chart"
              >
                <MediaRenderer
                  src={CORE_MEDIA.researchChart}
                  alt="DICE QPS and APS Publications chart"
                  width={360}
                  height={240}
                  className="w-full h-auto object-contain"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Publications & Patents Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <TabsList className="w-full sm:w-fit flex-wrap gap-1">
              <TabsTrigger value="publications" className="min-h-[40px] px-5 gap-2 font-mono text-xs sm:text-sm">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Publications ({filteredPublications.length})</span>
              </TabsTrigger>
              <TabsTrigger value="patents" className="min-h-[40px] px-5 gap-2 font-mono text-xs sm:text-sm">
                <FileBadge2 className="h-4 w-4" aria-hidden="true" />
                <span>Patents ({filteredPatents.length})</span>
              </TabsTrigger>
            </TabsList>

            <div className="relative w-full sm:w-80">
              <label htmlFor="research-search" className="sr-only">
                Search publications and patents
              </label>
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="research-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, faculty, inventor, patent no..."
                className="pl-9 min-h-[42px] rounded-sm"
              />
            </div>
          </div>

          <TabsContent value="publications">
            <PanelSwitch switchKey={activeTab}>
              {filteredPublications.length === 0 ? (
                <div className="rounded-sm border border-border bg-card p-8 text-center space-y-3">
                  <p className="text-sm text-muted-foreground">
                    No publications match "{query.trim()}".
                  </p>
                  <Button variant="outline" onClick={() => setQuery("")} className="min-h-[44px] rounded-sm">
                    Clear search
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredPublications.map((pub, idx) => (
                    <div
                      key={`${pub.title}-${idx}`}
                      className="rounded-sm border border-border bg-card p-6 sm:p-7 flex flex-col justify-between gap-5 h-full"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-brand-ink uppercase">
                              Paper {String(idx + 1).padStart(2, "0")}
                            </span>
                            <Badge variant="outline" className="font-mono text-xs px-2.5 py-0.5">
                              {pub.database}
                            </Badge>
                          </div>
                          <span className="font-mono text-xs sm:text-sm text-muted-foreground">
                            {pub.status}
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold leading-snug text-foreground">
                          {pub.title}
                        </h3>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed pt-3.5 border-t border-border">
                        <span className="font-semibold text-foreground">Authors:</span>{" "}
                        {pub.faculty}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </PanelSwitch>
          </TabsContent>

          <TabsContent value="patents">
            <PanelSwitch switchKey={activeTab}>
              {filteredPatents.length === 0 ? (
                <div className="rounded-sm border border-border bg-card p-8 text-center space-y-3">
                  <p className="text-sm text-muted-foreground">
                    No patents match "{query.trim()}".
                  </p>
                  <Button variant="outline" onClick={() => setQuery("")} className="min-h-[44px] rounded-sm">
                    Clear search
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredPatents.map((pat) => (
                    <div
                      key={pat.srNo}
                      className="rounded-sm border border-border bg-card p-6 sm:p-7 flex flex-col justify-between gap-5 h-full"
                    >
                      <div className="space-y-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-block bg-[#FACC15] text-[#111113] px-2.5 py-0.5 font-mono text-xs font-semibold">
                              Patent {String(pat.srNo).padStart(2, "0")}
                            </span>
                            <Badge variant="outline" className="font-mono text-xs px-2.5 py-0.5">
                              {pat.department}
                            </Badge>
                          </div>
                          <span className="font-mono text-xs text-muted-foreground">
                            Journal {pat.journalNo}
                          </span>
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold leading-snug text-foreground">
                          {pat.title}
                        </h3>

                        <p className="text-sm text-muted-foreground leading-relaxed">
                          <span className="font-semibold text-foreground">Inventors:</span>{" "}
                          {pat.inventor}
                        </p>
                      </div>

                      <dl className="pt-3.5 border-t border-border grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 text-xs sm:text-sm">
                        <div className="col-span-2 sm:col-span-3">
                          <dt className="font-mono text-[11px] uppercase text-muted-foreground">
                            Applicant
                          </dt>
                          <dd className="font-medium text-foreground mt-0.5">
                            {pat.applicant}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[11px] uppercase text-muted-foreground">
                            Application No.
                          </dt>
                          <dd className="font-mono font-semibold text-foreground mt-0.5">
                            {pat.applicationNo}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[11px] uppercase text-muted-foreground">
                            Filing Date
                          </dt>
                          <dd className="font-mono text-foreground mt-0.5">
                            {pat.filingDate}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[11px] uppercase text-muted-foreground">
                            Publication Date
                          </dt>
                          <dd className="font-mono text-foreground mt-0.5">
                            {pat.publicationDate}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
              )}
            </PanelSwitch>
          </TabsContent>
        </Tabs>
      </section>

      <FaqSection />

      <Dialog open={chartOpen} onOpenChange={setChartOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>DICE Publications Chart (QPS & APS)</DialogTitle>
          </DialogHeader>
          <div className="bg-white rounded-sm p-2 border border-border">
            <MediaRenderer
              src={CORE_MEDIA.researchChart}
              alt="Publications QPS and APS chart"
              width={720}
              height={480}
              className="w-full h-auto"
            />
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  )
}
