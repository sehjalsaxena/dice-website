interface PageHeaderProps {
  indexLabel: string
  title: string
  subtitle: string
  meta?: string
}

export function PageHeader({ indexLabel, title, subtitle, meta }: PageHeaderProps) {
  return (
    <section className="relative border-b border-border bg-secondary/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 sm:py-12">
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 mb-3 sm:mb-5">
          <span className="inline-flex items-center gap-2 bg-[#111113] text-[#FACC15] px-2.5 sm:px-3 py-1 font-mono text-[11px] sm:text-xs font-semibold tracking-[0.12em] uppercase border border-white/15">
            {indexLabel}
          </span>
          {meta && (
            <span className="font-mono text-[11px] sm:text-xs text-foreground border border-border bg-card px-2.5 sm:px-3 py-1">
              {meta}
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground max-w-4xl leading-[1.08]">
          {title}
        </h1>

        <p className="mt-2.5 sm:mt-4 max-w-2xl text-sm sm:text-lg text-muted-foreground leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  )
}
