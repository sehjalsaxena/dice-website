import { HazardBar } from "@/components/LabStripe"

interface PageHeaderProps {
  indexLabel: string
  title: string
  subtitle: string
  meta?: string
}

export function PageHeader({ indexLabel, title, subtitle, meta }: PageHeaderProps) {
  return (
    <section className="relative border-b border-border bg-secondary/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="border-l-2 border-[#FACC15] pl-4 sm:pl-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 bg-[#111113] text-[#FACC15] px-3 py-1 font-display-dice text-[11px] tracking-[0.14em] uppercase border border-white/15">
              {indexLabel}
            </span>
            {meta && (
              <span className="font-mono text-xs text-foreground border border-border bg-card px-3 py-1">
                {meta}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground max-w-4xl leading-[1.08]">
            {title}
          </h1>

          <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>
      <HazardBar height="thin" />
    </section>
  )
}
