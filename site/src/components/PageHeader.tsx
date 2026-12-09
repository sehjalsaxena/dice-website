import Particles from "@/components/Particles"
import BlurText from "@/components/BlurText"
import FadeContent from "@/components/FadeContent"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"

interface PageHeaderProps {
  eyebrow: string
  title: string
  subtitle: string
  badgeText?: string
}

export function PageHeader({ eyebrow, title, subtitle, badgeText }: PageHeaderProps) {
  const theme = useResolvedTheme()

  return (
    <section className="relative overflow-hidden border-b border-border/70 pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-65">
        <Particles
          particleCount={90}
          particleSpread={8}
          speed={0.08}
          particleColors={theme === "dark" ? ["#ef4444", "#ffffff", "#f97316"] : ["#dc2626", "#52525b", "#f43f5e"]}
          particleBaseSize={80}
          moveParticlesOnHover={false}
          alphaParticles
          connections={false}
          lightMode={theme === "light"}
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-red-600/8 via-transparent to-background pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-4">
        <FadeContent trigger="mount" duration={0.6}>
          <div className="flex items-center justify-center gap-2">
            <span className="inline-flex items-center rounded-full border border-red-500/35 bg-red-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-red-500">
              {eyebrow}
            </span>
            {badgeText && (
              <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-mono text-muted-foreground">
                {badgeText}
              </span>
            )}
          </div>
        </FadeContent>

        <div className="flex justify-center">
          <BlurText
            text={title}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight justify-center"
            animateBy="words"
            delay={70}
            trigger="load"
          />
        </div>

        <FadeContent trigger="mount" delay={0.15} duration={0.7}>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        </FadeContent>
      </div>
    </section>
  )
}
