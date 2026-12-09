import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Mail, MapPin, Phone, Play } from "lucide-react"
import { InstagramIcon, LinkedinIcon } from "@/components/BrandIcons"
import { ExternalLinkMark } from "@/components/DiceIcons"
import { useLabIntro } from "@/components/LabIntroContext"
import { HazardBar } from "@/components/LabStripe"
import { CONTACT_INFO, CORE_MEDIA, resolveMediaUrl, siteData } from "@/data/diceData"

export function Footer() {
  const [visitorCount, setVisitorCount] = useState<number>(520)
  const { replayIntro } = useLabIntro()

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const res = await fetch("https://dicewebsite.goatcounter.com/counter/TOTAL.json")
        if (!res.ok) return
        const data = (await res.json()) as { count?: string }
        const numeric = Number(String(data.count || "").replace(/[^0-9]/g, ""))
        if (active && Number.isFinite(numeric) && numeric > 0) {
          setVisitorCount(numeric)
        }
      } catch {
        // Retain snapshot baseline if offline
      }
    })()
    return () => {
      active = false
    }
  }, [])

  return (
    <footer className="border-t border-border bg-card text-card-foreground mt-16">
      <HazardBar height="beam" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Identity Block */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/" className="min-h-[44px] inline-flex items-center">
                <img
                  src={resolveMediaUrl(CORE_MEDIA.diceLogo)}
                  alt="DICE Logo"
                  width={158}
                  height={60}
                  className="h-10 w-auto object-contain rounded-sm bg-white p-1 border border-border/60"
                />
              </Link>
              <a
                href={CONTACT_INFO.universityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center rounded-sm bg-white p-1.5 border border-border"
                title="Chitkara University"
              >
                <img
                  src={resolveMediaUrl(CORE_MEDIA.chitkaraLogo)}
                  alt="Chitkara University"
                  width={110}
                  height={28}
                  className="h-7 w-auto"
                />
              </a>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University: student hardware builds, patents, industry grants, and NEP 2020 interdisciplinary courses.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex min-h-[40px] items-center gap-2.5 rounded-sm border border-border bg-background px-3.5 py-1.5">
                <span className="h-2 w-2 bg-emerald-600 shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  GoatCounter Visitors
                </span>
                <span className="font-mono text-sm font-bold tabular-nums text-foreground">
                  {visitorCount.toLocaleString()}
                </span>
              </div>

              <button
                type="button"
                onClick={replayIntro}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-border bg-background px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#FACC15] hover:text-[#111113] hover:border-[#FACC15] transition-colors"
              >
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                <span>Replay Lab Intro</span>
              </button>
            </div>
          </div>

          {/* Navigation Index */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Sections
            </h2>
            <ul className="space-y-1 text-sm">
              {[
                { label: "Overview", to: "/" },
                { label: "Work & Funded Grants", to: "/work" },
                { label: "Field Chronicle", to: "/chronicle" },
                { label: "Research & Patents", to: "/research" },
                { label: "Department & Staff", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-[36px] items-center text-muted-foreground hover:text-brand-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Campus Lab Desk */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Campus Lab Desk
            </h2>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex min-h-[36px] items-center gap-2.5 text-muted-foreground hover:text-brand-ink transition-colors"
              >
                <Mail className="h-4 w-4 text-brand-ink shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex min-h-[36px] items-center gap-2.5 text-muted-foreground hover:text-brand-ink transition-colors"
              >
                <Phone className="h-4 w-4 text-brand-ink shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <div className="flex items-start gap-2.5 text-muted-foreground py-1">
                <MapPin className="h-4 w-4 text-brand-ink shrink-0 mt-0.5" aria-hidden="true" />
                <span>Chitkara University, Rajpura, Punjab, India</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-border px-3.5 py-2 text-xs font-medium hover:border-foreground/40 hover:text-brand-ink transition-colors"
              >
                <InstagramIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-border px-3.5 py-2 text-xs font-medium hover:border-foreground/40 hover:text-brand-ink transition-colors"
              >
                <LinkedinIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={siteData.mouLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-border px-3.5 py-2 text-xs font-medium hover:border-foreground/40 hover:text-brand-ink transition-colors"
              >
                <span>MOU Post</span>
                <ExternalLinkMark className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© 2024-2026 DICE CUIET, Chitkara University. All rights reserved.</p>
          <p className="font-mono">NEP 2020 · Interdisciplinary Engineering</p>
        </div>
      </div>
    </footer>
  )
}
