import BlurText from "@/components/BlurText"

interface PageHeaderProps {
  indexLabel: string
  title: string
  subtitle: string
  meta?: string
}

export function PageHeader({ indexLabel, title, subtitle, meta }: PageHeaderProps) {
  return (
    <section className="relative border-b border-border bg-drafting-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-red-600">
            {indexLabel}
          </span>
          {meta && (
            <span className="font-mono text-xs text-muted-foreground rounded-full border border-border bg-card px-3 py-1">
              {meta}
            </span>
          )}
        </div>

        <BlurText
          text={title}
          animateBy="words"
          trigger="load"
          delay={55}
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight"
        />

        <p className="mt-4 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  )
}
