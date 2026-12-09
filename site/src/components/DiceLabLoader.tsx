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

function roundedPolygon(pts: Point[], radius: number): string {
  const n = pts.length
  const parts: string[] = []
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n]
    const curr = pts[i]
    const next = pts[(i + 1) % n]

    const dx1 = curr[0] - prev[0]
    const dy1 = curr[1] - prev[1]
    const len1 = Math.hypot(dx1, dy1)

    const dx2 = next[0] - curr[0]
    const dy2 = next[1] - curr[1]
    const len2 = Math.hypot(dx2, dy2)

    const r1 = Math.min(radius, len1 * 0.35)
    const r2 = Math.min(radius, len2 * 0.35)

    const inX = +(curr[0] - (dx1 / len1) * r1).toFixed(2)
    const inY = +(curr[1] - (dy1 / len1) * r1).toFixed(2)
    const outX = +(curr[0] + (dx2 / len2) * r2).toFixed(2)
    const outY = +(curr[1] + (dy2 / len2) * r2).toFixed(2)

    parts.push(`${i === 0 ? "M" : "L"} ${inX} ${inY} Q ${curr[0]} ${curr[1]} ${outX} ${outY}`)
  }
  return `${parts.join(" ")} Z`
}

function insetQuad([p0, p1, p2, p3]: [Point, Point, Point, Point], factor: number): Point[] {
  const cx = (p0[0] + p1[0] + p2[0] + p3[0]) / 4
  const cy = (p0[1] + p1[1] + p2[1] + p3[1]) / 4
  return [p0, p1, p2, p3].map(([x, y]) => [
    +(cx + (x - cx) * factor).toFixed(2),
    +(cy + (y - cy) * factor).toFixed(2),
  ])
}

// Parallel 3D box vectors matching the DICE tilted cube perspective
const HUB: Point = [394, 73]
const VEC_A: Point = [74, 13]
const VEC_B: Point = [52, -42]
const VEC_C: Point = [21, 64]

const PT_L: Point = [HUB[0] - VEC_A[0], HUB[1] - VEC_A[1]] // [320, 60]
const PT_T: Point = [PT_L[0] + VEC_B[0], PT_L[1] + VEC_B[1]] // [372, 18]
const PT_R_TOP: Point = [HUB[0] + VEC_B[0], HUB[1] + VEC_B[1]] // [446, 31]
const PT_R_MID: Point = [PT_R_TOP[0] + VEC_C[0], PT_R_TOP[1] + VEC_C[1]] // [467, 95]
const PT_B: Point = [HUB[0] + VEC_C[0], HUB[1] + VEC_C[1]] // [415, 137]

// Crimson cube casing silhouette with subtle lower-left/bottom 3D die thickness edge
const CUBE_SHELL_PATH = roundedPolygon(
  [
    PT_L,
    PT_T,
    PT_R_TOP,
    PT_R_MID,
    PT_B,
    [407, 139],
    [388, 78],
    [318, 65],
  ],
  7
)

const TOP_FACE_PATH = roundedPolygon(insetQuad([PT_L, PT_T, PT_R_TOP, HUB], 0.89), 5)
const RIGHT_FACE_PATH = roundedPolygon(insetQuad([HUB, PT_R_TOP, PT_R_MID, PT_B], 0.89), 5)

// Centered Chitkara University crest transforms strictly parallel to each boxy face
const TOP_FACE_CENTER: Point = [
  (PT_L[0] + PT_T[0] + PT_R_TOP[0] + HUB[0]) / 4,
  (PT_L[1] + PT_T[1] + PT_R_TOP[1] + HUB[1]) / 4,
]
const TOP_CU_U: Point = [VEC_A[0] * 0.56, VEC_A[1] * 0.56]
const TOP_CU_V: Point = [-VEC_B[0] * 0.56, -VEC_B[1] * 0.56]
const TOP_CU_ORIGIN: Point = [
  TOP_FACE_CENTER[0] - 0.5 * (TOP_CU_U[0] + TOP_CU_V[0]),
  TOP_FACE_CENTER[1] - 0.5 * (TOP_CU_U[1] + TOP_CU_V[1]),
]

const RIGHT_FACE_CENTER: Point = [
  (HUB[0] + PT_R_TOP[0] + PT_R_MID[0] + PT_B[0]) / 4,
  (HUB[1] + PT_R_TOP[1] + PT_R_MID[1] + PT_B[1]) / 4,
]
const RIGHT_CU_U: Point = [VEC_B[0] * 0.58, VEC_B[1] * 0.58]
const RIGHT_CU_V: Point = [VEC_C[0] * 0.58, VEC_C[1] * 0.58]
const RIGHT_CU_ORIGIN: Point = [
  RIGHT_FACE_CENTER[0] - 0.5 * (RIGHT_CU_U[0] + RIGHT_CU_V[0]),
  RIGHT_FACE_CENTER[1] - 0.5 * (RIGHT_CU_U[1] + RIGHT_CU_V[1]),
]

const TOP_CU_PATHS = {
  outer: projectPolygon(TOP_CU_ORIGIN, TOP_CU_U, TOP_CU_V, CU_OUTER_L),
  inner: projectPolygon(TOP_CU_ORIGIN, TOP_CU_U, TOP_CU_V, CU_INNER_L),
  square: projectPolygon(TOP_CU_ORIGIN, TOP_CU_U, TOP_CU_V, CU_SQUARE),
}

const RIGHT_CU_PATHS = {
  outer: projectPolygon(RIGHT_CU_ORIGIN, RIGHT_CU_U, RIGHT_CU_V, CU_OUTER_L),
  inner: projectPolygon(RIGHT_CU_ORIGIN, RIGHT_CU_U, RIGHT_CU_V, CU_INNER_L),
  square: projectPolygon(RIGHT_CU_ORIGIN, RIGHT_CU_U, RIGHT_CU_V, CU_SQUARE),
}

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

        {/* 2. BOXY 3D DICE CUBE WITH AFFINE-MAPPED CHITKARA CRESTS */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.9, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.68, ease: LOADER_EASE }}
        >
          {/* Uniform rounded crimson die chassis */}
          <motion.path
            d={CUBE_SHELL_PATH}
            fill="#DC2626"
            stroke="#DC2626"
            strokeWidth="4"
            strokeLinejoin="round"
            initial={{ pathLength: reducedMotion ? 1 : 0, fillOpacity: reducedMotion ? 1 : 0 }}
            animate={{ pathLength: 1, fillOpacity: 1 }}
            transition={{ delay: 0.2, duration: 0.56, ease: LOADER_EASE }}
          />

          {/* Crisp parallel boxy alabaster cube faces inset inside crimson frame */}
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
