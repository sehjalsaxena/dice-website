import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { BookOpen, FileBadge2, Search, ZoomIn } from "lucide-react"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { FaqSection } from "@/components/FaqSection"
import { MediaRenderer } from "@/components/MediaRenderer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { CORE_MEDIA, QPS_APS_STATS, siteData } from "@/data/diceData"

export type ResearchSection = "publications" | "patents"

function formatPersonNames(raw: string): string {
  return raw.toLowerCase().replace(/\b([a-z])/g, (_, ch: string) => ch.toUpperCase())
}

const RESEARCH_SECTION_HEADERS: Record<
  ResearchSection,
  { indexLabel: string; title: string; subtitle: string; meta: string }
> = {
  publications: {
    indexLabel: "03 · Publications",
    title: "Peer-Reviewed Publications",
    subtitle:
      "SCI, SCIE, and Scopus indexed research papers authored by DICE faculty and student researchers.",
    meta: `${siteData.research.publications.length} Indexed Papers`,
  },
  patents: {
    indexLabel: "03 · Patents",
    title: "Published Patents",
    subtitle:
      "Twenty published patent filings spanning IoT instrumentation, clean energy, biomedical sensing, and embedded systems.",
    meta: `${siteData.research.patentsTable.length} Published Patents`,
  },
}

export function ResearchPage({ section = "publications" }: { section?: ResearchSection }) {
  const [query, setQuery] = useState("")
  const [chartOpen, setChartOpen] = useState(false)
  const header = RESEARCH_SECTION_HEADERS[section]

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

  const researchNav = [
    {
      key: "publications" as const,
      to: "/research/publications",
      label: `Publications (${filteredPublications.length})`,
      icon: BookOpen,
    },
    {
      key: "patents" as const,
      to: "/research/patents",
      label: `Patents (${filteredPatents.length})`,
      icon: FileBadge2,
    },
  ]

  return (
    <Layout>
      <PageHeader
        indexLabel={header.indexLabel}
        title={header.title}
        subtitle={header.subtitle}
        meta={header.meta}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 sm:space-y-12">
        {/* QPS & APS Instrumentation Panel */}
        <div className="lab-reticle rounded-sm border border-border bg-card overflow-hidden">
          <div className="w-full bg-[#111113] text-[#FACC15] border-b border-white/10 px-4 sm:px-8 py-2 flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
              Annual Index · QPS & APS Telemetry
            </span>
            <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-300 uppercase">
              2023-2026
            </span>
          </div>
          <div className="p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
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

        {/* Route-backed Publications & Patents Nav */}
        <div id="research-directory" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <nav
              aria-label="Research sections"
              className="inline-flex w-full sm:w-fit flex-wrap gap-1 rounded-lg bg-muted p-[3px] text-muted-foreground"
            >
              {researchNav.map((item) => {
                const Icon = item.icon
                const active = item.key === section
                return (
                  <Link
                    key={item.key}
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    className={`min-h-[40px] px-5 rounded-md inline-flex items-center justify-center gap-2 font-mono text-xs sm:text-sm font-medium transition-all ${
                      active
                        ? "bg-background text-foreground shadow-sm"
                        : "text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </nav>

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

          {section === "publications" && (
            <>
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
            </>
          )}

          {section === "patents" && (
            <>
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
                          {formatPersonNames(pat.inventor)}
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
            </>
          )}
        </div>
      </section>

      <FaqSection />

      <Dialog open={chartOpen} onOpenChange={setChartOpen}>
        <DialogContent className="w-[95vw] sm:max-w-4xl">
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
