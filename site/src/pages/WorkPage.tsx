import { useMemo, useState } from "react"
import { ArrowUpRight, ChevronDown, ChevronUp, Expand, Play } from "lucide-react"
import AnimatedContent from "@/components/AnimatedContent"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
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
import { CONTACT_INFO, siteData, type FundedProject, type ProjectItem } from "@/data/diceData"

function PrototypeCard({
  project,
  onOpen,
}: {
  project: ProjectItem
  onOpen: (p: ProjectItem, slideIdx: number) => void
}) {
  const [slideIdx, setSlideIdx] = useState(0)
  const [specsOpen, setSpecsOpen] = useState(false)

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden flex flex-col justify-between h-full">
      <div>
        <div className="relative aspect-[16/10] bg-muted overflow-hidden group">
          <MediaRenderer
            src={project.images[slideIdx]}
            alt={project.title}
            videoControls={false}
            videoAutoPlay
            videoMuted
            videoLoop
            onClick={() => onOpen(project, slideIdx)}
            className="w-full h-full object-cover cursor-pointer transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <button
            type="button"
            onClick={() => onOpen(project, slideIdx)}
            className="absolute top-3 right-3 h-8 w-8 rounded-full bg-black/60 text-white inline-flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer"
            aria-label={`Inspect ${project.title}`}
          >
            <Expand className="h-3.5 w-3.5" />
          </button>

          {project.images.length > 1 && (
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5 rounded-full bg-black/55 px-2.5 py-1">
              {project.images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSlideIdx(i)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    i === slideIdx ? "w-4 bg-red-500" : "w-1.5 bg-white/50"
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="p-5 space-y-3">
          <h3 className="text-lg font-bold tracking-tight">{project.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {project.description || "IoT & automation hardware prototype developed in DICE."}
          </p>

          {project.specs && project.specs.length > 0 && (
            <div className="rounded-xl border border-border bg-muted/40 p-3">
              <button
                type="button"
                onClick={() => setSpecsOpen((v) => !v)}
                className="w-full flex items-center justify-between text-xs font-semibold text-red-600 cursor-pointer"
              >
                <span>{specsOpen ? "Hide Specifications" : "View Specifications"}</span>
                {specsOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
              {specsOpen && (
                <ul className="mt-2 pt-2 border-t border-border space-y-1 text-xs text-muted-foreground">
                  {project.specs.map((s, i) => (
                    <li key={i}>
                      <span className="font-semibold text-foreground">{s.spec}:</span> {s.desc}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      {project.sdgs.length > 0 && (
        <div className="px-5 pb-5 pt-3 border-t border-border space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {project.sdgs.map((s) => (
              <Badge key={s} variant="secondary" className="font-mono text-[10px]">
                SDG {s}
              </Badge>
            ))}
          </div>
          <div className="space-y-1">
            {project.sdg_explanation.map((exp, i) => (
              <p key={i} className="text-[11px] text-muted-foreground leading-snug">
                {exp}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export function WorkPage({
  initialTab = "prototypes",
}: {
  initialTab?: "prototypes" | "grants" | "open"
}) {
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
        indexLabel="01 / WORK & GRANTS"
        title="Prototypes, Grants & Open Tracks"
        subtitle="Hardware builds, electric vehicle retrofits, NewGen IEDC & IIT Ropar funded projects, and active student engineering teams."
        meta={`${siteData.projects.length} Prototypes • ${siteData.fundedProjects.length} Grants • ${siteData.openProjects.length} Open Tracks`}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <Tabs defaultValue={initialTab} className="space-y-8">
          <TabsList className="h-11 p-1 rounded-full">
            <TabsTrigger value="prototypes" className="rounded-full px-5">
              Prototypes ({siteData.projects.length})
            </TabsTrigger>
            <TabsTrigger value="grants" className="rounded-full px-5">
              Funded Grants ({siteData.fundedProjects.length})
            </TabsTrigger>
            <TabsTrigger value="open" className="rounded-full px-5">
              Open Tracks ({siteData.openProjects.length})
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: PROTOTYPES */}
          <TabsContent value="prototypes" className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant={selectedSdg === "all" ? "default" : "outline"}
                onClick={() => setSelectedSdg("all")}
                className={selectedSdg === "all" ? "bg-red-600 text-white rounded-full" : "rounded-full"}
              >
                All ({siteData.projects.length})
              </Button>
              {allSdgs.map((sdg) => (
                <Button
                  key={sdg}
                  size="sm"
                  variant={selectedSdg === sdg ? "default" : "outline"}
                  onClick={() => setSelectedSdg(sdg)}
                  className={selectedSdg === sdg ? "bg-red-600 text-white rounded-full" : "rounded-full"}
                >
                  SDG {sdg}
                </Button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPrototypes.map((p, idx) => (
                <AnimatedContent key={`${p.title}-${idx}`} distance={16} duration={0.45} delay={(idx % 3) * 0.04}>
                  <PrototypeCard project={p} onOpen={(proj, idx) => setLightbox({ project: proj, idx })} />
                </AnimatedContent>
              ))}
            </div>
          </TabsContent>

          {/* TAB 2: FUNDED GRANTS */}
          <TabsContent value="grants" className="space-y-6">
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/60">
                      <TableHead>S.No.</TableHead>
                      <TableHead>Project</TableHead>
                      <TableHead>Grant</TableHead>
                      <TableHead>Funding Agency</TableHead>
                      <TableHead>Mentor / PI</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Media</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {siteData.fundedProjects.map((fp, i) => (
                      <TableRow
                        key={fp.id}
                        onClick={() => setActiveGrant(fp)}
                        className="cursor-pointer hover:bg-muted/40"
                      >
                        <TableCell className="font-mono font-semibold">{i + 1}</TableCell>
                        <TableCell className="font-semibold">{fp.name}</TableCell>
                        <TableCell className="font-mono font-semibold text-red-600">
                          {fp.funding}
                        </TableCell>
                        <TableCell>
                          <div>{fp.sponsor}</div>
                          {fp.sponsorLink && (
                            <a
                              href={fp.sponsorLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 text-xs text-red-600 hover:underline"
                            >
                              Visit Site <ArrowUpRight className="h-3 w-3" />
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
                          {fp.mediaType === "video" ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600">
                              <Play className="h-3.5 w-3.5" /> Video
                            </span>
                          ) : (
                            <div className="w-24 h-14 rounded-lg overflow-hidden border border-border bg-muted">
                              <MediaRenderer
                                src={fp.mediaUrls[0]}
                                alt={fp.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          {/* TAB 3: OPEN TRACKS */}
          <TabsContent value="open" className="space-y-8">
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold">Open Student Build Tracks</h2>
                  <p className="mt-1 text-muted-foreground">
                    Interested in building something real? Join one of our ongoing projects and gain hands-on experience.
                  </p>
                </div>
                <a
                  href={siteData.openProjectsApplyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" className="rounded-full bg-red-600 hover:bg-red-700 text-white">
                    Apply Now <ArrowUpRight className="ml-1.5 h-4 w-4" />
                  </Button>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {siteData.openProjects.map((name, idx) => (
                  <div
                    key={name}
                    className="rounded-2xl border border-border bg-background p-5 space-y-2"
                  >
                    <span className="font-mono text-xs text-red-600 font-semibold">
                      TRACK 0{idx + 1}
                    </span>
                    <h3 className="font-bold text-base">{name}</h3>
                  </div>
                ))}
              </div>

              <p className="text-sm text-muted-foreground pt-2 border-t border-border">
                {CONTACT_INFO.upcomingEventsNotice}
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {/* Prototype Lightbox */}
      <Dialog open={Boolean(lightbox)} onOpenChange={() => setLightbox(null)}>
        <DialogContent className="max-w-4xl">
          {lightbox && (
            <>
              <DialogHeader>
                <DialogTitle>{lightbox.project.title}</DialogTitle>
                <DialogDescription>
                  Slide {lightbox.idx + 1} of {lightbox.project.images.length}
                </DialogDescription>
              </DialogHeader>
              <div className="aspect-video rounded-xl overflow-hidden bg-black">
                <MediaRenderer
                  src={lightbox.project.images[lightbox.idx]}
                  alt={lightbox.project.title}
                  videoControls
                  videoAutoPlay
                  videoMuted={false}
                  className="w-full h-full object-contain"
                />
              </div>
              {lightbox.project.images.length > 1 && (
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  {lightbox.project.images.map((_, i) => (
                    <Button
                      key={i}
                      size="sm"
                      variant={i === lightbox.idx ? "default" : "outline"}
                      onClick={() => setLightbox({ ...lightbox, idx: i })}
                      className={i === lightbox.idx ? "bg-red-600 text-white" : ""}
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
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
          {activeGrant && (
            <>
              <DialogHeader>
                <DialogTitle>{activeGrant.name}</DialogTitle>
                <DialogDescription>
                  {activeGrant.funding} • {activeGrant.sponsor} • Mentor: {activeGrant.mentor}
                </DialogDescription>
              </DialogHeader>
              {activeGrant.mediaType === "video" ? (
                <div className="aspect-video rounded-xl overflow-hidden bg-black">
                  <MediaRenderer
                    src={activeGrant.mediaUrls[0]}
                    videoControls
                    videoAutoPlay
                    videoMuted={false}
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeGrant.mediaUrls.map((u, i) => (
                    <div key={i} className="aspect-[16/10] rounded-xl overflow-hidden border border-border bg-muted">
                      <MediaRenderer
                        src={u}
                        alt={`${activeGrant.name} ${i + 1}`}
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
