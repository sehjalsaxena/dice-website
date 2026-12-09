import { useEffect, useMemo, useState } from "react"
import { ArrowUpRight, ChevronDown, ChevronUp, Expand, Sparkles } from "lucide-react"
import AnimatedContent from "@/components/AnimatedContent"
import BorderGlow from "@/components/BorderGlow"
import SpotlightCard from "@/components/SpotlightCard"
import StarBorder from "@/components/StarBorder"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { MediaRenderer } from "@/components/MediaRenderer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import { siteData, type ProjectItem } from "@/data/diceData"

function ProjectCard({
  project,
  onOpenLightbox,
}: {
  project: ProjectItem
  onOpenLightbox: (project: ProjectItem, slideIndex: number) => void
}) {
  const theme = useResolvedTheme()
  const [slideIdx, setSlideIdx] = useState(0)
  const [specsOpen, setSpecsOpen] = useState(false)

  useEffect(() => {
    if (project.images.length <= 1) return
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % project.images.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [project.images.length])

  const activeMedia = project.images[slideIdx] || ""

  return (
    <SpotlightCard
      theme={theme}
      spotlightColor="rgba(220, 38, 38, 0.18)"
      className="p-5 rounded-3xl border border-border/80 flex flex-col justify-between gap-4 h-full"
    >
      <div className="space-y-4">
        {/* Media Viewport */}
        <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-zinc-900 border border-border/60 group">
          <MediaRenderer
            src={activeMedia}
            alt={`${project.title} slide ${slideIdx + 1}`}
            videoControls={false}
            videoAutoPlay
            videoMuted
            videoLoop
            onClick={() => onOpenLightbox(project, slideIdx)}
            className="w-full h-full object-cover cursor-pointer transition-transform duration-500 group-hover:scale-[1.03]"
          />

          <button
            type="button"
            onClick={() => onOpenLightbox(project, slideIdx)}
            className="absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm hover:bg-red-600 transition-colors cursor-pointer"
            aria-label={`Enlarge ${project.title} media`}
          >
            <Expand className="h-3.5 w-3.5" />
          </button>

          {project.images.length > 1 && (
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-black/50 backdrop-blur-md px-2.5 py-1">
              {project.images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === slideIdx ? "w-5 bg-red-500" : "w-2 bg-white/45 hover:bg-white/80"
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Title & Description */}
        <div>
          <h3 className="text-xl font-bold tracking-tight">{project.title}</h3>
          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
            {project.description || "Hardware and IoT automation prototype built in the DICE Lab."}
          </p>
        </div>

        {/* Expandable Technical Specs */}
        {project.specs && project.specs.length > 0 && (
          <div className="rounded-xl border border-border/70 bg-background/50 p-3">
            <button
              type="button"
              onClick={() => setSpecsOpen((v) => !v)}
              className="w-full flex items-center justify-between text-xs font-semibold text-red-500 cursor-pointer"
            >
              <span>{specsOpen ? "Hide Technical Specs" : "Show Technical Specs"}</span>
              {specsOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {specsOpen && (
              <ul className="mt-2.5 space-y-1.5 text-xs text-muted-foreground border-t border-border/60 pt-2.5">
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

      {/* SDGs */}
      {project.sdgs.length > 0 && (
        <div className="space-y-2 pt-3 border-t border-border/60">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-muted-foreground mr-1">SDGs:</span>
            {project.sdgs.map((sdg) => (
              <Badge
                key={sdg}
                variant="secondary"
                className="font-mono text-[11px] bg-red-500/12 text-red-500 border border-red-500/25"
              >
                SDG {sdg}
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
    </SpotlightCard>
  )
}

export function ProjectsPage() {
  const theme = useResolvedTheme()
  const [selectedSdg, setSelectedSdg] = useState<number | "all">("all")
  const [lightbox, setLightbox] = useState<{
    project: ProjectItem
    slideIndex: number
  } | null>(null)

  const allSdgs = useMemo(() => {
    const set = new Set<number>()
    siteData.projects.forEach((p) => p.sdgs.forEach((s) => set.add(s)))
    return [...set].sort((a, b) => a - b)
  }, [])

  const filteredProjects = useMemo(() => {
    if (selectedSdg === "all") return siteData.projects
    return siteData.projects.filter((p) => p.sdgs.includes(selectedSdg))
  }, [selectedSdg])

  return (
    <Layout>
      <PageHeader
        eyebrow="Engineering Prototypes"
        title="Projects & Open Builds"
        subtitle="Electric mobility conversions, assistive robotics, smart infrastructure, and ongoing interdisciplinary projects students can join today."
        badgeText={`${siteData.projects.length} Prototypes • ${siteData.openProjects.length} Open Tracks`}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-16">
        {/* Open Projects Highlight Card */}
        <AnimatedContent distance={25} duration={0.6}>
          <BorderGlow
            borderRadius={24}
            backgroundColor={theme === "dark" ? "#111116" : "#ffffff"}
            glowColor="0 84 60"
            colors={["#ef4444", "#f97316", "#ec4899"]}
            className="p-6 sm:p-10"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-4 flex-1">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-red-500">
                  <Sparkles className="h-4 w-4" />
                  <span>Recruiting Builders</span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Open Projects</h2>
                <p className="text-muted-foreground">
                  Interested in building something real? Join one of our ongoing projects and gain hands-on experience.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                  {siteData.openProjects.map((proj) => (
                    <li
                      key={proj}
                      className="flex items-center gap-2.5 rounded-xl border border-border/80 bg-background/60 px-3.5 py-2.5 text-sm font-medium"
                    >
                      <span className="h-2 w-2 rounded-full bg-red-500 shrink-0" />
                      <span>{proj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="shrink-0">
                <StarBorder
                  as="a"
                  href={siteData.openProjectsApplyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  theme={theme}
                  color="#ef4444"
                  trailColor="#fb923c"
                  backgroundColor="#dc2626"
                  textColor="#ffffff"
                  radius={14}
                  className="font-semibold text-base"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="h-4 w-4" />
                </StarBorder>
              </div>
            </div>
          </BorderGlow>
        </AnimatedContent>

        {/* SDG Filter Bar */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Prototype Showcase
            </h2>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant={selectedSdg === "all" ? "default" : "outline"}
                onClick={() => setSelectedSdg("all")}
                className={selectedSdg === "all" ? "bg-red-600 hover:bg-red-700 text-white" : ""}
              >
                All ({siteData.projects.length})
              </Button>
              {allSdgs.map((sdg) => (
                <Button
                  key={sdg}
                  size="sm"
                  variant={selectedSdg === sdg ? "default" : "outline"}
                  onClick={() => setSelectedSdg(sdg)}
                  className={selectedSdg === sdg ? "bg-red-600 hover:bg-red-700 text-white" : ""}
                >
                  SDG {sdg}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <AnimatedContent key={`${project.title}-${idx}`} distance={24} duration={0.55} delay={(idx % 3) * 0.06}>
                <ProjectCard
                  project={project}
                  onOpenLightbox={(p, slideIndex) => setLightbox({ project: p, slideIndex })}
                />
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Dialog open={Boolean(lightbox)} onOpenChange={() => setLightbox(null)}>
        <DialogContent className="max-w-4xl">
          {lightbox && (
            <>
              <DialogHeader>
                <DialogTitle>{lightbox.project.title}</DialogTitle>
                <DialogDescription>
                  Slide {lightbox.slideIndex + 1} of {lightbox.project.images.length}
                </DialogDescription>
              </DialogHeader>
              <div className="aspect-video rounded-xl overflow-hidden bg-black">
                <MediaRenderer
                  src={lightbox.project.images[lightbox.slideIndex]}
                  alt={lightbox.project.title}
                  videoControls
                  videoAutoPlay
                  videoMuted={false}
                  className="w-full h-full object-contain"
                />
              </div>
              {lightbox.project.images.length > 1 && (
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  {lightbox.project.images.map((_, idx) => (
                    <Button
                      key={idx}
                      size="sm"
                      variant={idx === lightbox.slideIndex ? "default" : "outline"}
                      onClick={() =>
                        setLightbox({ ...lightbox, slideIndex: idx })
                      }
                      className={idx === lightbox.slideIndex ? "bg-red-600 text-white" : ""}
                    >
                      {idx + 1}
                    </Button>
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
