import type Lenis from "lenis"

let lenisInstance: Lenis | null = null

export function setLenisInstance(instance: Lenis | null) {
  lenisInstance = instance
}

export function getLenisInstance(): Lenis | null {
  return lenisInstance
}

/**
 * Jumps scroll position immediately without inertia, keeping Lenis internal state synced.
 */
export function scrollImmediateTo(target: number | HTMLElement, offset = 0) {
  if (lenisInstance) {
    lenisInstance.resize()
    lenisInstance.scrollTo(target, { immediate: true, offset, force: true })
    return
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "auto" })
    return
  }

  const top = target.getBoundingClientRect().top + window.scrollY + offset
  window.scrollTo({ top: Math.max(0, top), behavior: "auto" })
}
