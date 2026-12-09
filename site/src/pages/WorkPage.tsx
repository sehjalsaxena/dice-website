import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { Play } from "lucide-react"
import { ExternalLinkMark, ForwardMark } from "@/components/DiceIcons"
import { HazardBar } from "@/components/LabStripe"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { PanelSwitch } from "@/components/PanelTransition"
import { ParticipationNotice } from "@/components/ParticipationNotice"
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
  getPrototypeSlug,
  siteData,
  type FundedProject,
  type ProjectItem,
} from "@/data/diceData"

function PrototypeCard({
  project,
  index,
}: {
  project: ProjectItem
  index: number
}) {
  const detailPath = `/work/${getPrototypeSlug(project.title)}`
  const frameCount = project.images.length

  return (
    <Link
      to={detailPath}
      className="group rounded-sm border border-border bg-card hover:border-foreground/50 overflow-hidden flex flex-col justify-between h-full transition-colors"
    >
      <div>
        <div className="relative aspect-[16/10] bg-muted overflow-hidden">
          <MediaRenderer
            src={project.images[0]}
            alt={project.title}
            videoControls={false}
            videoAutoPlay
            videoMuted
            videoLoop
            width={640}
            height={400}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>

        <div className="p-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
            <span className="font-semibold text-brand-ink uppercase tracking-wider">
              Prototype {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-muted-foreground">
              {frameCount} {frameCount === 1 ? "frame" : "frames"}
            </span>
          </div>

          <h2 className="text-lg font-bold tracking-tight text-foreground group-hover:text-brand-ink transition-colors">
            {project.title}
          </h2>

          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {project.description || "IoT & automation hardware prototype developed in DICE."}
          </p>

          {project.sdgs.length > 0 && (
            <div className="pt-1 flex flex-wrap gap-1.5">
              {project.sdgs.map((s) => (
                <Badge key={s} variant="secondary" className="font-mono text-[11px]">
                  SDG {s}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="px-5 min-h-[44px] border-t border-border bg-secondary/35 group-hover:bg-[#FACC15] group-hover:text-[#111113] flex items-center justify-between gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition-colors">
        <span>Inspect Prototype</span>
        <ForwardMark className="h-3.5 w-3.5" />
      </div>
    </Link>
  )
}

export function WorkPage({
  initialTab = "prototypes",
}: {
  initialTab?: "prototypes" | "grants" | "open"
}) {
  const [activeTab, setActiveTab] = useState<"prototypes" | "grants" | "open">(initialTab)
  const [selectedSdg, setSelectedSdg] = useState<number | "all">("all")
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

                <div className="pt-3 border-t border-border">
                  <ParticipationNotice className="text-sm leading-relaxed" />
                </div>
              </div>
              </div>
            </PanelSwitch>
          </TabsContent>
        </Tabs>
      </section>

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
