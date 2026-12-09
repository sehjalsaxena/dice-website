import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Code2,
  Cpu,
  GraduationCap,
  Presentation,
  Terminal,
  Wrench,
} from "lucide-react"
import AnimatedContent from "@/components/AnimatedContent"
import BlurText from "@/components/BlurText"
import CountUp from "@/components/CountUp"
import LogoLoop from "@/components/LogoLoop"
import SplitText from "@/components/SplitText"
import { Layout } from "@/components/Layout"
import { FaqSection } from "@/components/FaqSection"
import { MediaRenderer } from "@/components/MediaRenderer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  CONTACT_INFO,
  CORE_MEDIA,
  HERO_SLIDES,
  HOME_COPY,
  PARTNER_INSTITUTIONS,
  resolveMediaUrl,
  siteData,
} from "@/data/diceData"

const TRACK_ICONS = {
  workshop: Wrench,
  codathon: Code2,
  hackathon: Terminal,
  seminar: Presentation,
}

export function HomePage() {
  const [heroIdx, setHeroIdx] = useState(0)
  const [activeTrack, setActiveTrack] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const tracks = siteData.whatsForYou.flat()
  const featuredPrototypes = siteData.projects.slice(0, 3)
  const featuredChronicle = [
    {
      tag: "Event",
      date: siteData.events[0].date,
      title: siteData.events[0].title.trim(),
      excerpt: siteData.events[0].content.trim(),
      image: siteData.events[0].images[0],
      to: "/event",
    },
    {
      tag: "Competition",
      date: siteData.competitions[0].date,
      title: siteData.competitions[0].name,
      excerpt: siteData.competitions[0].participation,
      image: siteData.competitions[0].images[0],
      to: "/competitions",
    },
    {
      tag: "Industrial Visit",
      date: siteData.industrialVisits[0].date,
      title: siteData.industrialVisits[0].title,
      excerpt: siteData.industrialVisits[0].content,
      image: siteData.industrialVisits[0].image_url,
      to: "/national",
    },
    {
      tag: "Event",
      date: siteData.events[2].date,
      title: siteData.events[2].title.trim(),
      excerpt: siteData.events[2].content.trim(),
      image: siteData.events[2].images[0],
      to: "/event",
    },
  ]

  const logoItems = PARTNER_INSTITUTIONS.map((inst) => ({
    node: (
      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium whitespace-nowrap">
        <GraduationCap className="h-3.5 w-3.5 text-red-600 shrink-0" />
        <span className="font-semibold text-foreground">{inst.name}</span>
        <span className="font-mono text-[11px] text-muted-foreground border-l border-border pl-2">
          {inst.tag}
        </span>
      </div>
    ),
    title: `${inst.name} — ${inst.tag}`,
  }))

  return (
    <Layout>
      {/* 01. ASYMMETRIC ARCHITECTURAL HERO */}
      <section className="relative border-b border-border bg-drafting-grid overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5">
                <Cpu className="h-3.5 w-3.5 text-red-600" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Chitkara University • DICE
                </span>
              </div>

              <div className="space-y-3">
                <SplitText
                  text="Where Disciplines Converge."
                  tag="h1"
                  trigger="load"
                  effect="rise"
                  splitType="words"
                  textAlign="left"
                  delay={60}
                  duration={0.8}
                  className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06]"
                />
                <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-red-600 font-semibold pt-1">
                  {HOME_COPY.heroSubtitle}
                </p>
              </div>

              <p className="max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
                An interdisciplinary engineering lab where students build electric vehicles, autonomous drones, assistive IoT systems, national hackathon wins, and published patents under{" "}
                <span className="font-semibold text-foreground">
                  Dr. Rajneesh Talwaar
                </span>
                .
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/work">
                  <Button size="lg" className="rounded-full bg-red-600 hover:bg-red-700 text-white px-7 h-11">
                    Explore Prototypes & Grants
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/chronicle">
                  <Button size="lg" variant="outline" className="rounded-full px-6 h-11">
                    Field Chronicle
                  </Button>
                </Link>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-5 border-t border-border/80">
                <a
                  href={CONTACT_INFO.universityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-white px-3 py-1.5 hover:border-red-500/40 transition-colors"
                >
                  <img
                    src={resolveMediaUrl(CORE_MEDIA.chitkaraLogo)}
                    alt="Chitkara University"
                    className="h-7 w-auto"
                  />
                </a>
                <div className="text-xs text-muted-foreground">
                  <div className="font-semibold text-foreground">NEP 2020 Aligned</div>
                  <div>Vocational & Cross-Disciplinary Innovation</div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Living Dossier Deck */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-border bg-card p-3 shadow-sm">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
                  {HERO_SLIDES.map((src, idx) => (
                    <img
                      key={src}
                      src={resolveMediaUrl(src)}
                      alt={`DICE campus innovation ${idx + 1}`}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                        idx === heroIdx ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4 flex items-end justify-between text-white">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-red-400">
                        DICE Archive
                      </span>
                      <p className="text-xs font-medium">
                        Lab Highlights & Prototypes
                      </p>
                    </div>
                    <span className="font-mono text-xs tabular-nums bg-black/50 px-2.5 py-1 rounded-full">
                      {String(heroIdx + 1).padStart(2, "0")} / {HERO_SLIDES.length}
                    </span>
                  </div>
                </div>

                {/* Minimal index switcher */}
                <div className="grid grid-cols-10 gap-1.5 pt-3">
                  {HERO_SLIDES.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setHeroIdx(idx)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === heroIdx
                          ? "bg-red-600"
                          : "bg-border hover:bg-muted-foreground/50"
                      }`}
                      aria-label={`Show hero frame ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. METRICS LEDGER */}
      <section className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border">
          {[
            { label: "Published Patents", value: 20, decimals: 0, prefix: "", suffix: "" },
            { label: "Grant Funding", value: 11.5, decimals: 1, prefix: "₹", suffix: "L" },
            { label: "Peak Annual QPS", value: 99.33, decimals: 2, prefix: "", suffix: "" },
            { label: "Events, Wins & FDPs", value: 56, decimals: 0, prefix: "", suffix: "+" },
          ].map((stat) => (
            <div key={stat.label} className="py-8 px-4 sm:px-8 text-center md:text-left">
              <div className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-foreground tabular-nums">
                <CountUp
                  to={stat.value}
                  decimals={stat.decimals}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  duration={1.5}
                />
              </div>
              <p className="mt-1 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 03. SELECTED PROTOTYPES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-red-600">
              01 / Selected Hardware
            </span>
            <BlurText
              text="Built in the DICE Lab"
              animateBy="words"
              delay={55}
              className="text-3xl sm:text-4xl font-bold tracking-tight"
            />
          </div>
          <Link
            to="/work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:underline"
          >
            <span>View all 9 prototypes & 4 grants</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPrototypes.map((proj, idx) => (
            <AnimatedContent key={`${proj.title}-${idx}`} distance={20} duration={0.5} delay={idx * 0.06}>
              <Link
                to="/work"
                className="group block rounded-2xl border border-border bg-card overflow-hidden hover:border-red-500/50 transition-colors h-full"
              >
                <div className="aspect-[16/10] bg-muted overflow-hidden">
                  <MediaRenderer
                    src={proj.images[0]}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.sdgs.map((s) => (
                      <Badge key={s} variant="secondary" className="font-mono text-[10px]">
                        SDG {s}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="text-lg font-bold group-hover:text-red-600 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              </Link>
            </AnimatedContent>
          ))}
        </div>
      </section>

      {/* 04. INSIDE THE LAB: VIDEO REEL & 4 FOCUS TRACKS */}
      <section className="border-y border-border bg-card/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Cinema Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="rounded-3xl border border-border bg-zinc-950 p-3 shadow-md max-w-sm w-full">
                <div className="rounded-2xl overflow-hidden bg-black">
                  <MediaRenderer
                    src={CORE_MEDIA.showcaseVideo}
                    videoControls
                    videoAutoPlay
                    videoMuted
                    videoLoop
                    className="w-full h-[460px] object-contain"
                  />
                </div>
                <div className="px-2 pt-3 pb-1 flex items-center justify-between text-xs text-zinc-400 font-mono">
                  <span>DICE_LAB_REEL.MP4</span>
                  <span className="text-red-400">● LAB VIEW</span>
                </div>
              </div>
            </div>

            {/* Editorial Manifesto + 4 Tracks */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-red-600">
                  02 / What's For You
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  {HOME_COPY.introHeading}
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {HOME_COPY.introBody}
                </p>
              </div>

              <div className="divide-y divide-border border-y border-border">
                {tracks.map((track, idx) => {
                  const Icon = TRACK_ICONS[track.type] || Wrench
                  const active = idx === activeTrack
                  return (
                    <button
                      key={track.type}
                      type="button"
                      onClick={() => setActiveTrack(idx)}
                      className="w-full text-left py-4 flex items-start gap-4 transition-colors hover:bg-muted/40 px-2 rounded-lg cursor-pointer"
                    >
                      <span className="font-mono text-xs font-semibold text-red-600 pt-1">
                        0{idx + 1}
                      </span>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-base flex items-center gap-2">
                            <Icon className="h-4 w-4 text-red-600" />
                            {track.name}
                          </span>
                          <span className="font-mono text-xs text-muted-foreground">
                            {active ? "—" : "+"}
                          </span>
                        </div>
                        {active && (
                          <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                            {track.text}
                          </p>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. ECOSYSTEM MARQUEE */}
      <section className="py-10 border-b border-border overflow-hidden">
        <LogoLoop
          logos={logoItems}
          speed={48}
          direction="left"
          gap={18}
          pauseOnHover
          fadeOut
          ariaLabel="Academic and Hackathon Partners"
        />
      </section>

      {/* 06. RECENT FIELD CHRONICLE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-red-600">
              03 / Field Chronicle
            </span>
            <BlurText
              text="Latest Workshops, Expos & Wins"
              animateBy="words"
              delay={55}
              className="text-3xl sm:text-4xl font-bold tracking-tight"
            />
          </div>
          <Link
            to="/chronicle"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:underline"
          >
            <span>Open complete archive (56 entries)</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredChronicle.map((item, idx) => (
            <Link
              key={idx}
              to={item.to}
              className="group rounded-2xl border border-border bg-card overflow-hidden flex flex-col justify-between hover:border-red-500/50 transition-colors"
            >
              <div>
                <div className="aspect-[16/10] bg-muted overflow-hidden">
                  <MediaRenderer
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-red-600 font-semibold uppercase">{item.tag}</span>
                    <span className="text-muted-foreground inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="font-semibold text-base leading-snug line-clamp-2 group-hover:text-red-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-4 pb-4 text-xs font-semibold text-red-600 inline-flex items-center gap-1">
                <span>Read entry</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>

        {/* Upcoming Notice */}
        <div className="rounded-2xl border border-border bg-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-red-600">
              Upcoming Build Tracks
            </span>
            <p className="text-sm sm:text-base font-medium">
              {CONTACT_INFO.upcomingEventsNotice}
            </p>
          </div>
          <a
            href={siteData.openProjectsApplyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0"
          >
            <Button className="rounded-full bg-red-600 hover:bg-red-700 text-white">
              Apply for Open Projects
              <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </Button>
          </a>
        </div>
      </section>

      {/* 07. FAQ */}
      <FaqSection />
    </Layout>
  )
}
