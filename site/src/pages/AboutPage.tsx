import { useEffect, useState } from "react"
import AnimatedContent from "@/components/AnimatedContent"
import BlurText from "@/components/BlurText"
import BorderGlow from "@/components/BorderGlow"
import FadeContent from "@/components/FadeContent"
import Particles from "@/components/Particles"
import ProfileCard from "@/components/ProfileCard"
import { Layout } from "@/components/Layout"
import { FaqSection } from "@/components/FaqSection"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import { CORE_MEDIA, HOME_COPY, resolveMediaUrl, siteData } from "@/data/diceData"

export function AboutPage() {
  const theme = useResolvedTheme()
  const [slideIdx, setSlideIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % siteData.aboutSliderImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const openLinkedIn = (url?: string) => {
    if (url) window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <Layout>
      {/* Hero Banner Slider */}
      <section className="relative h-[480px] sm:h-[540px] flex items-center justify-center overflow-hidden pt-16 bg-zinc-950 text-white">
        {siteData.aboutSliderImages.map((img, idx) => (
          <img
            key={img}
            src={resolveMediaUrl(img)}
            alt={`DICE community ${idx + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              idx === slideIdx ? "opacity-45" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 opacity-50 pointer-events-none">
          <Particles
            particleCount={80}
            particleSpread={8}
            speed={0.07}
            particleColors={["#ef4444", "#ffffff"]}
            particleBaseSize={65}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-background" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-5">
          <FadeContent trigger="mount" duration={0.6}>
            <span className="inline-flex items-center rounded-full border border-red-500/40 bg-red-500/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-red-400">
              About DICE
            </span>
          </FadeContent>
          <div className="flex justify-center">
            <BlurText
              text={HOME_COPY.aboutHeroTitle}
              animateBy="words"
              trigger="load"
              delay={65}
              className="text-4xl sm:text-6xl font-bold tracking-tight justify-center text-white"
            />
          </div>
          <FadeContent trigger="mount" delay={0.2}>
            <p className="text-lg sm:text-2xl text-zinc-200 font-medium">
              {HOME_COPY.aboutHeroSubtitle}
            </p>
          </FadeContent>
        </div>
      </section>

      {/* Who We Are */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <AnimatedContent distance={30} duration={0.65}>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500">
                NEP 2020 Aligned
              </span>
              <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight">
                {HOME_COPY.whoWeAreHeading}
              </h2>
              <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
                {HOME_COPY.whoWeAreBody}
              </p>
            </AnimatedContent>
          </div>

          <div className="lg:col-span-5">
            <AnimatedContent distance={30} duration={0.65} delay={0.1}>
              <BorderGlow
                borderRadius={24}
                backgroundColor={theme === "dark" ? "#141418" : "#ffffff"}
                glowColor="0 84 60"
                colors={["#ef4444", "#f97316", "#f43f5e"]}
                className="p-10"
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <img
                    src={resolveMediaUrl(CORE_MEDIA.diceLogo)}
                    alt="DICE Logo"
                    className="w-64 h-auto object-contain dark:brightness-110"
                  />
                  <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    Chitkara University • Punjab
                  </p>
                </div>
              </BorderGlow>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* Our Esteemed Staff */}
      <section className="py-20 bg-card/35 border-y border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500">
              Leadership & Faculty
            </span>
            <div className="flex justify-center">
              <BlurText
                text="Our Esteemed Staff"
                className="text-3xl sm:text-5xl font-bold tracking-tight justify-center"
                animateBy="words"
                delay={60}
              />
            </div>
          </div>

          {/* Dean / Founder Featured Card */}
          <div className="flex justify-center">
            <AnimatedContent distance={25} duration={0.6}>
              <ProfileCard
                avatarUrl={resolveMediaUrl(siteData.staff.founder.image)}
                miniAvatarUrl={resolveMediaUrl(siteData.staff.founder.image)}
                name={siteData.staff.founder.name}
                title={siteData.staff.founder.designations.join(" • ")}
                handle="rajneeshtalwar"
                status="Dean DICE"
                statusColor="#ef4444"
                contactText="LinkedIn"
                onContactClick={() => openLinkedIn(siteData.staff.founder.linkedin)}
                theme={theme}
                backdropColor="#1f1215"
                enableTilt
                tiltStrength={0.65}
              />
            </AnimatedContent>
          </div>

          {/* 4 Faculty Members */}
          <div className="flex flex-wrap justify-center gap-8">
            {siteData.staff.members.map((member, idx) => (
              <AnimatedContent key={member.name} distance={25} duration={0.6} delay={idx * 0.08}>
                <ProfileCard
                  avatarUrl={resolveMediaUrl(member.image)}
                  miniAvatarUrl={resolveMediaUrl(member.image)}
                  name={member.name}
                  title={member.roles.join(" • ")}
                  handle={member.name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 14)}
                  status={member.roles[0]}
                  statusColor="#22c55e"
                  contactText={member.linkedin ? "LinkedIn" : undefined}
                  onContactClick={() => openLinkedIn(member.linkedin)}
                  theme={theme}
                  backdropColor="#18181f"
                  enableTilt
                  tiltStrength={0.55}
                />
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
    </Layout>
  )
}
