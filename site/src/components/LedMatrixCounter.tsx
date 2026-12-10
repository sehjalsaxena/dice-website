import { useEffect, useId, useMemo, useState } from "react"

interface LedMatrixCounterProps {
  count: number
}

// Crisp 5x7 dot-matrix glyphs for compact P10-style horizontal marquee LED counter
const GLYPHS: Record<string, string[]> = {
  "0": [
    ".###.",
    "#...#",
    "#...#",
    "#...#",
    "#...#",
    "#...#",
    ".###.",
  ],
  "1": [
    "..#..",
    ".##..",
    "..#..",
    "..#..",
    "..#..",
    "..#..",
    ".###.",
  ],
  "2": [
    ".###.",
    "#...#",
    "....#",
    "..##.",
    ".#...",
    "#....",
    "#####",
  ],
  "3": [
    "#####",
    "....#",
    "...#.",
    "..##.",
    "....#",
    "#...#",
    ".###.",
  ],
  "4": [
    "...#.",
    "..##.",
    ".#.#.",
    "#..#.",
    "#####",
    "...#.",
    "...#.",
  ],
  "5": [
    "#####",
    "#....",
    "####.",
    "....#",
    "....#",
    "#...#",
    ".###.",
  ],
  "6": [
    "..##.",
    ".#...",
    "#....",
    "####.",
    "#...#",
    "#...#",
    ".###.",
  ],
  "7": [
    "#####",
    "....#",
    "...#.",
    "..#..",
    ".#...",
    ".#...",
    ".#...",
  ],
  "8": [
    ".###.",
    "#...#",
    "#...#",
    ".###.",
    "#...#",
    "#...#",
    ".###.",
  ],
  "9": [
    ".###.",
    "#...#",
    "#...#",
    ".####",
    "....#",
    "...#.",
    ".##..",
  ],
  ",": [
    "..",
    "..",
    "..",
    "..",
    ".#",
    ".#",
    "#.",
  ],
}

const MATRIX_ROWS = 11
const TOP_PADDING = 2
const CHAR_GAP = 1
const MIN_WINDOW_COLS = 28
const PITCH = 10
const OFF_R = 2.6
const ON_R = 3.35
const CORE_R = 1.65
const TICK_MS = 125

function circlePath(cx: number, cy: number, r: number): string {
  return `M${cx - r},${cy}a${r},${r} 0 1,0 ${r * 2},0a${r},${r} 0 1,0 -${r * 2},0`
}

export function LedMatrixCounter({ count }: LedMatrixCounterProps) {
  const glowFilterId = useId()
  const formatted = count.toLocaleString("en-US")
  const [step, setStep] = useState(0)

  const { windowCols, stride, startCol, stripLitCols, gridPath, offPath } = useMemo(() => {
    const chars = formatted.split("").filter((ch) => Boolean(GLYPHS[ch]))
    const glyphWidths = chars.map((ch) => GLYPHS[ch][0].length)
    const textWidth =
      glyphWidths.reduce((sum, w) => sum + w, 0) + Math.max(0, chars.length - 1) * CHAR_GAP

    const totalWindowCols = Math.max(MIN_WINDOW_COLS, textWidth + 6)
    const gapCols = Math.max(11, Math.round(totalWindowCols * 0.42))
    const loopStride = textWidth + gapCols
    const centeredCol = Math.floor((totalWindowCols - textWidth) / 2)

    // Precompute lit row indices for each column in the repeating horizontal strip
    const litCols: number[][] = Array.from({ length: loopStride }, () => [])
    let cursorX = 0
    for (const ch of chars) {
      const bitmap = GLYPHS[ch]
      const width = bitmap[0].length
      for (let c = 0; c < width; c++) {
        const activeRows: number[] = []
        for (let r = 0; r < bitmap.length; r++) {
          if (bitmap[r][c] === "#") {
            activeRows.push(TOP_PADDING + r)
          }
        }
        litCols[cursorX + c] = activeRows
      }
      cursorX += width + CHAR_GAP
    }

    const gridParts: string[] = []
    for (let c = 1; c < totalWindowCols; c++) {
      gridParts.push(`M${c * PITCH},0V${MATRIX_ROWS * PITCH}`)
    }
    for (let r = 1; r < MATRIX_ROWS; r++) {
      gridParts.push(`M0,${r * PITCH}H${totalWindowCols * PITCH}`)
    }

    const offParts: string[] = []
    for (let r = 0; r < MATRIX_ROWS; r++) {
      const cy = r * PITCH + PITCH / 2
      for (let c = 0; c < totalWindowCols; c++) {
        const cx = c * PITCH + PITCH / 2
        offParts.push(circlePath(cx, cy, OFF_R))
      }
    }

    return {
      windowCols: totalWindowCols,
      stride: loopStride,
      startCol: centeredCol,
      stripLitCols: litCols,
      gridPath: gridParts.join(""),
      offPath: offParts.join(""),
    }
  }, [formatted])

  useEffect(() => {
    if (typeof window === "undefined") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mq.matches) return

    const id = window.setInterval(() => {
      if (!document.hidden) {
        setStep((s) => (s + 1) % stride)
      }
    }, TICK_MS)

    return () => window.clearInterval(id)
  }, [stride])

  // Shift active dot pattern right-to-left across the stationary P10 diode grid
  const { onPath, corePath } = useMemo(() => {
    const onParts: string[] = []
    const coreParts: string[] = []

    for (let c = 0; c < windowCols; c++) {
      const virtualX = (((c - startCol + step) % stride) + stride) % stride
      const activeRows = stripLitCols[virtualX]
      if (!activeRows || activeRows.length === 0) continue

      const cx = c * PITCH + PITCH / 2
      for (let i = 0; i < activeRows.length; i++) {
        const cy = activeRows[i] * PITCH + PITCH / 2
        onParts.push(circlePath(cx, cy, ON_R))
        coreParts.push(circlePath(cx, cy, CORE_R))
      }
    }

    return {
      onPath: onParts.join(""),
      corePath: coreParts.join(""),
    }
  }, [windowCols, startCol, step, stride, stripLitCols])

  const width = windowCols * PITCH
  const height = MATRIX_ROWS * PITCH

  return (
    <div
      role="status"
      aria-label={`Visitors: ${formatted}`}
      className="inline-flex min-h-[54px] items-center gap-3.5 rounded-sm border border-[#2B1417] bg-[#0B0607] px-3.5 py-2 shadow-sm max-w-full"
    >
      <div className="flex flex-col justify-center gap-0.5 pr-0.5 shrink-0">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-zinc-200 leading-none">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#EF4444] shadow-[0_0_6px_#EF4444] shrink-0 motion-safe:animate-pulse"
            aria-hidden="true"
          />
          Visitors
        </span>
        <span className="pl-3 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400 leading-none">
          P10 · Live
        </span>
      </div>

      <div className="rounded-[2px] border border-[#2C1216] bg-[#0F0708] p-[3px] shadow-inner overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="block h-[40px] sm:h-[44px] w-auto max-w-full"
          aria-hidden="true"
        >
          <defs>
            <filter id={glowFilterId} x="-15%" y="-25%" width="130%" height="150%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width={width} height={height} fill="#0F0708" />
          <path d={gridPath} stroke="#1D0D10" strokeWidth="0.6" fill="none" />
          <path d={offPath} fill="#261114" />
          {onPath && (
            <>
              <g filter={`url(#${glowFilterId})`}>
                <path d={onPath} fill="#DC2626" />
              </g>
              <path d={onPath} fill="#EF4444" />
              <path d={corePath} fill="#FCA5A5" />
            </>
          )}
        </svg>
      </div>
    </div>
  )
}
