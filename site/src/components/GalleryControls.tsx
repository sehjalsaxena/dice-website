import { ChevronLeft, ChevronRight, Expand, Pause, Play } from "lucide-react"

interface GalleryOverlayNavProps {
  current: number
  total: number
  onPrev: () => void
  onNext: () => void
  prevLabel?: string
  nextLabel?: string
  onExpand?: () => void
  expandLabel?: string
  paused?: boolean
  onTogglePause?: () => void
  caption?: string
}

/**
 * Minimal overlay controls for media viewers and lightboxes across the site.
 * Places subtle icon arrows and a compact frame counter cleanly inside the frame.
 */
export function GalleryOverlayNav({
  current,
  total,
  onPrev,
  onNext,
  prevLabel = "Previous photo",
  nextLabel = "Next photo",
  onExpand,
  expandLabel = "Inspect full size",
  paused,
  onTogglePause,
  caption,
}: GalleryOverlayNavProps) {
  const showArrows = total > 1

  return (
    <>
      {/* Top-left minimal counter */}
      {showArrows && (
        <div className="pointer-events-none absolute top-2.5 left-2.5 z-10 rounded-sm bg-[#111113]/80 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#FACC15] border border-white/15 backdrop-blur-xs tabular-nums">
          {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
      )}

      {/* Top-right utility buttons (Play/Pause + Expand) */}
      {(onTogglePause || onExpand) && (
        <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
          {onTogglePause && (
            <button
              type="button"
              onClick={onTogglePause}
              aria-pressed={paused}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              className="min-h-[40px] min-w-[40px] rounded-full bg-[#111113]/80 text-white inline-flex items-center justify-center hover:bg-[#FACC15] hover:text-[#111113] transition-colors border border-white/20 backdrop-blur-xs"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          )}
          {onExpand && (
            <button
              type="button"
              onClick={onExpand}
              aria-label={expandLabel}
              className="min-h-[40px] min-w-[40px] rounded-full bg-[#111113]/80 text-white inline-flex items-center justify-center hover:bg-[#FACC15] hover:text-[#111113] transition-colors border border-white/20 backdrop-blur-xs"
            >
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* Centered floating Prev / Next chevron controls */}
      {showArrows && (
        <>
          <button
            type="button"
            onClick={onPrev}
            aria-label={prevLabel}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 min-h-[42px] min-w-[42px] rounded-full bg-[#111113]/75 text-white inline-flex items-center justify-center hover:bg-[#FACC15] hover:text-[#111113] border border-white/20 backdrop-blur-xs transition-colors"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label={nextLabel}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 min-h-[42px] min-w-[42px] rounded-full bg-[#111113]/75 text-white inline-flex items-center justify-center hover:bg-[#FACC15] hover:text-[#111113] border border-white/20 backdrop-blur-xs transition-colors"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </>
      )}

      {/* Optional compact slide caption */}
      {caption && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#0D0D10]/90 via-[#0D0D10]/55 to-transparent px-4 py-2.5">
          <p className="text-xs text-[#FAF8F4] truncate">{caption}</p>
        </div>
      )}
    </>
  )
}
