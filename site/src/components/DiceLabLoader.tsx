import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"

interface DiceLabLoaderProps {
  open: boolean
  runId: number
  onFinish: () => void
  manualTrigger?: boolean
}

const LETTERS = ["D", "I", "C", "E"]
const LOADER_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
const CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1]

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/** Smooth SVG vector recreation of the exact tilted two-face DICE cube emblem. */
function ExactDiceCube({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 176 144"
      className="w-32 h-28 sm:w-44 sm:h-36 md:w-48 md:h-40 overflow-visible shrink-0"
      aria-hidden="true"
      initial={reducedMotion ? false : { opacity: 0, scale: 0.9, rotate: -6 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.72, ease: LOADER_EASE }}
    >
      {/* White/ivory sculpted 3D cube faces illuminating once vector outlines lock */}
      <motion.path
        d="M 12 45 C 18 33, 47 13, 64 7 C 79 2, 121 9, 136 17 C 122 28, 102 48, 86 62 C 62 58, 32 52, 12 45 Z"
        fill="#FAF8F4"
        initial={{ opacity: reducedMotion ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reducedMotion ? 0 : 0.45, duration: 0.45, ease: "easeOut" }}
      />
      <motion.path
        d="M 90 65 C 107 52, 128 32, 140 21 C 149 33, 165 61, 162 79 C 159 96, 127 125, 111 132 C 102 121, 95 92, 90 65 Z"
        fill="#EAE7DF"
        initial={{ opacity: reducedMotion ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reducedMotion ? 0 : 0.5, duration: 0.45, ease: "easeOut" }}
      />

      {/* Exact DICE sculptural crimson bevel Y-frame & corner hooks */}
      <motion.path
        d="M 10 43 C 6 49, 8 54, 16 56 C 36 61, 61 65, 83 68 C 86 89, 89 116, 90 131 C 91 137, 104 139, 113 134 C 106 131, 100 123, 98 111 C 95 95, 93 80, 91 66 C 107 52, 128 32, 141 20 C 144 17, 138 14, 133 17 C 119 29, 101 47, 86 61 C 62 57, 36 53, 18 49 C 14 48, 13 45, 10 43 Z"
        fill="#DC2626"
        initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.52, ease: LOADER_EASE }}
      />
      <motion.path
        d="M 10 46 Q 10 53 16 55 L 86 65 L 94 132 L 111 133 M 86 65 L 138 18"
        fill="none"
        stroke="#DC2626"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: reducedMotion ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.65, ease: "easeInOut" }}
      />

      {/* Top face: 2 concentric crimson chevrons + solid tilted square dot */}
      <motion.path
        d="M 64 17 L 94 22 L 77 44"
        fill="none"
        stroke="#DC2626"
        strokeWidth="5.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
        initial={{ pathLength: reducedMotion ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: reducedMotion ? 0 : 0.25, duration: 0.45, ease: "easeOut" }}
      />
      <motion.path
        d="M 55 26 L 81 30 L 66 44"
        fill="none"
        stroke="#DC2626"
        strokeWidth="5.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        initial={{ pathLength: reducedMotion ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: reducedMotion ? 0 : 0.35, duration: 0.42, ease: "easeOut" }}
      />
      <motion.path
        d="M 48 33 L 61 35 L 55 42 L 43 40 Z"
        fill="#DC2626"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.45 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: reducedMotion ? 0 : 0.56, duration: 0.3, ease: LOADER_EASE }}
      />

      {/* Front-right face: 2 concentric crimson corner arches + solid tilted square dot */}
      <motion.path
        d="M 113 74 L 141 53 L 152 91"
        fill="none"
        stroke="#DC2626"
        strokeWidth="5.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
        initial={{ pathLength: reducedMotion ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: reducedMotion ? 0 : 0.3, duration: 0.45, ease: "easeOut" }}
      />
      <motion.path
        d="M 115 84 L 134 69 L 141 96"
        fill="none"
        stroke="#DC2626"
        strokeWidth="5.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        initial={{ pathLength: reducedMotion ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: reducedMotion ? 0 : 0.4, duration: 0.42, ease: "easeOut" }}
      />
      <motion.path
        d="M 121 94 L 132 97 L 128 107 L 117 104 Z"
        fill="#DC2626"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.45 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: reducedMotion ? 0 : 0.62, duration: 0.3, ease: LOADER_EASE }}
      />
    </motion.svg>
  )
}

function DiceLabOverlay({
  onFinish,
  manualTrigger,
}: {
  onFinish: () => void
  manualTrigger: boolean
}) {
  const [exiting, setExiting] = useState(false)
  const [reducedMotion] = useState<boolean>(prefersReducedMotion)
  const pctRef = useRef<HTMLSpanElement>(null)
  const stageRef = useRef<HTMLSpanElement>(null)

  const totalMs = reducedMotion ? (manualTrigger ? 900 : 120) : 2050

  useEffect(() => {
    if (reducedMotion && !manualTrigger) {
      const id = window.setTimeout(onFinish, 120)
      return () => clearTimeout(id)
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onFinish()
      }
    }
    window.addEventListener("keydown", handleKey)

    const start = performance.now()
    let rafId = 0
    let exitTimer = 0

    // Mutate lightweight readout nodes directly for butter-smooth 60/120fps visuals
    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / totalMs)
      const eased = Math.round(100 * (1 - Math.pow(1 - ratio, 2.2)))

      if (pctRef.current) {
        pctRef.current.textContent = `${String(eased).padStart(3, "0")}%`
      }
      if (stageRef.current) {
        stageRef.current.textContent =
          eased < 32
            ? "Chitkara DICE Lab"
            : eased < 68
              ? "IoT & Electric Vehicle Rigs"
              : eased < 95
                ? "Patents & Field Chronicle"
                : "Lab Ready"
      }

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setExiting(true)
        exitTimer = window.setTimeout(onFinish, reducedMotion ? 140 : 460)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(exitTimer)
      window.removeEventListener("keydown", handleKey)
    }
  }, [onFinish, reducedMotion, manualTrigger, totalMs])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="DICE Lab introduction animation"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.24, ease: "easeOut" } }}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0D0D10] text-[#FAF8F4] select-none overflow-hidden"
    >
      {/* Top Caution Shutter */}
      <motion.div
        animate={exiting ? { y: "-100%" } : { y: 0 }}
        transition={{ duration: 0.44, ease: CURTAIN_EASE }}
        className="w-full shrink-0 border-b border-white/10"
      >
        <div className="h-3 w-full bg-hazard-stripe" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2.5 w-2.5 bg-[#FACC15]" aria-hidden="true" />
            <span className="font-mono text-xs tracking-[0.16em] text-[#D4D4D8] uppercase">
              Chitkara University · DICE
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

      {/* Open Stage: Pure Borderless DICE Wordmark, Department Typography & Exact Cube */}
      <motion.div
        animate={exiting ? { opacity: 0, scale: 1.02 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.32, ease: "easeOut" }}
        className="relative flex-1 flex items-center justify-center px-5 sm:px-8"
      >
        <div className="w-full max-w-4xl flex flex-col md:flex-row md:items-center justify-between gap-8 md:gap-12">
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
                      : { opacity: 0, y: 22, filter: "blur(6px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    delay: reducedMotion ? 0 : idx * 0.065,
                    duration: 0.56,
                    ease: LOADER_EASE,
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
                delay: reducedMotion ? 0 : 0.28,
                duration: 0.62,
                ease: LOADER_EASE,
              }}
              className="origin-left h-[3px] w-full max-w-xl bg-[#DC2626]"
            />

            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reducedMotion ? 0 : 0.42,
                duration: 0.52,
                ease: LOADER_EASE,
              }}
              className="space-y-1 font-sans text-xs sm:text-sm md:text-base font-light uppercase tracking-[0.22em] text-[#D4D4D8]"
            >
              <p>Department of Interdisciplinary</p>
              <p className="text-[#FACC15] font-normal">Courses in Engineering</p>
            </motion.div>
          </div>

          <div className="self-start md:self-center">
            <ExactDiceCube reducedMotion={reducedMotion} />
          </div>
        </div>
      </motion.div>

      {/* Bottom Caution Calibration Bar & Shutter */}
      <motion.div
        animate={exiting ? { y: "100%" } : { y: 0 }}
        transition={{ duration: 0.44, ease: CURTAIN_EASE }}
        className="w-full shrink-0"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 pb-6 space-y-2.5">
          <div className="flex items-center justify-between font-mono text-xs tracking-[0.14em] uppercase">
            <span ref={stageRef} className="text-[#FACC15]">
              Chitkara DICE Lab
            </span>
            <span ref={pctRef} className="tabular-nums font-semibold text-[#FAF8F4]">
              000%
            </span>
          </div>
          <div className="h-3 w-full bg-[#1B1B20] border border-white/20 overflow-hidden p-0.5">
            <motion.div
              initial={{ scaleX: reducedMotion ? 1 : 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: totalMs / 1000, ease: [0.22, 1, 0.36, 1] }}
              className="origin-left h-full w-full bg-hazard-animated"
            />
          </div>
        </div>
        <div className="h-3 w-full bg-hazard-stripe border-t border-black" />
      </motion.div>
    </motion.div>
  )
}

/** Full-screen kinetic wordmark sequence matching official DICE typography and 3D cube mark. */
export function DiceLabLoader({
  open,
  runId,
  onFinish,
  manualTrigger = false,
}: DiceLabLoaderProps) {
  return (
    <AnimatePresence>
      {open && (
        <DiceLabOverlay
          key={`loader-${runId}`}
          onFinish={onFinish}
          manualTrigger={manualTrigger}
        />
      )}
    </AnimatePresence>
  )
}
