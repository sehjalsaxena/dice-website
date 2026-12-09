import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import { CORE_MEDIA, resolveMediaUrl, siteData } from "@/data/diceData"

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
  const [mobileOpen, setMobileOpen] = useState(false)

  const currentPath = location.pathname.toLowerCase()
  const isActive = (aliases: string[]) =>
    aliases.some((a) => (a === "/" ? currentPath === "/" : currentPath.startsWith(a)))

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 shrink-0"
          aria-label="DICE Overview"
        >
          <img
            src={resolveMediaUrl(CORE_MEDIA.diceLogo)}
            alt="DICE Logo"
            className="h-9 w-auto object-contain dark:brightness-110"
          />
          <span className="hidden xl:inline-block h-4 w-px bg-border" />
          <span className="hidden xl:inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Chitkara Lab
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.aliases)
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors rounded-lg ${
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-3.5 -bottom-[13px] h-[2px] bg-red-600 rounded-full" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={siteData.mouLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hover:text-red-600 hover:border-red-500/40 transition-colors"
            title="Official MOU Announcement"
          >
            <span>MOU</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>

          <a
            href={siteData.joinDiceFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 text-xs font-semibold transition-colors"
          >
            <span>Join DICE</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            aria-label="Toggle color theme"
            title="Toggle theme (shortcut: D)"
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4 space-y-1">
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.aliases)
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-xl px-4 py-2.5 text-sm font-medium ${
                  active
                    ? "bg-red-600 text-white"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                {item.label}
              </Link>
            )
          })}
          <div className="pt-3 flex items-center gap-2 border-t border-border mt-3">
            <a
              href={siteData.mouLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center rounded-xl border border-border py-2 text-xs font-semibold"
            >
              MOU Post ↗
            </a>
            <a
              href={siteData.joinDiceFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center rounded-xl bg-red-600 text-white py-2 text-xs font-semibold"
            >
              Join DICE ↗
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
