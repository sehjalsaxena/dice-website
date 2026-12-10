import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowRight, BookOpen, Cpu, FileBadge2, Layers, Search, Sparkles, User } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { CHRONICLE_ENTRIES } from "@/data/chronicleData"
import { getPrototypeSlug, siteData } from "@/data/diceData"

interface SearchEntry {
  id: string
  title: string
  subtitle: string
  category: "Prototype" | "Grant" | "Track" | "Chronicle" | "Publication" | "Patent" | "Page"
  to: string
  keywords: string
}

const CATEGORY_ICONS = {
  Prototype: Cpu,
  Grant: Sparkles,
  Track: Layers,
  Chronicle: BookOpen,
  Publication: BookOpen,
  Patent: FileBadge2,
  Page: User,
} as const

interface QuickSearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function QuickSearchDialog({ open, onOpenChange }: QuickSearchDialogProps) {
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [selectedIdx, setSelectedIdx] = useState(0)

  const index = useMemo<SearchEntry[]>(() => {
    const pages: SearchEntry[] = [
      {
        id: "page-overview",
        title: "Overview",
        subtitle: "DICE Lab home, flagship prototypes & output telemetry",
        category: "Page",
        to: "/",
        keywords: "home overview dice chitkara lab",
      },
      {
        id: "page-dean",
        title: "Prof. (Dr.) Rajneesh Talwar",
        subtitle: "Dean DICE · Profile, patents, funded grants & biography",
        category: "Page",
        to: "/about/dr-rajneesh-talwar",
        keywords: "dean rajneesh talwar profile faculty leadership",
      },
      {
        id: "page-dept",
        title: "Department & Faculty",
        subtitle: "Interdisciplinary engineering tracks, staff roster & FAQ",
        category: "Page",
        to: "/about",
        keywords: "department staff faculty about nep",
      },
      {
        id: "page-contact",
        title: "Contact & Campus Lab Desk",
        subtitle: "Reach Ms. Navneet, dice@chitkara.edu.in or campus office",
        category: "Page",
        to: "/contact",
        keywords: "contact desk email phone navneet",
      },
    ]

    const prototypes: SearchEntry[] = siteData.projects.map((p) => ({
      id: `proto-${p.id}`,
      title: p.title,
      subtitle: p.description || "Hardware & IoT prototype built in DICE",
      category: "Prototype",
      to: `/work/${getPrototypeSlug(p.title)}`,
      keywords: `${p.title} ${p.description} prototype`,
    }))

    const grants: SearchEntry[] = siteData.fundedProjects.map((g) => ({
      id: `grant-${g.id}`,
      title: g.name,
      subtitle: `${g.funding} · ${g.sponsor} · Mentor: ${g.mentor}`,
      category: "Grant",
      to: "/work/funded-grants",
      keywords: `${g.name} ${g.sponsor} ${g.mentor} ${g.funding} grant`,
    }))

    const tracks: SearchEntry[] = siteData.openProjects.map((name, i) => ({
      id: `track-${i}`,
      title: name,
      subtitle: "Open student interdisciplinary build track",
      category: "Track",
      to: "/work/open-tracks",
      keywords: `${name} open track join build`,
    }))

    const chronicle: SearchEntry[] = CHRONICLE_ENTRIES.map((c) => ({
      id: `chron-${c.uid}`,
      title: c.title,
      subtitle: `${c.categoryLabel} · ${c.date}${c.venue ? ` · ${c.venue}` : ""}`,
      category: "Chronicle",
      to: `/chronicle/${c.slug}`,
      keywords: `${c.title} ${c.categoryLabel} ${c.venue || ""} ${c.date}`,
    }))

    const publications: SearchEntry[] = siteData.research.publications.map((pub, i) => ({
      id: `pub-${i}`,
      title: pub.title,
      subtitle: `${pub.database} · ${pub.faculty}`,
      category: "Publication",
      to: "/research/publications",
      keywords: `${pub.title} ${pub.faculty} ${pub.database} paper`,
    }))

    const patents: SearchEntry[] = siteData.research.patentsTable.map((pat) => ({
      id: `pat-${pat.srNo}`,
      title: pat.title,
      subtitle: `App ${pat.applicationNo} · ${pat.inventor}`,
      category: "Patent",
      to: "/research/patents",
      keywords: `${pat.title} ${pat.inventor} ${pat.applicationNo} patent`,
    }))

    return [
      ...pages,
      ...prototypes,
      ...grants,
      ...tracks,
      ...chronicle,
      ...publications,
      ...patents,
    ]
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return index.slice(0, 10)
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
      .slice(0, 14)
  }, [index, query])

  const clampedIdx = Math.min(selectedIdx, Math.max(0, results.length - 1))

  const goToResult = (item: SearchEntry | undefined) => {
    if (!item) return
    onOpenChange(false)
    setQuery("")
    navigate(item.to)
  }

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedIdx((i) => (results.length === 0 ? 0 : (i + 1) % results.length))
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedIdx((i) =>
          results.length === 0 ? 0 : (i - 1 + results.length) % results.length
        )
      } else if (e.key === "Enter" && results[clampedIdx]) {
        e.preventDefault()
        goToResult(results[clampedIdx])
      }
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  })

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next)
        if (!next) setQuery("")
      }}
    >
      <DialogContent className="w-[95vw] sm:max-w-2xl p-0 overflow-hidden bg-card border-border gap-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Quick Search DICE Lab</DialogTitle>
          <DialogDescription>
            Search prototypes, grants, events, publications, patents, and pages.
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-3 border-b border-border px-4 py-3 pr-12 bg-background">
          <Search className="h-4 w-4 text-brand-ink shrink-0" aria-hidden="true" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedIdx(0)
            }}
            placeholder="Search prototypes, patents, chronicle events, or faculty..."
            aria-label="Search prototypes, patents, events, or faculty"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center rounded-sm border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground shrink-0">
            ESC
          </kbd>
        </div>

        <div
          data-lenis-prevent
          className="max-h-[60vh] overflow-y-auto overscroll-contain divide-y divide-border/60"
        >
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              No matching DICE records found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => {
              const Icon = CATEGORY_ICONS[item.category]
              const selected = idx === clampedIdx
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={() => goToResult(item)}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                    selected
                      ? "bg-secondary/80 border-l-2 border-primary"
                      : "hover:bg-secondary/45"
                  }`}
                >
                  <div className="min-w-0 flex items-start gap-3">
                    <Icon
                      className={`h-4 w-4 shrink-0 mt-0.5 ${
                        selected ? "text-brand-ink" : "text-muted-foreground"
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-foreground truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm border border-border bg-background text-muted-foreground">
                      {item.category}
                    </span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 ${
                        selected ? "text-brand-ink" : "text-muted-foreground/60"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              )
            })
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
