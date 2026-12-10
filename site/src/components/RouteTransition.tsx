import { useEffect, useState, type ReactNode } from "react"
import { useLocation, type Location } from "react-router-dom"
import { AnimatePresence, motion } from "motion/react"
import { DiceCubeGraphic } from "@/components/DiceBrandMark"
import { findChronicleBySlug } from "@/data/chronicleData"
import { findPrototypeBySlug } from "@/data/diceData"
import { applyRouteSeo } from "@/lib/seo"

const ROUTE_TITLES: Record<string, string> = {
  "/": "Overview",
  "/work": "Work & Grants",
  "/projects": "Work & Grants",
  "/funding": "Funded Grants",
  "/chronicle": "Field Chronicle",
  "/event": "Events",
  "/hackathons": "Hackathons",
  "/competitions": "Competitions",
  "/national": "Industrial Visits",
  "/fdp": "Faculty Development",
  "/research": "Research & Patents",
  "/research/publications": "Publications",
  "/research/patents": "Patents",
  "/about": "Department & Staff",
  "/about/dr-rajneesh-talwar": "Dr. Rajneesh Talwar",
  "/dean": "Dr. Rajneesh Talwar",
  "/contact": "Contact & Campus Desk",
}

const WORK_SECTION_TITLES: Record<string, string> = {
  "/work/prototypes": "Prototypes",
  "/work/funded-grants": "Funded Grants",
  "/work/grants": "Funded Grants",
  "/work/open-tracks": "Open Tracks",
  "/work/tracks": "Open Tracks",
}

function resolveRouteLabel(pathname: string): string {
  const lower = pathname.toLowerCase()
  if (WORK_SECTION_TITLES[lower]) return WORK_SECTION_TITLES[lower]
  if (lower.startsWith("/work/")) {
    const slug = pathname.slice("/work/".length).split("/")[0]
    return findPrototypeBySlug(slug)?.project.title || "Prototype Dossier"
  }
  if (lower.startsWith("/projects/")) {
    const slug = pathname.slice("/projects/".length).split("/")[0]
    return findPrototypeBySlug(slug)?.project.title || "Prototype Dossier"
  }
  if (lower.startsWith("/chronicle/")) {
    const slug = pathname.slice("/chronicle/".length).split("/")[0]
    return findChronicleBySlug(slug)?.entry.title || "Field Chronicle"
  }
  if (lower.startsWith("/register")) return "Event Registration"
  return ROUTE_TITLES[lower] || "DICE Lab"
}

function getReducedMotion(): boolean {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

const SHUTTER_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1]

interface RouteTransitionProps {
  children: (location: Location) => ReactNode
}

const ROUTE_SCROLL_TARGETS: Record<string, { id: string; offset: number }> = {
  "/research/publications": { id: "research-directory", offset: 92 },
  "/research/patents": { id: "research-directory", offset: 92 },
  "/contact": { id: "contact-desk", offset: 70 },
}

function resetRouteScroll(pathname: string) {
  const targetMeta = ROUTE_SCROLL_TARGETS[pathname.toLowerCase()]
  if (targetMeta) {
    requestAnimationFrame(() => {
      const target = document.getElementById(targetMeta.id)
      if (!target) {
        window.scrollTo({ top: 0, behavior: "auto" })
        return
      }
      const top = target.getBoundingClientRect().top + window.scrollY - targetMeta.offset
      window.scrollTo({ top: Math.max(0, top), behavior: "auto" })
    })
    return
  }
  window.scrollTo({ top: 0, behavior: "auto" })
}

/**
 * Dual caution-shutter wipe between routes, inspired by the opening DICE Lab intro.
 * Swaps the rendered route while closed so scroll resets occur cleanly behind the shutters.
 */
export function RouteTransition({ children }: RouteTransitionProps) {
  const location = useLocation()
  const [reducedMotion] = useState(getReducedMotion)
  const [trackedPath, setTrackedPath] = useState(location.pathname)
  const [displayLocation, setDisplayLocation] = useState(location)
  const [phase, setPhase] = useState<"idle" | "closing" | "hold" | "opening">("idle")
  const [targetLabel, setTargetLabel] = useState(() => resolveRouteLabel(location.pathname))

  if (location.pathname !== trackedPath) {
    setTrackedPath(location.pathname)
    setTargetLabel(resolveRouteLabel(location.pathname))
    if (reducedMotion) {
      setDisplayLocation(location)
      setPhase("idle")
    } else {
      setPhase("closing")
    }
  }

  useEffect(() => {
    resetRouteScroll(displayLocation.pathname)
    applyRouteSeo(displayLocation.pathname)
  }, [displayLocation])

  useEffect(() => {
    if (reducedMotion) return

    if (phase === "closing") {
      const swapTimer = window.setTimeout(() => {
        setDisplayLocation(location)
        setPhase("hold")
      }, 360)
      return () => clearTimeout(swapTimer)
    }

    if (phase === "hold") {
      const holdTimer = window.setTimeout(() => {
        setPhase("opening")
      }, 240)
      return () => clearTimeout(holdTimer)
    }

    if (phase === "opening") {
      const openTimer = window.setTimeout(() => {
        setPhase("idle")
      }, 400)
      return () => clearTimeout(openTimer)
    }
  }, [phase, location, reducedMotion])

  const isVisible = phase !== "idle"
  const isClosed = phase === "closing" || phase === "hold"
  const shutterDuration = phase === "opening" ? 0.38 : 0.36

  return (
    <>
      {children(displayLocation)}

      <AnimatePresence>
        {isVisible && (
          <div
            aria-hidden="true"
            className="fixed inset-0 z-[90] pointer-events-none flex flex-col overflow-hidden"
          >
            {/* Top shutter closes down over current page, holds briefly, then lifts off new page */}
            <motion.div
              key="route-top"
              initial={{ y: "-100%" }}
              animate={{ y: isClosed ? "0%" : "-100%" }}
              transition={{ duration: shutterDuration, ease: SHUTTER_EASE }}
              className="relative w-full h-1/2 bg-[#0D0D10] flex flex-col justify-end"
            >
              <div className="w-full flex items-center justify-center pb-5 px-4">
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-4"
                >
                  <DiceCubeGraphic className="w-11 h-9 sm:w-12 sm:h-10 shrink-0" />
                  <span className="font-display-dice text-sm sm:text-lg tracking-[0.22em] uppercase text-[#FAF8F4]">
                    {targetLabel}
                  </span>
                </motion.div>
              </div>
              <div className="h-2.5 w-full bg-hazard-stripe border-y border-black" />
            </motion.div>

            {/* Bottom shutter meets at center with matching caution fascia */}
            <motion.div
              key="route-bottom"
              initial={{ y: "100%" }}
              animate={{ y: isClosed ? "0%" : "100%" }}
              transition={{ duration: shutterDuration, ease: SHUTTER_EASE }}
              className="relative w-full h-1/2 bg-[#0D0D10] flex flex-col justify-start"
            >
              <div className="h-2.5 w-full bg-hazard-stripe border-b border-black" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
