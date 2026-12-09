import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"

interface DiceLabLoaderProps {
  open: boolean
  onFinish: () => void
  manualTrigger?: boolean
}

const STAGES = [
  "BENCH // CHITKARA DICE LAB",
  "SYS // IOT & EV HARDWARE",
  "ARCHIVE // PATENTS & FIELD LOGS",
  "STATUS // LAB ONLINE",
]

const LETTERS = ["D", "I", "C", "E"]
const SCALE_TICKS = [0, 25, 50, 75, 100]

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function DiceLabOverlay({
  onFinish,
  manualTrigger,
}: {
  onFinish: () => void
  manualTrigger: boolean
}) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)
  const [reducedMotion] = useState<boolean>(prefersReducedMotion)

  useEffect(() => {
    if (reducedMotion && !manualTrigger) {
      const id = window.setTimeout(onFinish, 0)
      return () => clearTimeout(id)
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onFinish()
      }
    }
    window.addEventListener("keydown", handleKey)

    const start = performance.now()
    const totalMs = reducedMotion ? 900 : 2150
    let rafId = 0
    let exitTimeout = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const ratio = Math.min(1, elapsed / totalMs)
      const eased =
        ratio < 0.7
          ? Math.round((ratio / 0.7) * 78)
          : Math.round(78 + ((ratio - 0.7) / 0.3) * 22)
      setProgress(Math.min(100, eased))

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setExiting(true)
        exitTimeout = window.setTimeout(onFinish, reducedMotion ? 150 : 480)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(exitTimeout)
      window.removeEventListener("keydown", handleKey)
    }
  }, [onFinish, reducedMotion, manualTrigger])

  const stageLabel =
    progress < 30
      ? STAGES[0]
      : progress < 65
        ? STAGES[1]
        : progress < 92
          ? STAGES[2]
          : STAGES[3]

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="DICE Lab introduction animation"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0D0D10] text-[#FAF8F4] select-none overflow-hidden"
    >
      {/* Top Lab Caution Fascia Curtain */}
      <motion.div
        animate={exiting ? { y: "-100%" } : { y: 0 }}
        transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
        className="w-full shrink-0 border-b border-white/10"
      >
        <div className="h-3.5 w-full bg-hazard-stripe" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2.5 w-2.5 bg-[#FACC15]" aria-hidden="true" />
            <span className="font-mono text-xs tracking-[0.18em] text-[#D4D4D8] uppercase">
              Chitkara University · CUIET DICE
            </span>
          </div>
          <button
            type="button"
            onClick={onFinish}
            className="min-h-[44px] min-w-[44px] px-4 inline-flex items-center justify-center border border-white/25 bg-[#16161B] hover:bg-[#FACC15] hover:text-[#111113] hover:border-[#FACC15] text-[#FAF8F4] font-mono text-xs uppercase tracking-[0.14em] transition-colors"
            aria-label="Skip lab intro animation"
          >
            Skip Intro
          </button>
        </div>
      </motion.div>

      {/* Center Stage: Fiducial Corner Framing + DICE Michroma Wordmark + Red Isometric Cube Draft */}
      <motion.div
        animate={exiting ? { opacity: 0, scale: 0.98 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.28 }}
        className="relative flex-1 flex items-center justify-center px-4 sm:px-8"
      >
        <div className="w-full max-w-4xl border border-white/10 bg-[#121216] p-6 sm:p-10 lab-reticle">
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-zinc-400 pb-6 border-b border-white/10 mb-8 uppercase">
            <span>UNIT // DICE-CUIET</span>
            <span className="text-[#FACC15]">NEP-2020 LAB</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 md:gap-10">
            <div className="space-y-4">
              <div
                className="flex items-baseline gap-3 sm:gap-5 font-display-dice leading-none"
                aria-label="DICE"
              >
                {LETTERS.map((char, idx) => (
                  <motion.span
                    key={char}
                    initial={
                      reducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 24, letterSpacing: "0.02em" }
                    }
                    animate={{ opacity: 1, y: 0, letterSpacing: "0.14em" }}
                    transition={{
                      delay: reducedMotion ? 0 : idx * 0.085,
                      duration: 0.48,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="text-5xl sm:text-7xl md:text-8xl font-normal text-[#FAF8F4] tracking-[0.14em]"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>

              <motion.div
                initial={{ scaleX: reducedMotion ? 1 : 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: reducedMotion ? 0 : 0.38,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="origin-left h-[3px] w-full max-w-xl bg-[#DC2626]"
              />

              <motion.div
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: reducedMotion ? 0 : 0.58,
                  duration: 0.45,
                }}
                className="space-y-1 font-sans text-xs sm:text-sm md:text-base font-medium uppercase tracking-[0.26em] text-[#D4D4D8]"
              >
                <p>Department of Interdisciplinary</p>
                <p className="text-[#FACC15] font-semibold">Courses in Engineering</p>
              </motion.div>
            </div>

            <div className="shrink-0 self-start md:self-center">
              <svg
                viewBox="0 0 180 180"
                className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 overflow-visible"
                aria-hidden="true"
              >
                <g transform="rotate(-12 90 90)">
                  <motion.path
                    d="M90 16 L154 50 V128 L90 162 L26 128 V50 Z"
                    fill="#FAF8F4"
                    fillOpacity="0.03"
                    stroke="#DC2626"
                    strokeWidth="6.5"
                    strokeLinejoin="round"
                    initial={{ pathLength: reducedMotion ? 1 : 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.72, ease: "easeInOut" }}
                  />
                  <motion.path
                    d="M26 50 L90 84 L154 50 M90 84 V162"
                    fill="none"
                    stroke="#DC2626"
                    strokeWidth="5"
                    strokeLinejoin="round"
                    initial={{ pathLength: reducedMotion ? 1 : 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.2, duration: 0.6, ease: "easeInOut" }}
                  />
                  <motion.path
                    d="M42 74 V116 L74 134 M56 84 V108 L74 118"
                    fill="none"
                    stroke="#DC2626"
                    strokeWidth="5"
                    strokeLinecap="square"
                    initial={{ pathLength: reducedMotion ? 1 : 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.42, duration: 0.55, ease: "easeOut" }}
                  />
                  <motion.path
                    d="M138 74 V116 L106 134 M124 84 V108 L106 118"
                    fill="none"
                    stroke="#DC2626"
                    strokeWidth="5"
                    strokeLinecap="square"
                    initial={{ pathLength: reducedMotion ? 1 : 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.48, duration: 0.55, ease: "easeOut" }}
                  />
                  <motion.path
                    d="M64 46 L90 60 L116 46"
                    fill="none"
                    stroke="#FACC15"
                    strokeWidth="4.5"
                    strokeLinecap="square"
                    initial={{ pathLength: reducedMotion ? 1 : 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.65, duration: 0.4 }}
                  />
                  <motion.circle
                    cx="90"
                    cy="34"
                    r="4.5"
                    fill="#DC2626"
                    initial={{ scale: reducedMotion ? 1 : 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.78, duration: 0.25 }}
                  />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Lab Hazard Calibration Meter & Shutter Curtain */}
      <motion.div
        animate={exiting ? { y: "100%" } : { y: 0 }}
        transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
        className="w-full shrink-0"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-8 pb-6 space-y-2">
          <div className="flex items-center justify-between font-mono text-xs tracking-[0.14em] uppercase">
            <span className="text-[#FACC15]">{stageLabel}</span>
            <span className="tabular-nums font-semibold text-[#FAF8F4]">
              {String(progress).padStart(3, "0")}%
            </span>
          </div>
          <div className="h-3.5 w-full bg-[#1B1B20] border border-white/20 overflow-hidden p-0.5">
            <div
              className="h-full bg-hazard-animated transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
            {SCALE_TICKS.map((t) => (
              <span key={t}>{String(t).padStart(3, "0")}</span>
            ))}
          </div>
        </div>
        <div className="h-3.5 w-full bg-hazard-stripe border-t border-black" />
      </motion.div>
    </motion.div>
  )
}

/** Full-screen kinetic wordmark sequence inspired by DICE typography and lab hazard trim. */
export function DiceLabLoader({
  open,
  onFinish,
  manualTrigger = false,
}: DiceLabLoaderProps) {
  return (
    <AnimatePresence>
      {open && (
        <DiceLabOverlay
          key={manualTrigger ? "manual" : "auto"}
          onFinish={onFinish}
          manualTrigger={manualTrigger}
        />
      )}
    </AnimatePresence>
  )
}
