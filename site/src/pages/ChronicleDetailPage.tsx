import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { ArrowLeft, Calendar, Expand, MapPin, Trophy } from "lucide-react"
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
  CHRONICLE_ENTRIES,
  findChronicleBySlug,
  parseChronicleArticle,
  type ChronicleEntry,
} from "@/data/chronicleData"
import { siteData } from "@/data/diceData"

function ChronicleDetailView({
  entry,
  index,
}: {
  entry: ChronicleEntry
  index: number
}) {
  const [slideIdx, setSlideIdx] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const total = CHRONICLE_ENTRIES.length
  const prevEntry = CHRONICLE_ENTRIES[(index - 1 + total) % total]
  const nextEntry = CHRONICLE_ENTRIES[(index + 1) % total]
  const codeLabel = `${entry.categoryLabel} · Entry ${String(index + 1).padStart(2, "0")}`
  const activeSlide = entry.slides[slideIdx]
  const article = parseChronicleArticle(entry.body)
  const hasQuickStats = article.stats.length > 0 || article.sdgs.length > 0 || article.hashtags.length > 0

  return (
    <Layout>
      <PageHeader
        indexLabel={`02 · ${codeLabel}`}
        title={entry.title}
        subtitle={entry.venue || `${entry.categoryLabel} recorded on ${entry.date}`}
        meta={`${entry.date}${
          entry.slides.length > 0
            ? ` · ${entry.slides.length} Media Frame${entry.slides.length === 1 ? "" : "s"}`
            : ""
        }`}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        {/* Top breadcrumb bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/chronicle"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-border bg-card hover:bg-secondary px-4 text-xs font-mono font-semibold uppercase tracking-wider text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Chronicle Entries</span>
          </Link>

          <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground truncate max-w-full">
            /chronicle/{entry.slug}
          </span>
        </div>

        {/* Main 12-column editorial layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Media frame + gallery thumbnails */}
          <div className="lg:col-span-7 space-y-4">
            {entry.slides.length > 0 && (
              <div className="lab-reticle rounded-sm border border-border bg-[#111113] overflow-hidden">
                <HazardBar height="beam" />

                <div className="relative aspect-[16/10] w-full bg-black overflow-hidden">
                  <MediaRenderer
                    src={activeSlide?.url}
                    alt={activeSlide?.caption || `${entry.title} frame ${slideIdx + 1}`}
                    label={entry.title}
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
                    aria-label={`Inspect media for ${entry.title}`}
                  >
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="bg-[#111113] text-[#FAF8F4] px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/15">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FACC15]">
                      {entry.categoryLabel} · Frame {String(slideIdx + 1).padStart(2, "0")}/
                      {String(entry.slides.length).padStart(2, "0")}
                    </p>
                    <p className="text-xs text-zinc-300 mt-0.5 truncate">
                      {activeSlide?.caption || entry.title}
                    </p>
                  </div>

                  {entry.slides.length > 1 && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx(
                            (i) => (i - 1 + entry.slides.length) % entry.slides.length
                          )
                        }
                        className="min-h-[40px] min-w-[40px] px-3 inline-flex items-center justify-center rounded-sm border border-white/25 font-mono text-xs text-white hover:bg-white hover:text-[#111113] transition-colors"
                        aria-label={`Previous media of ${entry.title}`}
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => setSlideIdx((i) => (i + 1) % entry.slides.length)}
                        className="min-h-[40px] min-w-[40px] px-3 inline-flex items-center justify-center rounded-sm bg-[#FACC15] text-[#111113] font-mono text-xs font-semibold hover:bg-yellow-300 transition-colors"
                        aria-label={`Next media of ${entry.title}`}
                      >
                        Next
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {entry.slides.length > 1 && (
              <div
                className="grid grid-cols-3 sm:grid-cols-5 gap-2.5"
                role="group"
                aria-label="Chronicle media frames"
              >
                {entry.slides.map((slide, i) => {
                  const selected = i === slideIdx
                  return (
                    <button
                      key={`${slide.url}-${i}`}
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
                        src={slide.url}
                        alt={slide.caption || `${entry.title} thumbnail ${i + 1}`}
                        videoControls={false}
                        videoAutoPlay={false}
                        videoMuted
                        width={240}
                        height={150}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 left-1 rounded-sm bg-[#111113]/90 px-1.5 py-0.5 font-mono text-[10px] text-[#FACC15]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Right: Event metadata dossier, scale callouts & intake */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-sm border border-border bg-card p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="outline" className="font-mono text-[11px] uppercase">
                  {entry.categoryLabel}
                </Badge>
                <span className="font-mono text-xs text-muted-foreground inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {entry.date}
                </span>
              </div>

              {entry.meta && (
                <p className="text-xs font-semibold text-foreground bg-[#FACC15]/25 px-2.5 py-1.5 inline-flex items-center gap-2 rounded-sm">
                  <Trophy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{entry.meta}</span>
                </p>
              )}

              {(entry.organizedBy || entry.venue || entry.participation) && (
                <dl className="pt-2 border-t border-border divide-y divide-border text-xs">
                  {entry.organizedBy && (
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="font-mono uppercase text-muted-foreground shrink-0">
                        Organized By
                      </dt>
                      <dd className="font-semibold text-foreground text-right">
                        {entry.organizedBy}
                      </dd>
                    </div>
                  )}
                  {entry.venue && (
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="font-mono uppercase text-muted-foreground shrink-0 inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-brand-ink" aria-hidden="true" />
                        <span>Venue</span>
                      </dt>
                      <dd className="font-semibold text-foreground text-right">{entry.venue}</dd>
                    </div>
                  )}
                  {entry.participation && (
                    <div className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="font-mono uppercase text-muted-foreground shrink-0">
                        Outcome / Scope
                      </dt>
                      <dd className="font-semibold text-foreground text-right">
                        {entry.participation}
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              {hasQuickStats && (
                <div className="pt-3 border-t border-border space-y-2.5">
                  {article.stats.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        Scale & Highlights
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {article.stats.map((stat) => (
                          <span
                            key={stat}
                            className="inline-flex items-center rounded-sm bg-secondary border border-border px-2.5 py-1 font-mono text-xs font-semibold text-foreground"
                          >
                            {stat}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {(article.sdgs.length > 0 || article.hashtags.length > 0) && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {article.sdgs.map((sdg) => (
                        <Badge key={sdg} variant="secondary" className="font-mono text-[11px]">
                          {sdg}
                        </Badge>
                      ))}
                      {article.hashtags.map((tag) => (
                        <Badge key={tag} variant="outline" className="font-mono text-[11px]">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="rounded-sm border border-border bg-[#111113] text-[#FAF8F4] p-5 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FACC15]">
                Upcoming Events & Lab Intake
              </p>
              <ParticipationNotice variant="dark" className="text-xs sm:text-sm leading-relaxed" />
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={siteData.joinDiceFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center rounded-sm bg-primary hover:bg-[#B91C1C] text-primary-foreground px-4 text-xs font-semibold transition-colors"
                >
                  Join DICE Community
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

        {/* Structured Field Dispatch Article */}
        <article className="rounded-sm border border-border bg-card overflow-hidden">
          <div className="bg-secondary/60 border-b border-border px-6 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
              Field Dispatch Report
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {entry.categoryLabel} · {entry.date}
            </span>
          </div>

          <div className="p-6 sm:p-8 lg:p-10 space-y-8">
            {/* Lead editorial standfirst */}
            <p className="max-w-4xl text-base sm:text-xl font-medium text-foreground leading-relaxed border-l-4 border-primary pl-5 py-0.5">
              {article.lead}
            </p>

            {/* Problem statement / track themes */}
            {article.themes.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-border">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                  Challenge Themes
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {article.themes.map((theme, i) => (
                    <div
                      key={theme}
                      className="rounded-sm border border-border bg-secondary/40 p-4 space-y-1.5"
                    >
                      <span className="inline-block bg-[#FACC15] text-[#111113] px-2 py-0.5 font-mono text-[11px] font-semibold">
                        Theme 0{i + 1}
                      </span>
                      <p className="text-sm font-semibold text-foreground">{theme}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Day-by-day program schedule when multi-day schedule is present */}
            {article.scheduleDays.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-border">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                  Program Schedule ({article.scheduleDays.length} Days)
                </h2>
                <div className="grid grid-cols-1 gap-3">
                  {article.scheduleDays.map((day) => (
                    <div
                      key={day.dayLabel}
                      className="rounded-sm border border-border bg-secondary/35 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-5 items-start"
                    >
                      <div className="md:col-span-3 space-y-1">
                        <span className="inline-block bg-[#111113] text-[#FACC15] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase">
                          {day.dayLabel}
                        </span>
                        {day.dateLabel && (
                          <div className="font-mono text-xs text-muted-foreground">
                            {day.dateLabel}
                          </div>
                        )}
                      </div>
                      <p className="md:col-span-9 text-sm text-foreground/90 leading-relaxed">
                        {day.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Narrative chapters */}
            {article.sections.length > 0 && (
              <div
                className={`pt-6 border-t border-border ${
                  article.sections.length === 1
                    ? "grid grid-cols-1 max-w-3xl"
                    : "grid grid-cols-1 md:grid-cols-2 gap-8"
                }`}
              >
                {article.sections.map((section) => (
                  <section key={section.eyebrow} className="space-y-3">
                    <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
                      {section.eyebrow}
                    </h2>
                    <div className="space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {section.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>
        </article>

        {/* Previous / Next chronicle pager */}
        <div className="pt-6 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to={`/chronicle/${prevEntry.slug}`}
            className="rounded-sm border border-border bg-card hover:border-foreground/50 p-4 flex items-center justify-between gap-4 transition-colors"
          >
            <div className="min-w-0">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Previous · {prevEntry.categoryLabel}
              </span>
              <div className="text-sm sm:text-base font-bold text-foreground mt-0.5 truncate">
                {prevEntry.title}
              </div>
            </div>
            <ArrowLeft className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          </Link>

          <Link
            to={`/chronicle/${nextEntry.slug}`}
            className="rounded-sm border border-border bg-card hover:border-foreground/50 p-4 flex items-center justify-between gap-4 transition-colors sm:text-right"
          >
            <div className="sm:order-2 min-w-0">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Next · {nextEntry.categoryLabel}
              </span>
              <div className="text-sm sm:text-base font-bold text-foreground mt-0.5 truncate">
                {nextEntry.title}
              </div>
            </div>
            <ForwardMark className="h-4 w-4 shrink-0 text-muted-foreground sm:order-1" />
          </Link>
        </div>
      </section>

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-[#111113] border-white/15">
          <HazardBar height="thin" />
          <div className="p-6 space-y-4 text-[#FAF8F4]">
            <DialogHeader>
              <DialogTitle className="text-white">{entry.title}</DialogTitle>
              <DialogDescription className="text-zinc-300">
                {activeSlide?.caption || `${entry.categoryLabel} · ${entry.date}`}
              </DialogDescription>
            </DialogHeader>
            <div className="aspect-[16/10] bg-black rounded-sm overflow-hidden">
              <MediaRenderer
                src={activeSlide?.url}
                alt={activeSlide?.caption || entry.title}
                videoControls
                videoAutoPlay
                videoMuted={false}
                width={1024}
                height={640}
                className="w-full h-full object-contain"
              />
            </div>
            {entry.slides.length > 1 && (
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#FACC15]">
                  Frame {slideIdx + 1} / {entry.slides.length}
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="min-h-[40px] border-white/25 text-white bg-transparent hover:bg-white hover:text-[#111113]"
                    onClick={() =>
                      setSlideIdx(
                        (i) => (i - 1 + entry.slides.length) % entry.slides.length
                      )
                    }
                  >
                    Prev
                  </Button>
                  <Button
                    className="min-h-[40px] bg-[#FACC15] text-[#111113] hover:bg-yellow-300"
                    onClick={() => setSlideIdx((i) => (i + 1) % entry.slides.length)}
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

export function ChronicleDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const match = findChronicleBySlug(slug)

  if (!match) {
    return (
      <Layout>
        <PageHeader
          indexLabel="02 · Field Chronicle"
          title="Chronicle Entry Not Found"
          subtitle="That URL does not match a milestone in the DICE chronicle archive."
        />
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <Link
            to="/chronicle"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-primary hover:bg-[#B91C1C] text-primary-foreground px-5 text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Field Chronicle</span>
          </Link>
        </section>
      </Layout>
    )
  }

  return <ChronicleDetailView key={slug} entry={match.entry} index={match.index} />
}
