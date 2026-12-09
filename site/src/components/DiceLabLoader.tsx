import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import {
  CUBE_SHELL_PATH,
  DICE_LETTER_PATHS,
  RIGHT_CU_PATHS,
  RIGHT_FACE_PATH,
  TOP_CU_PATHS,
  TOP_FACE_PATH,
} from "@/components/diceGeometry"

interface DiceLabLoaderProps {
  open: boolean
  runId: number
  onFinish: () => void
  manualTrigger?: boolean
}

const LOADER_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
const CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1]

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/**
 * 1:1 vector lockup from the official DICE logo asset (`diceLogo-wKo7ckbU.png`)
 * pairing the wide DICE wordmark with the boxy 3D die holding Chitkara University crests.
 */
function ExactDiceMasterLogo({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="w-full max-w-[680px] mx-auto">
      <svg
        viewBox="12 10 476 164"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="DICE - Department of Interdisciplinary Courses in Engineering"
      >
        {/* 1. EXACT D I C E LETTERFORMS */}
        <g fill="none" stroke="#FAF8F4" strokeLinecap="butt">
          <motion.path
            d={DICE_LETTER_PATHS.dOuter}
            strokeWidth="5.5"
            initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 1 : 0.2 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.04, duration: 0.62, ease: LOADER_EASE }}
          />
          <motion.path
            d={DICE_LETTER_PATHS.dStem}
            strokeWidth="5.5"
            initial={{ pathLength: reducedMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.2, duration: 0.34, ease: LOADER_EASE }}
          />
          <motion.path
            d={DICE_LETTER_PATHS.iBar}
            strokeWidth="6.2"
            initial={{ pathLength: reducedMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.14, duration: 0.42, ease: LOADER_EASE }}
          />
          <motion.path
            d={DICE_LETTER_PATHS.cArch}
            strokeWidth="5.5"
            initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 1 : 0.2 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.62, ease: LOADER_EASE }}
          />
          <motion.path
            d={DICE_LETTER_PATHS.eOuter}
            strokeWidth="6.2"
            strokeLinejoin="round"
            initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 1 : 0.2 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.28, duration: 0.6, ease: LOADER_EASE }}
          />
          <motion.path
            d={DICE_LETTER_PATHS.eMiddle}
            strokeWidth="6"
            strokeLinecap="round"
            initial={{ pathLength: reducedMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.42, duration: 0.38, ease: LOADER_EASE }}
          />
        </g>

        {/* 2. BOXY 3D DICE CUBE WITH AFFINE-MAPPED CHITKARA CRESTS */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.9, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.68, ease: LOADER_EASE }}
        >
          <motion.path
            d={CUBE_SHELL_PATH}
            fill="#DC2626"
            stroke="#DC2626"
            strokeWidth="1.5"
            strokeLinejoin="round"
            initial={{ pathLength: reducedMotion ? 1 : 0, fillOpacity: reducedMotion ? 1 : 0 }}
            animate={{ pathLength: 1, fillOpacity: 1 }}
            transition={{ delay: 0.2, duration: 0.56, ease: LOADER_EASE }}
          />

          <motion.path
            d={TOP_FACE_PATH}
            fill="#FAF8F4"
            initial={{ opacity: reducedMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reducedMotion ? 0 : 0.46, duration: 0.38, ease: "easeOut" }}
          />
          <motion.path
            d={RIGHT_FACE_PATH}
            fill="#ECE9E2"
            initial={{ opacity: reducedMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reducedMotion ? 0 : 0.5, duration: 0.38, ease: "easeOut" }}
          />

          {/* Top Face Chitkara Crest */}
          <motion.path
            d={TOP_CU_PATHS.outer}
            fill="#DC2626"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: reducedMotion ? 0 : 0.58, duration: 0.34, ease: LOADER_EASE }}
          />
          <motion.path
            d={TOP_CU_PATHS.inner}
            fill="#DC2626"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.78 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: reducedMotion ? 0 : 0.66, duration: 0.34, ease: LOADER_EASE }}
          />
          <motion.path
            d={TOP_CU_PATHS.square}
            fill="#DC2626"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.45 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: reducedMotion ? 0 : 0.74, duration: 0.3, ease: LOADER_EASE }}
          />

          {/* Front-Right Face Chitkara Crest */}
          <motion.path
            d={RIGHT_CU_PATHS.outer}
            fill="#DC2626"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: reducedMotion ? 0 : 0.62, duration: 0.34, ease: LOADER_EASE }}
          />
          <motion.path
            d={RIGHT_CU_PATHS.inner}
            fill="#DC2626"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.78 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: reducedMotion ? 0 : 0.7, duration: 0.34, ease: LOADER_EASE }}
          />
          <motion.path
            d={RIGHT_CU_PATHS.square}
            fill="#DC2626"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.45 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: reducedMotion ? 0 : 0.78, duration: 0.3, ease: LOADER_EASE }}
          />
        </motion.g>

        {/* 3. OFFICIAL DEPARTMENT SUBTITLE LOCKED FLUSH UNDER D I C E */}
        <motion.g
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reducedMotion ? 0 : 0.5, duration: 0.48, ease: LOADER_EASE }}
          fontFamily="'Plus Jakarta Sans Variable', system-ui, sans-serif"
          fontWeight="300"
          fontSize="12.8"
        >
          <text x="26" y="139" fill="#D4D4D8" textLength="344" lengthAdjust="spacing">
            DEPARTMENT OF INTERDISCIPLINARY
          </text>
          <text x="26" y="157" fill="#FACC15" fontWeight="400" textLength="256" lengthAdjust="spacing">
            COURSES IN ENGINEERING
          </text>
        </motion.g>
      </svg>
    </div>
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

  const totalMs = reducedMotion ? (manualTrigger ? 900 : 120) : 2100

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
      <motion.div
        animate={exiting ? { y: "-100%" } : { y: 0 }}
        transition={{ duration: 0.44, ease: CURTAIN_EASE }}
        className="w-full shrink-0"
      >
        <div className="h-3 w-full bg-hazard-stripe border-b border-black" />
      </motion.div>

      <motion.div
        animate={exiting ? { opacity: 0, scale: 1.02 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.32, ease: "easeOut" }}
        className="relative flex-1 flex items-center justify-center px-5 sm:px-8"
      >
        <ExactDiceMasterLogo reducedMotion={reducedMotion} />
      </motion.div>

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

/** Full-screen kinetic wordmark sequence matching official DICE & Chitkara Cube branding. */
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
