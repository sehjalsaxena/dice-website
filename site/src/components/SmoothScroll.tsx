import { useEffect } from "react"
import { setLenisInstance } from "@/lib/lenis"

/**
 * Mounts Lenis smooth scrolling cleanly after initial paint so scroll engine setup
 * does not contend with first-frame hydration or layout measurements.
 */
export function SmoothScroll() {
  useEffect(() => {
    let cancelled = false
    let cleanupLenis: (() => void) | null = null

    const timer = window.setTimeout(async () => {
      if (cancelled) return
      const [{ default: Lenis }] = await Promise.all([
        import("lenis"),
        import("lenis/dist/lenis.css"),
      ])
      if (cancelled) return

      const lenis = new Lenis({
        autoRaf: true,
        lerp: 0.1,
        smoothWheel: true,
        anchors: { offset: -84 },
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
        prevent: (node) => Boolean(node.closest("[role='dialog'], [data-lenis-prevent]")),
      })

      setLenisInstance(lenis)
      cleanupLenis = () => {
        setLenisInstance(null)
        lenis.destroy()
      }
    }, 550)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
      cleanupLenis?.()
    }
  }, [])

  return null
}
