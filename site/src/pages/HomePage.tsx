import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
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
import BorderGlow from "@/components/BorderGlow"
import Carousel from "@/components/Carousel"
import CountUp from "@/components/CountUp"
import DotGrid from "@/components/DotGrid"
import FadeContent from "@/components/FadeContent"
import LogoLoop from "@/components/LogoLoop"
import Particles from "@/components/Particles"
import RotatingText from "@/components/RotatingText"
import ScrollVelocity from "@/components/ScrollVelocity"
import SplitText from "@/components/SplitText"
import SpotlightCard from "@/components/SpotlightCard"
import StarBorder from "@/components/StarBorder"
import TiltedCard from "@/components/TiltedCard"
import { Layout } from "@/components/Layout"
import { FaqSection } from "@/components/FaqSection"
import { MediaRenderer } from "@/components/MediaRenderer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import {
  CORE_MEDIA,
  HERO_SLIDES,
  HOME_COPY,
  PARTNER_INSTITUTIONS,
  resolveMediaUrl,
  siteData,
  type EventItem,
} from "@/data/diceData"

const WHAT_FOR_YOU_ICONS = {
  workshop: Wrench,
  codathon: Code2,
  hackathon: Terminal,
  seminar: Presentation,
}

export function HomePage() {
  const theme = useResolvedTheme()
  const [heroIdx, setHeroIdx] = useState(0)
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  const featuredEventItems = siteData.events.slice(0, 8).map((ev) => ({
    id: ev.id,
    title: ev.title.trim(),
    description: `${ev.date} — ${ev.content.trim().slice(0, 115)}...`,
    image: resolveMediaUrl(ev.images[0]),
    alt: ev.title.trim(),
  }))

  const institutionLogoItems = PARTNER_INSTITUTIONS.map((inst) => ({
    node: (
      <div className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/80 px-4 py-2 text-sm font-medium whitespace-nowrap shadow-xs">
        <GraduationCap className="h-4 w-4 text-red-500 shrink-0" />
        <span className="font-semibold">{inst.name}</span>
        <span className="text-[11px] font-mono text-muted-foreground border-l border-border pl-2">
          {inst.tag}
        </span>
      </div>
    ),
    title: `${inst.name} — ${inst.tag}`,
  }))

  return (
    <Layout showJoinButton>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-16 bg-zinc-950 text-white">
        {/* Background Photo Crossfade */}
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.map((src, idx) => (
            <img
              key={src}
              src={resolveMediaUrl(src)}
              alt={`DICE showcase ${idx + 1}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                idx === heroIdx ? "opacity-40" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/75 via-zinc-950/65 to-background" />
        </div>

        {/* Interactive DotGrid Layer */}
        <div className="absolute inset-0 z-0 pointer-events-auto opacity-55">
          <DotGrid
            dotSize={3}
            gap={26}
            baseColor="#3f3f46"
            activeColor="#ef4444"
            proximity={130}
            shockRadius={220}
            glow={0.9}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-16 sm:py-24 flex flex-col items-center text-center">
          <FadeContent trigger="mount" duration={0.6}>
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-4 py-1.5 mb-8">
              <Cpu className="h-3.5 w-3.5 text-red-400" />
              <span className="text-xs font-medium text-zinc-300">Chitkara University</span>
              <span className="text-zinc-600">•</span>
              <RotatingText
                texts={[
                  "IoT & Embedded Systems",
                  "Electric Mobility & EVs",
                  "AI & Computer Vision",
                  "Autonomous Robotics & Drones",
                  "Research & 20+ Patents",
                ]}
                effect="slide"
                rotationInterval={2400}
                mainClassName="text-xs font-semibold text-red-400"
              />
            </div>
          </FadeContent>

          <SplitText
            text={HOME_COPY.heroTitle}
            tag="h1"
            trigger="load"
            effect="rise"
            splitType="chars"
            delay={70}
            duration={0.9}
            className="text-6xl sm:text-8xl md:text-9xl font-black tracking-[0.22em] text-white drop-shadow-[0_10px_35px_rgba(220,38,38,0.35)]"
          />

          <div className="mt-4 flex justify-center">
            <BlurText
              text={HOME_COPY.heroSubtitle}
              animateBy="words"
              trigger="load"
              delay={55}
              className="text-sm sm:text-lg md:text-xl font-semibold tracking-[0.18em] text-zinc-200 uppercase justify-center"
            />
          </div>

          <FadeContent trigger="mount" delay={0.25} duration={0.7}>
            <p className="mt-4 text-sm sm:text-base text-zinc-300">
              {HOME_COPY.deanText.split(":")[0]}:{" "}
              <span className="font-semibold text-white">
                Dr. Rajneesh Talwaar
              </span>
            </p>
          </FadeContent>

          <FadeContent trigger="mount" delay={0.35} duration={0.7}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link to="/projects">
                <StarBorder
                  as="div"
                  theme="dark"
                  color="#ef4444"
                  trailColor="#fb923c"
                  backgroundColor="#dc2626"
                  textColor="#ffffff"
                  radius={14}
                  className="font-semibold text-sm sm:text-base shadow-xl shadow-red-600/30"
                >
                  <span>Explore Prototypes</span>
                  <ArrowRight className="h-4 w-4" />
                </StarBorder>
              </Link>
              <Link to="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-7 rounded-xl border-white/25 bg-white/10 text-white hover:bg-white hover:text-zinc-950 backdrop-blur-md"
                >
                  Know More
                </Button>
              </Link>
            </div>
          </FadeContent>

          {/* Hero slide dots + Chitkara badge */}
          <div className="mt-12 w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
            <a
              href="https://www.chitkara.edu.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl bg-white/90 px-3 py-1.5 hover:bg-white transition-colors"
            >
              <img
                src={resolveMediaUrl(CORE_MEDIA.chitkaraLogo)}
                alt="Chitkara University Logo"
                className="h-9 w-auto"
              />
            </a>

            <div className="flex items-center gap-1.5" aria-label="Hero slideshow progress">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setHeroIdx(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === heroIdx
                      ? "w-7 bg-red-500"
                      : "w-1.5 bg-white/30 hover:bg-white/60"
                  }`}
                  aria-label={`View hero slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. TELEMETRY IMPACT METRICS STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 relative z-20">
        <AnimatedContent distance={24} duration={0.6}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {[
              { label: "Published Patents", value: 20, suffix: "", decimals: 0 },
              { label: "SIH '25 Participants", value: 1800, suffix: "+", decimals: 0 },
              { label: "Peak Annual QPS", value: 99.33, suffix: "", decimals: 2 },
              { label: "Grant Funding (₹ Lakhs)", value: 11.5, suffix: "L", decimals: 1 },
              { label: "Competition Wins", value: 19, suffix: "+", decimals: 0 },
              { label: "Documented Events", value: 20, suffix: "", decimals: 0 },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-card/90 backdrop-blur-md p-4 text-center shadow-sm"
              >
                <div className="text-2xl sm:text-3xl font-bold font-mono text-red-500 tabular-nums">
                  <CountUp
                    to={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                    separator=","
                    duration={1.6}
                  />
                </div>
                <p className="mt-1 text-xs font-medium text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </AnimatedContent>
      </section>

      {/* 3. PARTNER & ECOSYSTEM MARQUEE */}
      <section className="py-10 border-b border-border/50 mt-8">
        <LogoLoop
          logos={institutionLogoItems}
          speed={55}
          direction="left"
          gap={20}
          pauseOnHover
          fadeOut
          ariaLabel="Institutions and Hackathon Partners"
        />
      </section>

      {/* 4. ENGINEERING ADVENTURES INTRO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <AnimatedContent distance={35} direction="horizontal" reverse duration={0.7}>
              <TiltedCard
                imageSrc={resolveMediaUrl(CORE_MEDIA.introIllustration)}
                altText="Engineering Adventures at DICE"
                containerHeight={380}
                containerWidth="100%"
                imageHeight={380}
                imageWidth={380}
                rotateAmplitude={10}
                scaleOnHover={1.03}
                radius={24}
                showTooltip
                captionText="DICE Innovation Playground"
                className="max-w-full"
              />
            </AnimatedContent>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <AnimatedContent distance={30} duration={0.65}>
              <Badge variant="outline" className="border-red-500/40 text-red-500">
                Hands-on Engineering Lab
              </Badge>
              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                {HOME_COPY.introHeading}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
                {HOME_COPY.introBody}
              </p>
              <div className="pt-4 flex flex-wrap gap-3">
                <Link to="/about">
                  <Button className="bg-red-600 hover:bg-red-700 text-white rounded-xl h-11 px-6">
                    Know More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/Funding">
                  <Button variant="outline" className="rounded-xl h-11 px-6">
                    View Funded Projects
                  </Button>
                </Link>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* 5. EVENTS HIGHLIGHT CAROUSEL & ALL EVENTS ACCESS */}
      <section className="py-20 bg-card/35 border-y border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500">
                Recent Activities
              </span>
              <BlurText
                text="Events & Technical Workshops"
                className="text-3xl sm:text-4xl font-bold tracking-tight"
                animateBy="words"
                delay={60}
              />
              <p className="text-muted-foreground max-w-2xl">
                Webinars, reverse engineering labs, Arduino bootcamps, and innovation expos across Chitkara University.
              </p>
            </div>
            <Link to="/event">
              <Button variant="outline" className="rounded-xl">
                View All 20 Events <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <Carousel
                items={featuredEventItems}
                baseWidth={420}
                aspectRatio={4 / 3}
                effect="tilt"
                autoplay
                autoplayDelay={4200}
                pauseOnHover
                loop
                theme={theme}
                arrows
                indicator="dots"
              />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {siteData.events.slice(0, 4).map((ev) => (
                <SpotlightCard
                  key={ev.id}
                  theme={theme}
                  spotlightColor="rgba(239, 68, 68, 0.22)"
                  className="p-5 rounded-2xl border border-border/80 flex flex-col justify-between gap-4 cursor-pointer"
                  onClick={() => setSelectedEvent(ev)}
                >
                  <div className="space-y-3">
                    <div className="aspect-[16/10] rounded-xl overflow-hidden bg-muted">
                      <MediaRenderer
                        src={ev.images[0]}
                        alt={ev.title.trim()}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono text-red-500">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{ev.date}</span>
                    </div>
                    <h3 className="font-semibold text-base leading-snug line-clamp-2">
                      {ev.title.trim()}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                      {ev.content.trim()}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-red-500 inline-flex items-center gap-1">
                    Read Full Report <ArrowRight className="h-3 w-3" />
                  </span>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHAT'S FOR YOU...? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500">
            Student Growth Tracks
          </span>
          <div className="flex justify-center">
            <BlurText
              text="What's for You...?"
              className="text-3xl sm:text-4xl font-bold tracking-tight justify-center"
              animateBy="words"
              delay={60}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {siteData.whatsForYou.flat().map((item) => {
              const Icon = WHAT_FOR_YOU_ICONS[item.type] || Wrench
              return (
                <SpotlightCard
                  key={item.type}
                  theme={theme}
                  spotlightColor="rgba(220, 38, 38, 0.2)"
                  className="p-6 rounded-2xl border border-border/80"
                >
                  <div className="h-11 w-11 rounded-xl bg-red-500/12 border border-red-500/25 flex items-center justify-center text-red-500 mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.text}
                  </p>
                </SpotlightCard>
              )
            })}
          </div>

          <div className="lg:col-span-5">
            <BorderGlow
              borderRadius={24}
              backgroundColor={theme === "dark" ? "#111115" : "#ffffff"}
              glowColor="0 84 60"
              colors={["#ef4444", "#f97316", "#ec4899"]}
              className="p-3"
            >
              <img
                src={resolveMediaUrl(CORE_MEDIA.whatsForYouIllustration)}
                alt="What's for you at DICE"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </BorderGlow>
          </div>
        </div>
      </section>

      {/* 7. KINETIC SCROLL VELOCITY TICKER */}
      <section className="py-6 border-y border-border/60 bg-card/40 overflow-hidden">
        <ScrollVelocity
          texts={[
            "WORKSHOPS • CODATHONS • HACKATHONS • PATENTS •",
            "ELECTRIC VEHICLES • IOT • DRONES • AI & ROBOTICS •",
          ]}
          velocity={48}
          className="text-2xl sm:text-4xl font-black tracking-wider text-foreground/80"
        />
      </section>

      {/* 8. D-I-C-E VERTICAL PILLARS VIDEO SHOWCASE */}
      <section className="relative overflow-hidden py-20 bg-zinc-950 text-white">
        <div className="absolute inset-0 opacity-60 pointer-events-none">
          <Particles
            particleCount={110}
            particleSpread={9}
            speed={0.07}
            particleColors={["#ef4444", "#f97316", "#ffffff"]}
            particleBaseSize={70}
            connections
            connectionDistance={120}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-around gap-10">
          <div className="hidden lg:flex flex-col items-center gap-4">
            <div className="w-1 h-24 rounded-full bg-red-600" />
            {["D", "I", "C", "E"].map((ch) => (
              <span key={ch} className="text-7xl font-black tracking-tight text-white/90">
                {ch}
              </span>
            ))}
            <div className="w-1 h-24 rounded-full bg-red-600" />
          </div>

          <div className="flex flex-col items-center gap-4">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-red-400">
              DICE In Action
            </span>
            <div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-red-600/20 bg-black">
              <MediaRenderer
                src={CORE_MEDIA.showcaseVideo}
                videoControls
                videoAutoPlay
                videoMuted
                videoLoop
                className="h-[480px] sm:h-[580px] w-auto object-contain"
              />
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-center gap-4">
            <div className="w-1 h-24 rounded-full bg-red-600" />
            {["D", "I", "C", "E"].map((ch) => (
              <span key={ch} className="text-7xl font-black tracking-tight text-white/90">
                {ch}
              </span>
            ))}
            <div className="w-1 h-24 rounded-full bg-red-600" />
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <FaqSection />

      {/* Event Full-Story Dialog */}
      <Dialog open={Boolean(selectedEvent)} onOpenChange={() => setSelectedEvent(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {selectedEvent && (
            <>
              <DialogHeader>
                <div className="text-xs font-mono text-red-500">{selectedEvent.date}</div>
                <DialogTitle className="text-2xl">{selectedEvent.title.trim()}</DialogTitle>
                <DialogDescription className="text-sm leading-relaxed pt-2 text-foreground/85 whitespace-pre-line">
                  {selectedEvent.content.trim()}
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {selectedEvent.images.map((img, i) => (
                  <div key={i} className="aspect-[16/10] rounded-xl overflow-hidden bg-muted">
                    <MediaRenderer
                      src={img}
                      alt={`${selectedEvent.title} image ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  )
}
