import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"

interface DiceLabLoaderProps {
  open: boolean
  runId: number
  onFinish: () => void
  manualTrigger?: boolean
}

const LOADER_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
const CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1]

type Point = [number, number]

// Canonical [0..1] unit-square geometry measured from Chitkara University's crest
const CU_OUTER_L: Point[] = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0.832, 1],
  [0.832, 0.168],
  [0, 0.168],
]

const CU_INNER_L: Point[] = [
  [0, 0.304],
  [0.702, 0.304],
  [0.702, 1],
  [0.534, 1],
  [0.534, 0.472],
  [0, 0.472],
]

const CU_SQUARE: Point[] = [
  [0, 0.63],
  [0.378, 0.63],
  [0.378, 1],
  [0, 1],
]

function projectPolygon(origin: Point, uVec: Point, vVec: Point, pts: Point[]): string {
  return (
    pts
      .map(([u, v], i) => {
        const x = +(origin[0] + u * uVec[0] + v * vVec[0]).toFixed(2)
        const y = +(origin[1] + u * uVec[1] + v * vVec[1]).toFixed(2)
        return `${i === 0 ? "M" : "L"} ${x} ${y}`
      })
      .join(" ") + " Z"
  )
}

const TOP_FACE_ORIGIN: Point = [372, 26]
const TOP_FACE_U: Point = [42, 7.5]
const TOP_FACE_V: Point = [-26, 21]

const RIGHT_FACE_ORIGIN: Point = [410.5, 78]
const RIGHT_FACE_U: Point = [33, -27]
const RIGHT_FACE_V: Point = [14, 41]

const TOP_CU_PATHS = {
  outer: projectPolygon(TOP_FACE_ORIGIN, TOP_FACE_U, TOP_FACE_V, CU_OUTER_L),
  inner: projectPolygon(TOP_FACE_ORIGIN, TOP_FACE_U, TOP_FACE_V, CU_INNER_L),
  square: projectPolygon(TOP_FACE_ORIGIN, TOP_FACE_U, TOP_FACE_V, CU_SQUARE),
}

const RIGHT_CU_PATHS = {
  outer: projectPolygon(RIGHT_FACE_ORIGIN, RIGHT_FACE_U, RIGHT_FACE_V, CU_OUTER_L),
  inner: projectPolygon(RIGHT_FACE_ORIGIN, RIGHT_FACE_U, RIGHT_FACE_V, CU_INNER_L),
  square: projectPolygon(RIGHT_FACE_ORIGIN, RIGHT_FACE_U, RIGHT_FACE_V, CU_SQUARE),
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/**
 * 1:1 vector lockup from the official DICE logo asset (`diceLogo-wKo7ckbU.png`)
 * with affine-projected Chitkara University crests mapped cleanly onto both cube faces.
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
            d="M 26 81.5 H 104 C 122 81.5, 128 89, 128 99.5 C 128 110, 122 117.5, 104 117.5 H 26"
            strokeWidth="5.5"
            initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 1 : 0.2 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.04, duration: 0.62, ease: LOADER_EASE }}
          />
          <motion.path
            d="M 28.75 93 V 120.25"
            strokeWidth="5.5"
            initial={{ pathLength: reducedMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.2, duration: 0.34, ease: LOADER_EASE }}
          />
          <motion.path
            d="M 145 79 V 119"
            strokeWidth="6.2"
            initial={{ pathLength: reducedMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.14, duration: 0.42, ease: LOADER_EASE }}
          />
          <motion.path
            d="M 259 81.5 H 185 C 166 81.5, 161 89, 161 99.5 C 161 110, 166 117.5, 185 117.5 H 259"
            strokeWidth="5.5"
            initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 1 : 0.2 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.62, ease: LOADER_EASE }}
          />
          <motion.path
            d="M 371 82.5 H 275 V 115.5 H 371"
            strokeWidth="6.2"
            strokeLinejoin="round"
            initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 1 : 0.2 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.28, duration: 0.6, ease: LOADER_EASE }}
          />
          <motion.path
            d="M 275 99 H 345"
            strokeWidth="6"
            strokeLinecap="round"
            initial={{ pathLength: reducedMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.42, duration: 0.38, ease: LOADER_EASE }}
          />
        </g>

        {/* 2. EXACT TILTED 3D DICE CUBE WITH AFFINE-MAPPED CHITKARA CRESTS */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.9, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.68, ease: LOADER_EASE }}
        >
          {/* Sculpted alabaster cube faces aligned to exact logo corner silhouette */}
          <motion.path
            d="M 317 55 C 321 44, 352 24, 368 18 C 383 13, 434 20, 447 29 C 433 41, 411 59, 394 73 C 369 69, 338 63, 317 55 Z"
            fill="#FAF8F4"
            initial={{ opacity: reducedMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reducedMotion ? 0 : 0.48, duration: 0.42, ease: "easeOut" }}
          />
          <motion.path
            d="M 396 74 C 413 61, 435 42, 449 30 C 460 45, 479 72, 477 88 C 475 106, 443 138, 412 146 C 405 135, 400 103, 396 74 Z"
            fill="#ECE9E2"
            initial={{ opacity: reducedMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reducedMotion ? 0 : 0.52, duration: 0.42, ease: "easeOut" }}
          />

          {/* Crimson Y-spine outline draw + sculpted bevel frame */}
          <motion.path
            d="M 318 60 L 394 73 L 403 141 M 394 73 L 448 29"
            fill="none"
            stroke="#DC2626"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: reducedMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.2, duration: 0.52, ease: "easeInOut" }}
          />
          <motion.path
            d="M 318 54 C 314 58, 313 65, 324 68 C 344 72, 372 75, 390 77 C 392 98, 395 123, 397 139 C 397 146, 393 148, 393 150 C 403 150, 414 146, 420 142 C 412 141, 406 137, 405 124 C 402 106, 400 89, 398 76 C 414 61, 434 43, 449 32 C 452 29, 450 26, 444 27 C 432 38, 411 58, 395 72 C 372 69, 344 65, 326 62 C 321 61, 321 56, 318 54 Z"
            fill="#DC2626"
            initial={{ opacity: reducedMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reducedMotion ? 0 : 0.44, duration: 0.36, ease: "easeOut" }}
          />

          {/* Top Face Chitkara Crest (affine-projected from exact CU unit square) */}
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

          {/* Front-Right Face Chitkara Crest (affine-projected from exact CU unit square) */}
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
      {/* Clean Top Caution Shutter Stripe */}
      <motion.div
        animate={exiting ? { y: "-100%" } : { y: 0 }}
        transition={{ duration: 0.44, ease: CURTAIN_EASE }}
        className="w-full shrink-0"
      >
        <div className="h-3 w-full bg-hazard-stripe border-b border-black" />
      </motion.div>

      {/* Center Stage: Open Borderless 1:1 Official DICE Logo Lockup */}
      <motion.div
        animate={exiting ? { opacity: 0, scale: 1.02 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.32, ease: "easeOut" }}
        className="relative flex-1 flex items-center justify-center px-5 sm:px-8"
      >
        <ExactDiceMasterLogo reducedMotion={reducedMotion} />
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
