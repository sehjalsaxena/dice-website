import { lazy, Suspense, useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Menu, Search, X } from "lucide-react"
import { NavbarDiceMark } from "@/components/DiceBrandMark"
import { ExternalLinkMark } from "@/components/DiceIcons"
import { HazardBar } from "@/components/LabStripe"
import { siteData } from "@/data/diceData"
import { getLenisInstance } from "@/lib/lenis"

const QuickSearchDialog = lazy(() =>
  import("@/components/QuickSearchDialog").then((m) => ({ default: m.QuickSearchDialog }))
)

const PRIMARY_NAV = [
  { label: "Overview", path: "/", aliases: ["/"] },
  { label: "Work & Grants", path: "/work", aliases: ["/work", "/projects", "/funding"] },
  {
    label: "Chronicle",
    path: "/chronicle",
    aliases: ["/chronicle", "/event", "/hackathons", "/competitions", "/national", "/fdp"],
  },
  { label: "Research", path: "/research", aliases: ["/research"] },
  { label: "Department", path: "/about", aliases: ["/about"] },
  { label: "Contact", path: "/contact", aliases: ["/contact"] },
]

export function Navbar() {
  const location = useLocation()
  const prefersReducedMotion = useReducedMotion()
  const [openPath, setOpenPath] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const mobileOpen = openPath === location.pathname

  const currentPath = location.pathname.toLowerCase()
  const isActive = (aliases: string[]) =>
    aliases.some((a) => (a === "/" ? currentPath === "/" : currentPath.startsWith(a)))

  useEffect(() => {
    const onShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpenPath(null)
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener("keydown", onShortcut)
    return () => window.removeEventListener("keydown", onShortcut)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const lenis = getLenisInstance()
    const prevOverflow = document.body.style.overflow
    lenis?.stop()
    document.body.style.overflow = "hidden"

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null)
    }
    window.addEventListener("keydown", handleKey)

    return () => {
      window.removeEventListener("keydown", handleKey)
      document.body.style.overflow = prevOverflow
      lenis?.start()
    }
  }, [mobileOpen])

  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-backdrop"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={() => setOpenPath(null)}
            className="fixed inset-0 top-[70px] z-30 bg-[#111113]/35 backdrop-blur-[2px] lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <header className="fixed top-0 inset-x-0 z-40 border-b border-border bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#FACC15] focus:text-[#111113] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Top Physical DICE Lab Fascia Trim */}
      <HazardBar height="thin" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Vector Lockup */}
        <Link
          to="/"
          onClick={() => setOpenPath(null)}
          className="flex items-center gap-3 shrink-0 min-h-[44px]"
        >
          <NavbarDiceMark className="h-8 sm:h-9 w-auto text-foreground" />
          <span className="hidden xl:inline-flex items-center border-l border-border pl-3 font-display-dice text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
            DICE LAB
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.aliases)
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3 h-9 inline-flex items-center text-sm font-medium transition-colors rounded-sm ${
                  active
                    ? "text-foreground font-semibold bg-secondary/80"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-primary"
                    aria-hidden="true"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Integrated Actions */}
        <div className="flex items-center gap-1.5 shrink-0 lg:border-l lg:border-border/70 lg:pl-3">
          <button
            type="button"
            onClick={() => {
              setOpenPath(null)
              setSearchOpen(true)
            }}
            aria-label="Quick search (Ctrl+K)"
            title="Quick search (Ctrl+K)"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border/80 bg-transparent text-foreground hover:bg-secondary/80 hover:border-foreground/30 transition-colors"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href={siteData.mouLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-sm border border-border/80 bg-transparent hover:bg-secondary/80 hover:border-foreground/30 px-3 font-mono text-xs font-semibold uppercase tracking-wider text-foreground/85 hover:text-foreground transition-colors"
            title="Official MOU Announcement"
          >
            <span>MOU</span>
            <ExternalLinkMark className="h-3 w-3" />
          </a>

          <a
            href={siteData.joinDiceFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-sm bg-primary hover:bg-[#B91C1C] text-primary-foreground px-3.5 text-xs font-semibold transition-colors"
          >
            <span>Join DICE</span>
            <ExternalLinkMark className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpenPath((p) => (p === location.pathname ? null : location.pathname))}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex min-h-[40px] items-center gap-1.5 px-3 rounded-sm border border-border/80 bg-transparent text-foreground hover:bg-secondary/80 font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{mobileOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            key="mobile-nav-drawer"
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            data-lenis-prevent
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden border-t border-border bg-background px-4 py-3 max-h-[calc(100svh-70px)] overflow-y-auto overscroll-contain shadow-sm"
          >
            <div className="divide-y divide-border/60">
              {PRIMARY_NAV.map((item, idx) => {
                const active = isActive(item.aliases)
                const num = String(idx + 1).padStart(2, "0")
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setOpenPath(null)}
                    className={`flex items-center justify-between min-h-[46px] px-3 text-sm transition-colors ${
                      active
                        ? "border-l-2 border-primary bg-secondary/80 font-semibold text-foreground"
                        : "text-foreground/85 font-medium hover:bg-secondary/45 hover:text-foreground"
                    }`}
                  >
                    <span className="inline-flex items-center gap-3">
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          active ? "text-brand-ink font-semibold" : "text-muted-foreground"
                        }`}
                      >
                        {num}
                      </span>
                      <span>{item.label}</span>
                    </span>
                  </Link>
                )
              })}
            </div>

            <div className="sm:hidden pt-3 grid grid-cols-2 gap-2 border-t border-border mt-2">
              <a
                href={siteData.mouLink}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-sm border border-border px-3 text-xs font-semibold hover:bg-secondary/70"
              >
                <span>MOU</span>
                <ExternalLinkMark className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteData.joinDiceFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-sm bg-primary text-primary-foreground px-3 text-xs font-semibold hover:bg-[#B91C1C]"
              >
                <span>Join DICE</span>
                <ExternalLinkMark className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>

    {searchOpen && (
      <Suspense fallback={null}>
        <QuickSearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      </Suspense>
    )}
    </>
  )
}
