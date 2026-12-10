import { useId, useMemo } from "react"

interface LedMatrixCounterProps {
  count: number
}

// 7x12 double-stroke P10 LED glyphs matching the physical DICE Lab red dot-matrix display
const GLYPHS: Record<string, string[]> = {
  "0": [
    ".#####.",
    "#######",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "#######",
    ".#####.",
  ],
  "1": [
    "..###..",
    ".####..",
    "##.##..",
    "...##..",
    "...##..",
    "...##..",
    "...##..",
    "...##..",
    "...##..",
    "...##..",
    "#######",
    "#######",
  ],
  "2": [
    ".#####.",
    "#######",
    "##...##",
    ".....##",
    ".....##",
    ".#####.",
    "######.",
    "##.....",
    "##.....",
    "##.....",
    "#######",
    "#######",
  ],
  "3": [
    ".#####.",
    "#######",
    "##...##",
    ".....##",
    ".....##",
    "..####.",
    "..####.",
    ".....##",
    ".....##",
    "##...##",
    "#######",
    ".#####.",
  ],
  "4": [
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "#######",
    "#######",
    ".....##",
    ".....##",
    ".....##",
    ".....##",
    ".....##",
  ],
  "5": [
    "#######",
    "#######",
    "##.....",
    "##.....",
    "##.....",
    "######.",
    ".#####.",
    ".....##",
    ".....##",
    ".....##",
    "#######",
    "######.",
  ],
  "6": [
    ".#####.",
    "######.",
    "##.....",
    "##.....",
    "##.....",
    "######.",
    "#######",
    "##...##",
    "##...##",
    "##...##",
    "#######",
    ".#####.",
  ],
  "7": [
    "#######",
    "#######",
    "##...##",
    ".....##",
    "....##.",
    "...##..",
    "...##..",
    "..##...",
    "..##...",
    "..##...",
    "..##...",
    "..##...",
  ],
  "8": [
    ".#####.",
    "#######",
    "##...##",
    "##...##",
    "##...##",
    ".#####.",
    ".#####.",
    "##...##",
    "##...##",
    "##...##",
    "#######",
    ".#####.",
  ],
  "9": [
    ".#####.",
    "#######",
    "##...##",
    "##...##",
    "##...##",
    "#######",
    ".######",
    ".....##",
    ".....##",
    ".....##",
    ".######",
    ".#####.",
  ],
  ",": [
    "...",
    "...",
    "...",
    "...",
    "...",
    "...",
    "...",
    "...",
    "...",
    ".##",
    ".##",
    "##.",
  ],
}

const MATRIX_ROWS = 16
const TOP_PADDING = 2
const CHAR_GAP = 2
const MIN_COLS = 38
const PITCH = 10
const OFF_R = 2.65
const ON_R = 3.25
const CORE_R = 1.65

function circlePath(cx: number, cy: number, r: number): string {
  return `M${cx - r},${cy}a${r},${r} 0 1,0 ${r * 2},0a${r},${r} 0 1,0 -${r * 2},0`
}

export function LedMatrixCounter({ count }: LedMatrixCounterProps) {
  const glowFilterId = useId()
  const formatted = count.toLocaleString("en-US")

  const { cols, offPath, onPath, corePath, gridPath } = useMemo(() => {
    const chars = formatted.split("").filter((ch) => Boolean(GLYPHS[ch]))
    const glyphWidths = chars.map((ch) => GLYPHS[ch][0].length)
    const textWidth =
      glyphWidths.reduce((sum, w) => sum + w, 0) + Math.max(0, chars.length - 1) * CHAR_GAP

    const totalCols = Math.max(MIN_COLS, textWidth + 8)
    const startCol = Math.floor((totalCols - textWidth) / 2)

    const litCells = new Set<string>()
    let cursorX = startCol

    for (const ch of chars) {
      const bitmap = GLYPHS[ch]
      const width = bitmap[0].length
      for (let r = 0; r < bitmap.length; r++) {
        for (let c = 0; c < width; c++) {
          if (bitmap[r][c] === "#") {
            litCells.add(`${cursorX + c},${TOP_PADDING + r}`)
          }
        }
      }
      cursorX += width + CHAR_GAP
    }

    const offParts: string[] = []
    const onParts: string[] = []
    const coreParts: string[] = []
    const gridParts: string[] = []

    for (let c = 1; c < totalCols; c++) {
      gridParts.push(`M${c * PITCH},0V${MATRIX_ROWS * PITCH}`)
    }
    for (let r = 1; r < MATRIX_ROWS; r++) {
      gridParts.push(`M0,${r * PITCH}H${totalCols * PITCH}`)
    }

    for (let r = 0; r < MATRIX_ROWS; r++) {
      const cy = r * PITCH + PITCH / 2
      for (let c = 0; c < totalCols; c++) {
        const cx = c * PITCH + PITCH / 2
        if (litCells.has(`${c},${r}`)) {
          onParts.push(circlePath(cx, cy, ON_R))
          coreParts.push(circlePath(cx, cy, CORE_R))
        } else {
          offParts.push(circlePath(cx, cy, OFF_R))
        }
      }
    }

    return {
      cols: totalCols,
      offPath: offParts.join(""),
      onPath: onParts.join(""),
      corePath: coreParts.join(""),
      gridPath: gridParts.join(""),
    }
  }, [formatted])

  const width = cols * PITCH
  const height = MATRIX_ROWS * PITCH

  return (
    <div
      role="status"
      aria-label={`Visitors: ${formatted}`}
      className="inline-flex flex-col rounded-sm border border-[#2B1417] bg-[#0B0607] p-2 shadow-sm max-w-full"
    >
      <div className="flex items-center justify-between gap-4 px-1 pb-1.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-300">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#EF4444] shadow-[0_0_6px_#EF4444] motion-safe:animate-pulse"
            aria-hidden="true"
          />
          Visitors
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-400">
          P10 · LED
        </span>
      </div>

      <div className="relative rounded-[2px] border border-[#261013] bg-[#100809] p-1 overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="block h-[82px] sm:h-[92px] w-auto max-w-full"
          aria-hidden="true"
        >
          <defs>
            <filter id={glowFilterId} x="-15%" y="-25%" width="130%" height="150%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width={width} height={height} fill="#0F0708" />
          <path d={gridPath} stroke="#1B0C0E" strokeWidth="0.6" fill="none" />
          <path d={offPath} fill="#251013" />
          <g filter={`url(#${glowFilterId})`}>
            <path d={onPath} fill="#DC2626" />
          </g>
          <path d={onPath} fill="#EF4444" />
          <path d={corePath} fill="#FCA5A5" />
        </svg>
      </div>
    </div>
  )
}
