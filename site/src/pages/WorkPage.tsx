import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { ChevronDown, ChevronUp, Expand, Play } from "lucide-react"
import { ExternalLinkMark, ForwardMark } from "@/components/DiceIcons"
import { HazardBar } from "@/components/LabStripe"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { PanelSwitch } from "@/components/PanelTransition"
import { MediaRenderer } from "@/components/MediaRenderer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  CONTACT_INFO,
  getPrototypeSlug,
  siteData,
  type FundedProject,
  type ProjectItem,
} from "@/data/diceData"

function PrototypeCard({
  project,
  index,
  onOpen,
}: {
  project: ProjectItem
  index: number
  onOpen: (p: ProjectItem, slideIdx: number) => void
}) {
  const [slideIdx, setSlideIdx] = useState(0)
  const [specsOpen, setSpecsOpen] = useState(false)
  const detailPath = `/work/${getPrototypeSlug(project.title)}`

  return (
    <div className="rounded-sm border border-border bg-card overflow-hidden flex flex-col justify-between h-full">
      <div>
        <div className="relative aspect-[16/10] bg-muted overflow-hidden">
          <MediaRenderer
            src={project.images[slideIdx]}
            alt={project.title}
            videoControls={false}
            videoAutoPlay
            videoMuted
            videoLoop
            width={640}
            height={400}
            className="w-full h-full object-cover"
          />

          <button
            type="button"
            onClick={() => onOpen(project, slideIdx)}
            className="absolute top-2.5 right-2.5 min-h-[40px] min-w-[40px] rounded-sm bg-[#111113]/90 text-white inline-flex items-center justify-center hover:bg-[#FACC15] hover:text-[#111113] transition-colors border border-white/20"
            aria-label={`Inspect media for ${project.title}`}
          >
            <Expand className="h-4 w-4" aria-hidden="true" />
          </button>

          {project.images.length > 1 && (
            <div className="absolute inset-x-0 bottom-0 bg-[#111113]/95 text-white px-2.5 py-1.5 flex items-center justify-between gap-2 border-t border-white/15">
              <span className="font-mono text-[11px] text-[#FACC15]">
                Frame {slideIdx + 1} / {project.images.length}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx((i) => (i - 1 + project.images.length) % project.images.length)
                  }
                  className="min-h-[32px] px-2.5 rounded-sm border border-white/25 font-mono text-[11px] hover:bg-white hover:text-[#111113]"
                  aria-label={`Previous image of ${project.title}`}
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((i) => (i + 1) % project.images.length)}
                  className="min-h-[32px] px-2.5 rounded-sm bg-[#FACC15] text-[#111113] font-mono text-[11px] font-semibold hover:bg-yellow-300"
                  aria-label={`Next image of ${project.title}`}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="p-5 space-y-3">
          <div className="font-mono text-xs font-semibold text-brand-ink">
            Prototype {String(index + 1).padStart(2, "0")}
          </div>
          <h2 className="text-lg font-bold tracking-tight text-foreground">
            <Link to={detailPath} className="hover:text-brand-ink transition-colors">
              {project.title}
            </Link>
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {project.description || "IoT & automation hardware prototype developed in DICE."}
          </p>

          {project.specs && project.specs.length > 0 && (
            <div className="rounded-sm border border-border bg-secondary/50 p-3">
              <button
                type="button"
                onClick={() => setSpecsOpen((v) => !v)}
                aria-expanded={specsOpen}
                className="w-full min-h-[36px] flex items-center justify-between text-xs font-mono font-semibold text-brand-ink uppercase tracking-wider"
              >
                <span>{specsOpen ? "Hide Specifications" : "View Specifications"}</span>
                {specsOpen ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              {specsOpen && (
                <dl className="mt-2.5 pt-2.5 border-t border-border divide-y divide-border/70 text-xs">
                  {project.specs.map((s, i) => (
                    <div key={i} className="py-1.5 flex items-baseline justify-between gap-3">
                      <dt className="font-mono uppercase text-muted-foreground shrink-0">
                        {s.spec}
                      </dt>
                      <dd className="font-semibold text-foreground text-right">{s.desc}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          )}
        </div>
      </div>

      <div>
        {project.sdgs.length > 0 && (
          <div className="px-5 pb-4 pt-3 border-t border-border space-y-2">
            <div className="flex flex-wrap gap-1.5">
              {project.sdgs.map((s) => (
                <Badge key={s} variant="secondary" className="font-mono text-[11px]">
                  SDG {s}
                </Badge>
              ))}
            </div>
            <div className="space-y-1">
              {project.sdg_explanation.map((exp, i) => (
                <p key={i} className="text-xs text-muted-foreground leading-snug">
                  {exp}
                </p>
              ))}
            </div>
          </div>
        )}
        <Link
          to={detailPath}
          className="px-5 min-h-[44px] border-t border-border bg-secondary/35 hover:bg-[#FACC15] hover:text-[#111113] flex items-center justify-between gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition-colors"
        >
          <span>Open Prototype Page</span>
          <ForwardMark className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  )
}

export function WorkPage({
  initialTab = "prototypes",
}: {
  initialTab?: "prototypes" | "grants" | "open"
}) {
  const [activeTab, setActiveTab] = useState<"prototypes" | "grants" | "open">(initialTab)
  const [selectedSdg, setSelectedSdg] = useState<number | "all">("all")
  const [lightbox, setLightbox] = useState<{ project: ProjectItem; idx: number } | null>(null)
  const [activeGrant, setActiveGrant] = useState<FundedProject | null>(null)

  const allSdgs = useMemo(() => {
    const s = new Set<number>()
    siteData.projects.forEach((p) => p.sdgs.forEach((n) => s.add(n)))
    return [...s].sort((a, b) => a - b)
  }, [])

  const filteredPrototypes = useMemo(() => {
    if (selectedSdg === "all") return siteData.projects
    return siteData.projects.filter((p) => p.sdgs.includes(selectedSdg))
  }, [selectedSdg])

  return (
    <Layout>
      <PageHeader
        indexLabel="01 · Work & Grants"
        title="Prototypes, Grants & Open Tracks"
        subtitle="Hardware builds, electric vehicle retrofits, NewGen IEDC & IIT Ropar funded projects, and active student engineering teams."
        meta={`${siteData.projects.length} Prototypes · ${siteData.fundedProjects.length} Grants · ${siteData.openProjects.length} Open Tracks`}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as "prototypes" | "grants" | "open")}
          className="space-y-8"
        >
          <TabsList className="w-full sm:w-fit flex-wrap gap-1">
            <TabsTrigger value="prototypes" className="min-h-[40px] px-4 text-xs sm:text-sm font-mono">
              Prototypes ({siteData.projects.length})
            </TabsTrigger>
            <TabsTrigger value="grants" className="min-h-[40px] px-4 text-xs sm:text-sm font-mono">
              Funded Grants ({siteData.fundedProjects.length})
            </TabsTrigger>
            <TabsTrigger value="open" className="min-h-[40px] px-4 text-xs sm:text-sm font-mono">
              Open Tracks ({siteData.openProjects.length})
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: PROTOTYPES */}
          <TabsContent value="prototypes" className="space-y-6">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter prototypes by SDG">
              <Button
                variant={selectedSdg === "all" ? "default" : "outline"}
                onClick={() => setSelectedSdg("all")}
                className="min-h-[40px] rounded-sm font-mono text-xs"
              >
                All ({siteData.projects.length})
              </Button>
              {allSdgs.map((sdg) => (
                <Button
                  key={sdg}
                  variant={selectedSdg === sdg ? "default" : "outline"}
                  onClick={() => setSelectedSdg(sdg)}
                  className="min-h-[40px] rounded-sm font-mono text-xs"
                >
                  SDG {sdg}
                </Button>
              ))}
            </div>

            <PanelSwitch switchKey={`${activeTab}-${selectedSdg}`}>
              {filteredPrototypes.length === 0 ? (
                <div className="rounded-sm border border-border bg-card p-8 text-center space-y-3">
                  <p className="text-sm text-muted-foreground">
                    No prototypes match SDG {selectedSdg}.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setSelectedSdg("all")}
                    className="min-h-[44px] rounded-sm"
                  >
                    Show all prototypes
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPrototypes.map((p, idx) => {
                    const canonicalIdx = siteData.projects.indexOf(p)
                    return (
                      <PrototypeCard
                        key={`${p.title}-${idx}`}
                        project={p}
                        index={canonicalIdx >= 0 ? canonicalIdx : idx}
                        onOpen={(proj, slide) => setLightbox({ project: proj, idx: slide })}
                      />
                    )
                  })}
                </div>
              )}
            </PanelSwitch>
          </TabsContent>

          {/* TAB 2: FUNDED GRANTS */}
          <TabsContent value="grants" className="space-y-6">
            <PanelSwitch switchKey={activeTab}>
              <div className="lab-reticle rounded-sm border border-border bg-card overflow-hidden">
              <HazardBar height="thin" />
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-secondary/70">
                      <TableHead>S.No.</TableHead>
                      <TableHead>Project</TableHead>
                      <TableHead>Grant</TableHead>
                      <TableHead>Funding Agency</TableHead>
                      <TableHead>Mentor / PI</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Inspect</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {siteData.fundedProjects.map((fp, i) => (
                      <TableRow key={fp.id} className="hover:bg-muted/40">
                        <TableCell className="font-mono font-semibold">{i + 1}</TableCell>
                        <TableCell className="font-semibold">{fp.name}</TableCell>
                        <TableCell className="font-mono font-semibold text-brand-ink">
                          {fp.funding}
                        </TableCell>
                        <TableCell>
                          <div>{fp.sponsor}</div>
                          {fp.sponsorLink && (
                            <a
                              href={fp.sponsorLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[32px] items-center gap-1 text-xs text-brand-ink hover:underline"
                            >
                              <span>Agency Site</span>
                              <ExternalLinkMark className="h-3 w-3" />
                            </a>
                          )}
                        </TableCell>
                        <TableCell>{fp.mentor}</TableCell>
                        <TableCell>
                          <Badge variant={fp.status === "Completed" ? "default" : "secondary"}>
                            {fp.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <button
                            type="button"
                            onClick={() => setActiveGrant(fp)}
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-border bg-background hover:bg-[#FACC15] hover:text-[#111113] hover:border-[#FACC15] px-3 font-mono text-xs font-semibold transition-colors"
                          >
                            {fp.mediaType === "video" ? (
                              <>
                                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                                <span>Play Demo</span>
                              </>
                            ) : (
                              <span>View Photos ({fp.mediaUrls.length})</span>
                            )}
                          </button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              </div>
            </PanelSwitch>
          </TabsContent>

          {/* TAB 3: OPEN TRACKS */}
          <TabsContent value="open" className="space-y-8">
            <PanelSwitch switchKey={activeTab}>
              <div className="lab-reticle rounded-sm border border-border bg-card overflow-hidden">
              <HazardBar
                height="beam"
                label="Student Build Teams · Open Applications"
                rightLabel="8 Active Tracks"
              />

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold">
                      Open Student Build Tracks
                    </h2>
                    <p className="mt-1 text-muted-foreground">
                      Join one of eight ongoing hardware or software engineering teams inside the DICE lab.
                    </p>
                  </div>
                  <a
                    href={siteData.openProjectsApplyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="min-h-[44px] rounded-sm bg-primary hover:bg-[#B91C1C] text-primary-foreground px-5">
                      <span>Apply for Open Projects</span>
                      <ExternalLinkMark className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {siteData.openProjects.map((name, idx) => (
                    <div
                      key={name}
                      className="rounded-sm border border-border bg-background p-5 space-y-2.5"
                    >
                      <span className="inline-block bg-[#FACC15] text-[#111113] px-2 py-0.5 font-mono text-[11px] font-semibold">
                        Track 0{idx + 1}
                      </span>
                      <h3 className="font-bold text-base">{name}</h3>
                    </div>
                  ))}
                </div>

                <p className="text-sm text-muted-foreground pt-3 border-t border-border">
                  {CONTACT_INFO.upcomingEventsNotice}
                </p>
              </div>
              </div>
            </PanelSwitch>
          </TabsContent>
        </Tabs>
      </section>

      {/* Prototype Lightbox */}
      <Dialog open={Boolean(lightbox)} onOpenChange={() => setLightbox(null)}>
        <DialogContent className="sm:max-w-4xl">
          {lightbox && (
            <>
              <DialogHeader>
                <DialogTitle>{lightbox.project.title}</DialogTitle>
                <DialogDescription>
                  Slide {lightbox.idx + 1} of {lightbox.project.images.length}
                </DialogDescription>
              </DialogHeader>
              <div className="aspect-video rounded-sm overflow-hidden bg-black">
                <MediaRenderer
                  src={lightbox.project.images[lightbox.idx]}
                  alt={lightbox.project.title}
                  videoControls
                  videoAutoPlay
                  videoMuted={false}
                  width={960}
                  height={540}
                  className="w-full h-full object-contain"
                />
              </div>
              {lightbox.project.images.length > 1 && (
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  {lightbox.project.images.map((_, i) => (
                    <Button
                      key={i}
                      variant={i === lightbox.idx ? "default" : "outline"}
                      onClick={() => setLightbox({ ...lightbox, idx: i })}
                      className="min-h-[40px] min-w-[40px] rounded-sm font-mono"
                    >
                      {i + 1}
                    </Button>
                  ))}
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Funded Project Modal */}
      <Dialog open={Boolean(activeGrant)} onOpenChange={() => setActiveGrant(null)}>
        <DialogContent className="sm:max-w-3xl">
          {activeGrant && (
            <>
              <DialogHeader>
                <DialogTitle>{activeGrant.name}</DialogTitle>
                <DialogDescription>
                  {activeGrant.funding} · {activeGrant.sponsor} · Mentor: {activeGrant.mentor}
                </DialogDescription>
              </DialogHeader>
              {activeGrant.mediaType === "video" ? (
                <div className="aspect-video rounded-sm overflow-hidden bg-black">
                  <MediaRenderer
                    src={activeGrant.mediaUrls[0]}
                    videoControls
                    videoAutoPlay
                    videoMuted={false}
                    width={960}
                    height={540}
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeGrant.mediaUrls.map((u, i) => (
                    <div
                      key={i}
                      className="aspect-[16/10] rounded-sm overflow-hidden border border-border bg-muted"
                    >
                      <MediaRenderer
                        src={u}
                        alt={`${activeGrant.name} ${i + 1}`}
                        width={640}
                        height={400}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  )
}
