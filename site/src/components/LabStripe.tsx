import { cn } from "cn"

interface HazardBarProps {
  className?: string
  height?: "thin" | "beam" | "heavy"
  label?: string
}

/** Architectural safety-yellow and charcoal fascia echoes the physical DICE Lab trim. */
export function HazardBar({ className, height = "thin", label }: HazardBarProps) {
  const barHeight =
    height === "heavy" ? "h-3.5" : height === "beam" ? "h-2.5" : "h-1.5"

  return (
    <div
      className={cn("relative w-full overflow-hidden", className)}
      aria-hidden={!label}
    >
      <div className={cn("w-full bg-hazard-stripe", barHeight)} />
      {label && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between py-1 bg-[#111113] text-[#FACC15] border-y border-black">
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
            {label}
          </span>
          <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-300">
            CUIET · CHITKARA
          </span>
        </div>
      )}
    </div>
  )
}
