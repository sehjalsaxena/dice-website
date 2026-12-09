import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion } from "motion/react"
import { ChitkaraFullLogo } from "@/components/DiceBrandMark"
import { Pause, Play } from "lucide-react"
import {
  CodeBracketIcon,
  ExternalLinkMark,
  ForwardMark,
  PodiumStageIcon,
  RigTerminalIcon,
  WorkshopToolIcon,
} from "@/components/DiceIcons"
import { FaqSection } from "@/components/FaqSection"
import { HazardBar } from "@/components/LabStripe"
import { Layout } from "@/components/Layout"
import LogoLoop from "@/components/LogoLoop"
import { MediaRenderer } from "@/components/MediaRenderer"
import { ParticipationNotice } from "@/components/ParticipationNotice"
import { Button } from "@/components/ui/button"
import { CHRONICLE_ENTRIES } from "@/data/chronicleData"
import {
  CONTACT_INFO,
  CORE_MEDIA,
  getPrototypeSlug,
  HERO_SLIDES,
  HOME_COPY,
  PARTNER_INSTITUTIONS,
  resolveMediaUrl,
  siteData,
} from "@/data/diceData"

const TRACK_ICONS = {
  workshop: WorkshopToolIcon,
  codathon: CodeBracketIcon,
  hackathon: RigTerminalIcon,
  seminar: PodiumStageIcon,
}

const HERO_FRAME_VARIANTS = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 18 : -18,
    scale: 1.02,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -14 : 14,
    scale: 0.995,
  }),
}

const REDUCED_FRAME_VARIANTS = {
  enter: { opacity: 1, x: 0, scale: 1 },
  center: { opacity: 1, x: 0, scale: 1 },
  exit: { opacity: 0, x: 0, scale: 1 },
}

export function HomePage() {
  const [prefersReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
  })
  const [[heroIdx, heroDir], setHeroSlide] = useState<[number, number]>([0, 1])
  const [heroPaused, setHeroPaused] = useState(prefersReducedMotion)
  const [activeTrack, setActiveTrack] = useState(0)
  const [marqueePaused, setMarqueePaused] = useState(prefersReducedMotion)

  useEffect(() => {
    if (heroPaused) return
    const timer = setInterval(() => {
      setHeroSlide(([prev]) => [(prev + 1) % HERO_SLIDES.length, 1])
    }, 5200)
    return () => clearInterval(timer)
  }, [heroPaused])

  useEffect(() => {
    const nextUrl = resolveMediaUrl(HERO_SLIDES[(heroIdx + 1) % HERO_SLIDES.length])
    const prevUrl = resolveMediaUrl(
      HERO_SLIDES[(heroIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length]
    )
    const preloadNext = new Image()
    preloadNext.src = nextUrl
    const preloadPrev = new Image()
    preloadPrev.src = prevUrl
  }, [heroIdx])

  const tracks = siteData.whatsForYou.flat()
  const flagshipPrototype = siteData.projects[0]
  const secondaryPrototypes = siteData.projects.slice(1, 3)

  const chroniclePathByUid = (uid: string, fallback: string) => {
    const match = CHRONICLE_ENTRIES.find((c) => c.uid === uid)
    return match ? `/chronicle/${match.slug}` : fallback
  }

  const featuredChronicle = [
    {
      tag: "Event",
      date: siteData.events[0].date,
      title: siteData.events[0].title.trim(),
      excerpt: siteData.events[0].content.trim(),
      image: siteData.events[0].images[0],
      to: chroniclePathByUid(`event-${siteData.events[0].id}`, "/event"),
    },
    {
      tag: "Competition",
      date: siteData.competitions[0].date,
      title: siteData.competitions[0].name,
      excerpt: siteData.competitions[0].participation,
      image: siteData.competitions[0].images[0],
      to: chroniclePathByUid(`comp-${siteData.competitions[0].sno}`, "/competitions"),
    },
    {
      tag: "Industrial Visit",
      date: siteData.industrialVisits[0].date,
      title: siteData.industrialVisits[0].title,
      excerpt: siteData.industrialVisits[0].content,
      image: siteData.industrialVisits[0].image_url,
      to: chroniclePathByUid("visit-0", "/national"),
    },
    {
      tag: "Event",
      date: siteData.events[2].date,
      title: siteData.events[2].title.trim(),
      excerpt: siteData.events[2].content.trim(),
      image: siteData.events[2].images[0],
      to: chroniclePathByUid(`event-${siteData.events[2].id}`, "/event"),
    },
  ]

  const leadChronicle = featuredChronicle[0]
  const sideChronicles = featuredChronicle.slice(1)

  const partnerItems = PARTNER_INSTITUTIONS.map((inst) => ({
    node: (
      <div className="inline-flex items-center gap-2.5 rounded-sm border border-border bg-card px-3.5 py-2 text-xs whitespace-nowrap">
        <span className="font-semibold text-foreground">{inst.name}</span>
        <span className="font-mono text-[11px] text-muted-foreground border-l border-border pl-2.5">
          {inst.tag}
        </span>
      </div>
    ),
    title: `${inst.name}: ${inst.tag}`,
  }))

  return (
    <Layout>
      {/* 01. WORKBENCH SPLIT HERO */}
      <section className="relative border-b border-border bg-background min-h-[calc(100svh-70px)] flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Functional Actions */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="inline-flex flex-wrap items-center gap-2.5 font-display-dice text-xs sm:text-sm tracking-[0.2em] uppercase text-brand-ink leading-none">
                  <span>DICE</span>
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-current shrink-0"
                    aria-hidden="true"
                  />
                  <span>Chitkara University</span>
                </p>

                <h1 className="text-[clamp(2.25rem,4.5vw,4.15rem)] font-bold tracking-tight leading-[1.04] text-foreground">
                  Where Disciplines Converge.
                </h1>

                <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-muted-foreground border-l border-primary pl-3">
                  {HOME_COPY.heroSubtitle}
                </p>
              </div>

              <p className="max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
                Students across engineering branches build electric vehicles, autonomous drones, assistive IoT systems, national hackathon entries, and published patents under Dean{" "}
                <Link
                  to="/about/dr-rajneesh-talwar"
                  title="Open Dean Dr. Rajneesh Talwar profile"
                  className="inline bg-[#FACC15]/35 dark:bg-[#FACC15]/18 hover:bg-[#FACC15]/60 dark:hover:bg-[#FACC15]/35 text-foreground font-semibold px-1.5 py-0.5 rounded-[2px] border-b-2 border-[#CA8A04] dark:border-[#FACC15] [box-decoration-break:clone] transition-colors"
                >
                  Dr. Rajneesh Talwar
                </Link>
                .
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/work"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-primary hover:bg-[#B91C1C] text-primary-foreground px-6 text-sm font-semibold transition-colors"
                >
                  <span>Browse 9 Prototypes & Grants</span>
                  <ForwardMark className="h-4 w-4" />
                </Link>
                <Link
                  to="/chronicle"
                  className="inline-flex min-h-[46px] items-center rounded-sm border border-border bg-card hover:bg-secondary text-foreground px-5 text-sm font-semibold transition-colors"
                >
                  Open Field Chronicle
                </Link>
              </div>

              <div className="pt-5 flex flex-wrap items-center gap-4 border-t border-border">
                <a
                  href={CONTACT_INFO.universityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center hover:opacity-85 transition-opacity"
                  title="Chitkara University"
                >
                  <ChitkaraFullLogo className="h-12 w-auto" />
                </a>
                <div className="text-xs text-muted-foreground leading-snug">
                  <div className="font-semibold text-foreground">NEP 2020 Aligned</div>
                  <div>Chitkara University · Rajpura Campus</div>
                </div>
              </div>
            </div>

            {/* Right: 10-Channel Lab Visual Deck */}
            <div className="lg:col-span-6">
              <div className="lab-reticle rounded-sm border border-border bg-[#111113] overflow-hidden">
                <HazardBar height="beam" />

                <div className="relative aspect-[4/3] w-full bg-black overflow-hidden">
                  <AnimatePresence mode="sync" custom={heroDir} initial={false}>
                    <motion.img
                      key={heroIdx}
                      custom={heroDir}
                      variants={prefersReducedMotion ? REDUCED_FRAME_VARIANTS : HERO_FRAME_VARIANTS}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.48,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      src={resolveMediaUrl(HERO_SLIDES[heroIdx])}
                      alt={`DICE Lab showcase frame ${heroIdx + 1}`}
                      width={800}
                      height={600}
                      loading="eager"
                      fetchPriority="high"
                      className="absolute inset-0 w-full h-full object-cover will-change-transform"
                    />
                  </AnimatePresence>
                </div>

                {/* Solid dark caption + controls */}
                <div className="bg-[#111113] text-[#FAF8F4] px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/15">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FACC15]">
                      DICE Lab Floor · Frame {String(heroIdx + 1).padStart(2, "0")}/{HERO_SLIDES.length}
                    </p>
                    <p className="text-xs text-zinc-300 mt-0.5">
                      Chitkara Engineering Workshops & Prototypes
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setHeroPaused((p) => !p)}
                      aria-pressed={heroPaused}
                      className="min-h-[40px] min-w-[40px] px-2.5 inline-flex items-center justify-center rounded-sm border border-white/25 text-xs font-mono text-white hover:bg-[#FACC15] hover:text-[#111113] hover:border-[#FACC15] transition-colors"
                      aria-label={heroPaused ? "Play lab slideshow" : "Pause lab slideshow"}
                    >
                      {heroPaused ? (
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ) : (
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setHeroSlide(([i]) => [(i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length, -1])
                      }
                      className="min-h-[40px] min-w-[40px] px-3 inline-flex items-center justify-center rounded-sm border border-white/25 font-mono text-xs text-white hover:bg-white hover:text-[#111113] transition-colors"
                      aria-label="Previous lab photo"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setHeroSlide(([i]) => [(i + 1) % HERO_SLIDES.length, 1])
                      }
                      className="min-h-[40px] min-w-[40px] px-3 inline-flex items-center justify-center rounded-sm bg-[#FACC15] text-[#111113] font-mono text-xs font-semibold hover:bg-yellow-300 transition-colors"
                      aria-label="Next lab photo"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. LAB OUTPUT LEDGER */}
      <section className="bg-[#111113] text-[#FAF8F4] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
          {[
            { label: "Published Patents", value: String(siteData.research.patentsTable.length) },
            { label: "Funded Grant Pool", value: "₹11.5L" },
            { label: "Peak Annual QPS", value: "99.33" },
            { label: "Events, Wins & FDPs", value: "56+" },
          ].map((stat) => (
            <div key={stat.label} className="py-7 px-4 sm:px-6">
              <div className="font-display-dice text-2xl sm:text-3xl text-[#FACC15] tabular-nums">
                {stat.value}
              </div>
              <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.12em] text-zinc-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 03. SELECTED HARDWARE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
          <div className="space-y-2">
            <span className="inline-block bg-[#FACC15] text-[#111113] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
              01 · Selected Hardware
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Built in the DICE Lab
            </h2>
          </div>
          <Link
            to="/work"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-ink hover:underline"
          >
            <span>Inspect all {siteData.projects.length} prototypes & {siteData.fundedProjects.length} grants</span>
            <ForwardMark className="h-4 w-4" />
          </Link>
        </div>

        {/* Flagship Horizontal Prototype Feature */}
        {flagshipPrototype && (
          <div className="lab-reticle grid grid-cols-1 lg:grid-cols-12 rounded-sm border border-border bg-card overflow-hidden">
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto bg-muted overflow-hidden">
              <MediaRenderer
                src={flagshipPrototype.images[0]}
                alt={flagshipPrototype.title}
                width={800}
                height={500}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-border">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold uppercase px-2 py-0.5 bg-[#FACC15] text-[#111113]">
                    Flagship Build
                  </span>
                  {flagshipPrototype.sdgs.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-xs px-2 py-0.5 border border-border bg-secondary text-foreground"
                    >
                      SDG {s}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-foreground">
                  {flagshipPrototype.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {flagshipPrototype.description}
                </p>
              </div>
              <div>
                <Link
                  to={`/work/${getPrototypeSlug(flagshipPrototype.title)}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-border bg-background hover:bg-[#FACC15] hover:text-[#111113] hover:border-[#FACC15] px-4 text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                >
                  <span>Inspect {flagshipPrototype.title}</span>
                  <ForwardMark className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Secondary Hardware Pair */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryPrototypes.map((proj, idx) => (
            <Link
              key={`${proj.title}-${idx}`}
              to={`/work/${getPrototypeSlug(proj.title)}`}
              className="group rounded-sm border border-border bg-card overflow-hidden grid grid-cols-1 sm:grid-cols-12 hover:border-foreground/50 transition-colors"
            >
              <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-muted overflow-hidden">
                <MediaRenderer
                  src={proj.images[0]}
                  alt={proj.title}
                  width={480}
                  height={360}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-4 border-t sm:border-t-0 sm:border-l border-border">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[11px] font-semibold text-brand-ink">
                      BUILD 0{idx + 2}
                    </span>
                    {proj.sdgs.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[11px] px-1.5 py-0.5 bg-secondary text-foreground border border-border"
                      >
                        SDG {s}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-bold tracking-tight group-hover:text-brand-ink transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-foreground inline-flex items-center gap-1.5">
                  <span>View specifications</span>
                  <ForwardMark className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 04. INSIDE THE PHYSICAL LAB: CAUTION-FRAMED VIDEO BAY + 4 TRACKS */}
      <section className="bg-[#111113] text-[#FAF8F4]">
        <HazardBar
          height="heavy"
          label="DICE Workshop Floor"
          rightLabel="4 Curriculum Tracks"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Native 16:9 Lab Video Bay */}
            <div className="lg:col-span-6 space-y-3">
              <div className="lab-reticle rounded-sm border border-white/20 bg-black overflow-hidden">
                <div className="aspect-video w-full bg-black">
                  <MediaRenderer
                    src={CORE_MEDIA.showcaseVideo}
                    videoControls
                    videoAutoPlay
                    videoMuted
                    videoLoop
                    width={960}
                    height={540}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="px-4 py-2.5 bg-[#18181B] border-t border-white/15 flex items-center justify-between font-mono text-xs">
                  <span className="text-zinc-300">DICE_LAB_REEL.MP4</span>
                  <span className="text-[#FACC15] font-semibold">LAB WALKTHROUGH</span>
                </div>
              </div>
            </div>

            {/* Editorial Overview + Interactive Track Modules */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <span className="inline-block bg-[#DC2626] text-white px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
                  02 · What's For You
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  {HOME_COPY.introHeading}
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {HOME_COPY.introBody}
                </p>
              </div>

              <div className="border-y border-white/15 divide-y divide-white/15">
                {tracks.map((track, idx) => {
                  const Icon = TRACK_ICONS[track.type] || WorkshopToolIcon
                  const active = idx === activeTrack
                  return (
                    <div key={track.type}>
                      <button
                        type="button"
                        onClick={() => setActiveTrack(idx)}
                        aria-expanded={active}
                        className={`w-full min-h-[52px] text-left py-3.5 px-3 flex items-center justify-between gap-4 transition-colors ${
                          active ? "bg-white/5" : "hover:bg-white/[0.03]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-semibold text-[#FACC15]">
                            0{idx + 1}
                          </span>
                          <Icon className="h-4 w-4 text-[#F87171] shrink-0" />
                          <span className="font-semibold text-base text-white">
                            {track.name}
                          </span>
                        </div>
                        <span
                          className="font-mono text-sm font-bold text-[#FACC15]"
                          aria-hidden="true"
                        >
                          {active ? "-" : "+"}
                        </span>
                      </button>
                      {active && (
                        <div className="px-3 pb-4 pt-1 text-sm text-zinc-300 leading-relaxed">
                          {track.text}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. PARTNER INSTITUTIONS RAIL */}
      <section className="py-8 border-b border-border bg-secondary/45 overflow-hidden space-y-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            03 · Verified Hosts, Sponsors & Hackathon Venues
          </span>
          <button
            type="button"
            onClick={() => setMarqueePaused((p) => !p)}
            aria-pressed={marqueePaused}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-sm border border-border bg-card px-3 font-mono text-xs font-medium text-foreground hover:bg-secondary transition-colors"
          >
            {marqueePaused ? (
              <>
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                <span>Resume Ticker</span>
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>Pause Ticker</span>
              </>
            )}
          </button>
        </div>

        <LogoLoop
          logos={partnerItems}
          speed={marqueePaused ? 0 : 44}
          direction="left"
          gap={14}
          pauseOnHover
          fadeOut
          ariaLabel="Academic and Hackathon Partners"
        />
      </section>

      {/* 06. FIELD CHRONICLE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
          <div className="space-y-2">
            <span className="inline-block bg-[#111113] text-[#FACC15] border border-white/15 px-2.5 py-0.5 font-mono text-xs font-semibold tracking-[0.12em] uppercase">
              04 · Field Chronicle
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Workshops, Expos & Podium Wins
            </h2>
          </div>
          <Link
            to="/chronicle"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-ink hover:underline"
          >
            <span>Read complete archive (56 entries)</span>
            <ForwardMark className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Featured Dispatch */}
          <Link
            to={leadChronicle.to}
            className="group lab-reticle lg:col-span-5 rounded-sm border border-border bg-card overflow-hidden flex flex-col hover:border-foreground/50 transition-colors"
          >
            <div className="aspect-[16/10] bg-muted overflow-hidden">
              <MediaRenderer
                src={leadChronicle.image}
                alt={leadChronicle.title}
                width={640}
                height={400}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="bg-primary text-primary-foreground px-2 py-0.5 font-semibold uppercase">
                  {leadChronicle.tag}
                </span>
                <span className="text-muted-foreground">{leadChronicle.date}</span>
              </div>
              <h3 className="text-xl font-bold leading-snug group-hover:text-brand-ink transition-colors">
                {leadChronicle.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-4 leading-relaxed">
                {leadChronicle.excerpt}
              </p>
            </div>
          </Link>

          {/* Compact 3-Row Editorial Index */}
          <div className="lg:col-span-7 divide-y divide-border border-y border-border">
            {sideChronicles.map((item, idx) => (
              <Link
                key={idx}
                to={item.to}
                className="group py-5 flex flex-col sm:flex-row gap-4 sm:items-center hover:bg-secondary/50 px-3 -mx-3 rounded-sm transition-colors"
              >
                <div className="w-full sm:w-40 aspect-[16/10] rounded-sm overflow-hidden border border-border bg-muted shrink-0">
                  <MediaRenderer
                    src={item.image}
                    alt={item.title}
                    width={320}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="font-semibold uppercase text-brand-ink">
                      {item.tag}
                    </span>
                    <span className="text-muted-foreground">{item.date}</span>
                  </div>
                  <h3 className="font-bold text-base leading-snug group-hover:text-brand-ink transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* High-Visibility Active Intake Strip */}
        <div className="rounded-sm border border-border border-l-4 border-l-primary bg-card overflow-hidden">
          <div className="bg-secondary/60 border-b border-border px-6 py-2.5 flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="font-semibold text-foreground">
              Active Intake · Open Projects Desk
            </span>
            <span className="text-muted-foreground">Chitkara Campus</span>
          </div>
          <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <ParticipationNotice className="text-sm sm:text-base font-medium leading-relaxed max-w-3xl" />
            <a
              href={siteData.openProjectsApplyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0"
            >
              <Button className="min-h-[44px] rounded-sm bg-primary hover:bg-[#B91C1C] text-primary-foreground px-5 text-sm font-semibold">
                <span>Apply for Open Build Tracks</span>
                <ExternalLinkMark className="ml-2 h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* 07. FAQ */}
      <FaqSection />
    </Layout>
  )
}
