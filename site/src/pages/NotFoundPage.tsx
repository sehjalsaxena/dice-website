import { useEffect } from "react"
import { Link } from "react-router-dom"
import { ForwardMark } from "@/components/DiceIcons"
import { Layout } from "@/components/Layout"
import { Button } from "@/components/ui/button"

const QUICK_ROUTES = [
  { label: "Lab Overview", to: "/", desc: "Hero workbench, flagship builds & notices" },
  { label: "Work & Grants", to: "/work", desc: "Prototypes, funded grants & open tracks" },
  { label: "Field Chronicle", to: "/chronicle", desc: "Workshops, hackathons, visits & FDPs" },
  { label: "Research & Patents", to: "/research", desc: "Publications & 20 patent disclosures" },
  { label: "Department & Staff", to: "/about", desc: "Faculty, leadership & campus contact" },
]

export function NotFoundPage() {
  useEffect(() => {
    document.title = "404 · Page Not Found | DICE Chitkara University"
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (robots) robots.setAttribute("content", "noindex, follow")
    return () => {
      if (robots) robots.setAttribute("content", "index, follow")
    }
  }, [])

  return (
    <Layout>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-10">
        <div className="space-y-4 border-b border-border pb-8">
          <span className="inline-block bg-[#111113] text-[#FACC15] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em]">
            404 · Route Not Found
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
            This workbench bay does not exist.
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground leading-relaxed">
            The URL you opened is not mapped to an active DICE page, prototype dossier, or chronicle entry. Jump back into any main section below.
          </p>
          <div className="pt-2">
            <Button asChild size="lg">
              <Link to="/" className="gap-2">
                <span>Return to Overview</span>
                <ForwardMark className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {QUICK_ROUTES.map((route) => (
            <Link
              key={route.to}
              to={route.to}
              className="group lab-reticle rounded-sm border border-border bg-card p-5 space-y-2 hover:border-foreground/50 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 font-semibold text-foreground group-hover:text-brand-ink transition-colors">
                <span>{route.label}</span>
                <ForwardMark className="h-4 w-4 shrink-0" />
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {route.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  )
}
