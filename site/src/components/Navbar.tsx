import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, Moon, Sun, X } from "lucide-react"
import { NavbarDiceMark } from "@/components/DiceBrandMark"
import { ExternalLinkMark } from "@/components/DiceIcons"
import { HazardBar } from "@/components/LabStripe"
import { useTheme } from "@/components/theme-provider"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import { siteData } from "@/data/diceData"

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
  const { setTheme } = useTheme()
  const resolvedTheme = useResolvedTheme()
  const [openPath, setOpenPath] = useState<string | null>(null)
  const mobileOpen = openPath === location.pathname

  const currentPath = location.pathname.toLowerCase()
  const isActive = (aliases: string[]) =>
    aliases.some((a) => (a === "/" ? currentPath === "/" : currentPath.startsWith(a)))

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  useEffect(() => {
    if (!mobileOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null)
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [mobileOpen])

  return (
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
          aria-label="DICE Overview"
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
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-primary dark:bg-[#FACC15]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Integrated Actions */}
        <div className="flex items-center gap-1.5 shrink-0 lg:border-l lg:border-border/70 lg:pl-3">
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
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border/80 bg-transparent text-foreground hover:bg-secondary/80 hover:border-foreground/30 transition-colors"
            aria-label={
              resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title="Toggle color theme"
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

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
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-border bg-background px-4 py-4 space-y-1.5 max-h-[calc(100vh-70px)] overflow-y-auto"
        >
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.aliases)
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setOpenPath(null)}
                className={`flex items-center justify-between min-h-[44px] rounded-sm px-4 text-sm font-medium ${
                  active
                    ? "bg-[#111113] text-[#FACC15] dark:bg-[#FACC15] dark:text-[#111113] font-semibold"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span className="font-mono text-[11px] uppercase tracking-wider">
                    Current
                  </span>
                )}
              </Link>
            )
          })}

          <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 border-t border-border mt-3">
            <a
              href={siteData.mouLink}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-sm border border-border py-2 text-xs font-semibold"
            >
              <span>MOU Announcement</span>
              <ExternalLinkMark className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteData.joinDiceFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-sm bg-primary text-primary-foreground py-2 text-xs font-semibold"
            >
              <span>Join DICE Form</span>
              <ExternalLinkMark className="h-3.5 w-3.5" />
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
