import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ExternalLink, Mail, MapPin, Phone, Users } from "lucide-react"
import { InstagramIcon, LinkedinIcon } from "@/components/BrandIcons"
import CountUp from "@/components/CountUp"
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
        // Keep extracted snapshot count (520) when offline
      }
    })()
    return () => {
      active = false
    }
  }, [])

  return (
    <footer className="relative border-t border-border bg-card/60 text-card-foreground mt-20">
      {/* Floating Live Visitor Counter */}
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10">
        <div
          role="status"
          aria-live="polite"
          className="inline-flex items-center gap-3 rounded-full border border-red-500/40 bg-gradient-to-r from-red-600 to-rose-600 px-5 py-2 text-white shadow-lg shadow-red-600/25"
        >
          <Users className="h-4 w-4 opacity-90" />
          <span className="text-[11px] font-semibold uppercase tracking-widest opacity-90">
            Visitors
          </span>
          <span className="font-mono text-sm font-bold tabular-nums">
            <CountUp to={visitorCount} separator="," duration={1.4} />
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <img
                src={resolveMediaUrl(CORE_MEDIA.diceLogo)}
                alt="DICE Logo"
                className="h-11 w-auto object-contain dark:brightness-110"
              />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University — fostering interdisciplinary innovation, EVs, IoT, robotics, patents, and research aligned with NEP 2020.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background hover:border-red-500/50 hover:text-red-500 transition-colors"
                aria-label="DICE Instagram"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background hover:border-red-500/50 hover:text-red-500 transition-colors"
                aria-label="DICE LinkedIn"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={CONTACT_INFO.universityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium hover:border-red-500/50 hover:text-red-500 transition-colors"
              >
                <span>Chitkara University</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Explore DICE
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {siteData.navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-muted-foreground hover:text-red-500 transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={siteData.mouLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted-foreground hover:text-red-500 transition-colors"
                >
                  MOU <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Reach Us
            </h3>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-red-500 transition-colors"
            >
              <Mail className="h-4 w-4 text-red-500 shrink-0" />
              <span>{CONTACT_INFO.email}</span>
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-red-500 transition-colors"
            >
              <Phone className="h-4 w-4 text-red-500 shrink-0" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
            <div className="flex items-start gap-2.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
              <span>Chitkara University, Rajpura, Punjab, India</span>
            </div>
            <div className="pt-2">
              <a
                href={siteData.joinDiceFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:underline"
              >
                Apply to Join DICE Core / Community
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© 2024–2026 DICE CUIET, Chitkara University. All rights reserved.</p>
          <p>Department of Interdisciplinary Courses in Engineering</p>
        </div>
      </div>
    </footer>
  )
}
