import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { ArrowLeft, Expand, Wrench } from "lucide-react"
import { ForwardMark } from "@/components/DiceIcons"
import { HazardBar } from "@/components/LabStripe"
import { Layout } from "@/components/Layout"
import { MediaRenderer } from "@/components/MediaRenderer"
import { PageHeader } from "@/components/PageHeader"
import { ParticipationNotice } from "@/components/ParticipationNotice"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  findPrototypeBySlug,
  getPrototypeSlug,
  siteData,
  type ProjectItem,
} from "@/data/diceData"

function PrototypeDetailView({
  project,
  index,
}: {
  project: ProjectItem
  index: number
}) {
  const [slideIdx, setSlideIdx] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const total = siteData.projects.length
  const prevProject = siteData.projects[(index - 1 + total) % total]
  const nextProject = siteData.projects[(index + 1) % total]
  const codeLabel = `Prototype ${String(index + 1).padStart(2, "0")}`
  const summaryText =
    project.description || "IoT & automation hardware prototype developed in DICE."

  return (
    <Layout>
      <PageHeader
        indexLabel={`01 · ${codeLabel} of ${String(total).padStart(2, "0")}`}
        title={project.title}
        subtitle={summaryText}
        meta={`${project.images.length} Media Frame${project.images.length === 1 ? "" : "s"}${
          project.sdgs.length > 0 ? ` · ${project.sdgs.length} SDG Targets` : ""
        }`}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        {/* Top breadcrumb return */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/work"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-border bg-card hover:bg-secondary px-4 text-xs font-mono font-semibold uppercase tracking-wider text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Prototypes</span>
          </Link>

          <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            /work/{getPrototypeSlug(project.title)}
          </span>
        </div>

        {/* Main 12-column workbench split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Media stage & thumbnail selector */}
          <div className="lg:col-span-7 space-y-4">
            <div className="lab-reticle rounded-sm border border-border bg-[#111113] overflow-hidden">
              <HazardBar height="beam" />

              <div className="relative aspect-[16/10] w-full bg-black overflow-hidden">
                <MediaRenderer
                  src={project.images[slideIdx]}
                  alt={`${project.title} frame ${slideIdx + 1}`}
                  videoControls
                  videoAutoPlay
                  videoMuted
                  videoLoop
                  width={960}
                  height={600}
                  className="w-full h-full object-contain"
                />

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute top-3 right-3 min-h-[40px] min-w-[40px] rounded-sm bg-[#111113]/90 text-white inline-flex items-center justify-center hover:bg-[#FACC15] hover:text-[#111113] transition-colors border border-white/20"
                  aria-label={`Inspect ${project.title} full size`}
                >
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="bg-[#111113] text-[#FAF8F4] px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/15">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FACC15]">
                    {codeLabel} · Frame {String(slideIdx + 1).padStart(2, "0")}/
                    {String(project.images.length).padStart(2, "0")}
                  </p>
                  <p className="text-xs text-zinc-300 mt-0.5">{project.title}</p>
                </div>

                {project.images.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIdx(
                          (i) => (i - 1 + project.images.length) % project.images.length
                        )
                      }
                      className="min-h-[40px] min-w-[40px] px-3 inline-flex items-center justify-center rounded-sm border border-white/25 font-mono text-xs text-white hover:bg-white hover:text-[#111113] transition-colors"
                      aria-label={`Previous image of ${project.title}`}
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideIdx((i) => (i + 1) % project.images.length)}
                      className="min-h-[40px] min-w-[40px] px-3 inline-flex items-center justify-center rounded-sm bg-[#FACC15] text-[#111113] font-mono text-xs font-semibold hover:bg-yellow-300 transition-colors"
                      aria-label={`Next image of ${project.title}`}
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            </div>

            {project.images.length > 1 && (
              <div
                className="grid grid-cols-3 sm:grid-cols-5 gap-2.5"
                role="group"
                aria-label="Prototype gallery frames"
              >
                {project.images.map((src, i) => {
                  const selected = i === slideIdx
                  return (
                    <button
                      key={`${src}-${i}`}
                      type="button"
                      onClick={() => setSlideIdx(i)}
                      aria-pressed={selected}
                      aria-label={`Show frame ${i + 1}`}
                      className={`relative aspect-[16/10] rounded-sm overflow-hidden border transition-all bg-[#111113] ${
                        selected
                          ? "border-[#FACC15] ring-2 ring-[#FACC15]/70"
                          : "border-border opacity-75 hover:opacity-100"
                      }`}
                    >
                      <MediaRenderer
                        src={src}
                        alt={`${project.title} thumbnail ${i + 1}`}
                        videoControls={false}
                        videoAutoPlay={false}
                        videoMuted
                        width={240}
                        height={150}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 left-1 rounded-sm bg-[#111113]/90 px-1.5 py-0.5 font-mono text-[10px] text-[#FACC15]">
                        0{i + 1}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Right: Technical details, specifications & SDG alignment */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-sm border border-border bg-card p-6 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-brand-ink font-semibold">
                <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Hardware Dossier</span>
              </div>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {summaryText}
              </p>

              {project.specss && (
                <p className="rounded-sm border border-border bg-secondary/40 px-3.5 py-2.5 text-xs text-muted-foreground leading-relaxed">
                  {project.specss}
                </p>
              )}

              {project.specs && project.specs.length > 0 && (
                <div className="pt-2">
                  <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground font-semibold mb-2">
                    Technical Specifications
                  </h2>
                  <dl className="rounded-sm border border-border bg-secondary/40 divide-y divide-border text-xs">
                    {project.specs.map((s, i) => (
                      <div
                        key={i}
                        className="px-3.5 py-2.5 flex items-baseline justify-between gap-4"
                      >
                        <dt className="font-mono uppercase text-muted-foreground shrink-0">
                          {s.spec}
                        </dt>
                        <dd className="font-semibold text-foreground text-right">{s.desc}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>

            {project.sdgs.length > 0 && (
              <div className="rounded-sm border border-border bg-card p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground font-semibold">
                    UN SDG Alignment
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {project.sdgs.map((s) => (
                      <Badge key={s} variant="secondary" className="font-mono text-[11px]">
                        SDG {s}
                      </Badge>
                    ))}
                  </div>
                </div>

                {project.sdg_explanation.length > 0 && (
                  <ul className="space-y-2.5">
                    {project.sdg_explanation.map((exp, i) => (
                      <li
                        key={i}
                        className="rounded-sm border border-border/80 bg-secondary/35 px-3.5 py-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed"
                      >
                        {exp}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="rounded-sm border border-border bg-[#111113] text-[#FAF8F4] p-5 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FACC15]">
                Build in DICE Lab
              </p>
              <ParticipationNotice variant="dark" className="text-xs sm:text-sm leading-relaxed" />
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={siteData.joinDiceFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center rounded-sm bg-primary hover:bg-[#B91C1C] text-primary-foreground px-4 text-xs font-semibold transition-colors"
                >
                  Apply to Join DICE
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[42px] items-center rounded-sm border border-white/25 hover:bg-white hover:text-[#111113] text-white px-4 text-xs font-semibold transition-colors"
                >
                  Contact Lab Desk
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Previous / Next prototype pager */}
        <div className="pt-6 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to={`/work/${getPrototypeSlug(prevProject.title)}`}
            className="rounded-sm border border-border bg-card hover:border-foreground/50 p-4 flex items-center justify-between gap-4 transition-colors"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Previous Prototype
              </span>
              <div className="text-sm sm:text-base font-bold text-foreground mt-0.5">
                {prevProject.title}
              </div>
            </div>
            <ArrowLeft className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          </Link>

          <Link
            to={`/work/${getPrototypeSlug(nextProject.title)}`}
            className="rounded-sm border border-border bg-card hover:border-foreground/50 p-4 flex items-center justify-between gap-4 transition-colors sm:text-right"
          >
            <div className="sm:order-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Next Prototype
              </span>
              <div className="text-sm sm:text-base font-bold text-foreground mt-0.5">
                {nextProject.title}
              </div>
            </div>
            <ForwardMark className="h-4 w-4 shrink-0 text-muted-foreground sm:order-1" />
          </Link>
        </div>
      </section>

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent
          className="w-[95vw] sm:max-w-5xl max-h-[92vh] p-0 overflow-hidden bg-[#111113] border-white/15"
          closeButtonClassName="top-4 right-4 text-white/90 hover:text-[#111113] hover:bg-[#FACC15] border border-white/25 bg-[#111113]/90"
        >
          <HazardBar height="thin" />
          <div className="p-5 sm:p-6 space-y-4 text-[#FAF8F4]">
            <DialogHeader className="pr-10">
              <DialogTitle className="text-white">{project.title}</DialogTitle>
              <DialogDescription className="text-zinc-300">{summaryText}</DialogDescription>
            </DialogHeader>
            <div className="w-full h-[64vh] sm:h-[72vh] max-h-[720px] bg-black rounded-sm overflow-hidden flex items-center justify-center">
              <MediaRenderer
                src={project.images[slideIdx]}
                alt={project.title}
                videoControls
                videoAutoPlay
                width={1024}
                height={640}
                className="w-full h-full object-contain"
              />
            </div>
            {project.images.length > 1 && (
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#FACC15]">
                  Frame {slideIdx + 1} / {project.images.length}
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="min-h-[40px] border-white/25 text-white bg-transparent hover:bg-white hover:text-[#111113]"
                    onClick={() =>
                      setSlideIdx(
                        (i) => (i - 1 + project.images.length) % project.images.length
                      )
                    }
                  >
                    Prev
                  </Button>
                  <Button
                    className="min-h-[40px] bg-[#FACC15] text-[#111113] hover:bg-yellow-300"
                    onClick={() => setSlideIdx((i) => (i + 1) % project.images.length)}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  )
}

export function PrototypeDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const match = findPrototypeBySlug(slug)

  if (!match) {
    return (
      <Layout>
        <PageHeader
          indexLabel="01 · Hardware Dossier"
          title="Prototype Not Found"
          subtitle="That prototype URL does not match a build in the DICE archive."
        />
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <Link
            to="/work"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-primary hover:bg-[#B91C1C] text-primary-foreground px-5 text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Work & Grants</span>
          </Link>
        </section>
      </Layout>
    )
  }

  return <PrototypeDetailView key={slug} project={match.project} index={match.index} />
}
