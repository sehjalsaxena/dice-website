import { useEffect } from "react"
import Lenis from "lenis"
import { setLenisInstance } from "@/lib/lenis"

/**
 * Mounts Lenis smooth scrolling at the application root using its native RAF loop.
 */
export function SmoothScroll() {
  useEffect(() => {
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

    return () => {
      setLenisInstance(null)
      lenis.destroy()
    }
  }, [])

  return null
}
