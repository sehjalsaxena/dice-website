import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import CountUp from "@/components/CountUp"
import { InstagramIcon, LinkedinIcon } from "@/components/BrandIcons"
import { CONTACT_INFO, CORE_MEDIA, resolveMediaUrl, siteData } from "@/data/diceData"

export function Footer() {
  const [visitorCount, setVisitorCount] = useState<number>(520)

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
        // Fallback to snapshot count
      }
    })()
    return () => {
      active = false
    }
  }, [])

  return (
    <footer className="border-t border-border bg-card text-card-foreground mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <Link to="/">
                <img
                  src={resolveMediaUrl(CORE_MEDIA.diceLogo)}
                  alt="DICE Logo"
                  className="h-10 w-auto object-contain dark:brightness-110"
                />
              </Link>
              <a
                href={CONTACT_INFO.universityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-white p-1.5 border border-border"
                title="Chitkara University"
              >
                <img
                  src={resolveMediaUrl(CORE_MEDIA.chitkaraLogo)}
                  alt="Chitkara University"
                  className="h-7 w-auto"
                />
              </a>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University — fostering interdisciplinary research, prototypes, patents, and national hackathon excellence aligned with NEP 2020.
            </p>

            <div className="inline-flex items-center gap-3 rounded-full border border-border bg-background px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Live Visitors
              </span>
              <span className="font-mono text-sm font-bold tabular-nums">
                <CountUp to={visitorCount} separator="," duration={1.4} />
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Sections
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-red-600 transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/work" className="text-muted-foreground hover:text-red-600 transition-colors">
                  Work & Funded Grants
                </Link>
              </li>
              <li>
                <Link to="/chronicle" className="text-muted-foreground hover:text-red-600 transition-colors">
                  Field Chronicle
                </Link>
              </li>
              <li>
                <Link to="/research" className="text-muted-foreground hover:text-red-600 transition-colors">
                  Research & Patents
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-red-600 transition-colors">
                  Department & Staff
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-red-600 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Connect
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2.5 text-muted-foreground hover:text-red-600 transition-colors"
              >
                <Mail className="h-4 w-4 text-red-600 shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-2.5 text-muted-foreground hover:text-red-600 transition-colors"
              >
                <Phone className="h-4 w-4 text-red-600 shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <div className="flex items-start gap-2.5 text-muted-foreground">
                <MapPin className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <span>Chitkara University, Rajpura, Punjab, India</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-3">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:border-red-500/40 hover:text-red-600 transition-colors"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>Instagram</span>
              </a>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:border-red-500/40 hover:text-red-600 transition-colors"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={siteData.mouLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:border-red-500/40 hover:text-red-600 transition-colors"
              >
                <span>MOU</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© 2024–2026 DICE CUIET, Chitkara University. All rights reserved.</p>
          <p className="font-mono">NEP 2020 • Interdisciplinary Engineering</p>
        </div>
      </div>
    </footer>
  )
}
