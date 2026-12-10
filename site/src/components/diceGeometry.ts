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

function roundedPolygon(pts: Point[], radius: number | number[]): string {
  const n = pts.length
  const parts: string[] = []
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n]
    const curr = pts[i]
    const next = pts[i + 1] ?? pts[0]
    const vertexRadius = Array.isArray(radius) ? (radius[i] ?? 10) : radius

    const dx1 = curr[0] - prev[0]
    const dy1 = curr[1] - prev[1]
    const len1 = Math.hypot(dx1, dy1)

    const dx2 = next[0] - curr[0]
    const dy2 = next[1] - curr[1]
    const len2 = Math.hypot(dx2, dy2)

    const r1 = Math.min(vertexRadius, len1 * 0.42)
    const r2 = Math.min(vertexRadius, len2 * 0.42)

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

const PT_L: Point = [HUB[0] - VEC_A[0], HUB[1] - VEC_A[1]]
const PT_T: Point = [PT_L[0] + VEC_B[0], PT_L[1] + VEC_B[1]]
const PT_R_TOP: Point = [HUB[0] + VEC_B[0], HUB[1] + VEC_B[1]]
const PT_R_MID: Point = [PT_R_TOP[0] + VEC_C[0], PT_R_TOP[1] + VEC_C[1]]
const PT_B: Point = [HUB[0] + VEC_C[0], HUB[1] + VEC_C[1]]

export const CUBE_SHELL_PATH = roundedPolygon(
  [PT_L, PT_T, PT_R_TOP, PT_R_MID, PT_B, [392, 76]],
  [14, 14, 14, 14, 14, 7]
)
export const TOP_FACE_PATH = roundedPolygon(insetQuad([PT_L, PT_T, PT_R_TOP, HUB], 0.93), 10)
export const RIGHT_FACE_PATH = roundedPolygon(insetQuad([HUB, PT_R_TOP, PT_R_MID, PT_B], 0.93), 10)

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

export const TOP_CU_PATHS = {
  outer: projectPolygon(TOP_CU_ORIGIN, TOP_CU_U, TOP_CU_V, CU_OUTER_L),
  inner: projectPolygon(TOP_CU_ORIGIN, TOP_CU_U, TOP_CU_V, CU_INNER_L),
  square: projectPolygon(TOP_CU_ORIGIN, TOP_CU_U, TOP_CU_V, CU_SQUARE),
}

export const RIGHT_CU_PATHS = {
  outer: projectPolygon(RIGHT_CU_ORIGIN, RIGHT_CU_U, RIGHT_CU_V, CU_OUTER_L),
  inner: projectPolygon(RIGHT_CU_ORIGIN, RIGHT_CU_U, RIGHT_CU_V, CU_INNER_L),
  square: projectPolygon(RIGHT_CU_ORIGIN, RIGHT_CU_U, RIGHT_CU_V, CU_SQUARE),
}

export const DICE_LETTER_PATHS = {
  dOuter: "M 26 81.5 H 104 C 122 81.5, 128 89, 128 99.5 C 128 110, 122 117.5, 104 117.5 H 26",
  dStem: "M 28.75 93 V 120.25",
  iBar: "M 145 79 V 119",
  cArch: "M 259 81.5 H 185 C 166 81.5, 161 89, 161 99.5 C 161 110, 166 117.5, 185 117.5 H 259",
  eOuter: "M 371 82.5 H 275 V 115.5 H 371",
  eMiddle: "M 275 99 H 345",
} as const
