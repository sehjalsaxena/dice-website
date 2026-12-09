import type { AnchorHTMLAttributes } from "react"
import { Link, useLocation } from "react-router-dom"
import { ExternalLink, Moon, Sun } from "lucide-react"
import PillNav from "@/components/PillNav"
import { useTheme } from "@/components/theme-provider"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import { CORE_MEDIA, resolveMediaUrl, siteData } from "@/data/diceData"

function RouterLinkAdapter({
  href = "/",
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href?: string }) {
  return <Link to={href} {...rest} />
}

export function Navbar() {
  const location = useLocation()
  const { setTheme } = useTheme()
  const resolvedTheme = useResolvedTheme()

  const activeNav = siteData.navItems.find(
    (item) => item.path.toLowerCase() === location.pathname.toLowerCase()
  )
  const activeHref = activeNav ? activeNav.path : "/"

  const pillItems = siteData.navItems.map((item) => ({
    label: item.title,
    href: item.path,
  }))

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          aria-label="DICE Home"
        >
          <img
            src={resolveMediaUrl(CORE_MEDIA.diceLogo)}
            alt="DICE Logo"
            className="h-9 sm:h-10 w-auto object-contain dark:brightness-110"
          />
        </Link>

        <div className="flex-1 flex justify-center min-w-0">
          <PillNav
            items={pillItems}
            activeHref={activeHref}
            linkComponent={RouterLinkAdapter}
            theme={resolvedTheme}
            layout="joined"
            size="sm"
            surface="none"
            hoverEffect="glide"
            indicator="pill"
            highlightColor="#dc2626"
            highlightTextColor="#ffffff"
            collapse="auto"
            intro={false}
            ariaLabel="Primary DICE Navigation"
            className="max-w-full"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={siteData.mouLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-red-500/35 bg-red-500/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white transition-colors"
            title="View DICE MOU Update on LinkedIn"
          >
            <span>MOU</span>
            <ExternalLink className="h-3 w-3" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card/80 text-muted-foreground hover:text-foreground hover:border-red-500/40 transition-colors cursor-pointer"
            aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
            title={`Toggle theme (shortcut: D)`}
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
