import { useRef, type TouchEvent } from "react"

/**
 * Enables horizontal touch swipe navigation on image viewers while ignoring vertical scroll gestures.
 */
export function useSwipeNavigation(onNext: () => void, onPrev: () => void, enabled = true) {
  const startRef = useRef<{ x: number; y: number } | null>(null)

  if (!enabled) {
    return {}
  }

  return {
    onTouchStart: (e: TouchEvent<HTMLElement>) => {
      if (e.touches.length !== 1) return
      startRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      }
    },
    onTouchEnd: (e: TouchEvent<HTMLElement>) => {
      const start = startRef.current
      startRef.current = null
      if (!start || e.changedTouches.length !== 1) return

      const dx = e.changedTouches[0].clientX - start.x
      const dy = e.changedTouches[0].clientY - start.y
      if (Math.abs(dx) < 42 || Math.abs(dx) <= Math.abs(dy) * 1.2) return

      if (dx < 0) onNext()
      else onPrev()
    },
  }
}
