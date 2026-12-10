import { useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowLeft,
  Award,
  BookOpen,
  Cpu,
  Expand,
  FileBadge2,
  GraduationCap,
  Landmark,
} from "lucide-react"
import { LinkedinIcon } from "@/components/BrandIcons"
import { ExternalLinkMark, ForwardMark } from "@/components/DiceIcons"
import { GalleryOverlayNav } from "@/components/GalleryControls"
import { HazardBar } from "@/components/LabStripe"
import { Layout } from "@/components/Layout"
import { Badge } from "@/components/ui/badge"
import { useSwipeNavigation } from "@/hooks/useSwipeNavigation"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { resolveMediaUrl, siteData } from "@/data/diceData"

interface DeanGalleryFrame {
  src: string
  title: string
  date: string
  caption: string
}

const DEAN_GALLERY: DeanGalleryFrame[] = [
  {
    src: "./media/hero/hero-05-projects.jpg",
    title: "SIEP E-Bike Challenge 2023 Future Award",
    date: "2023",
    caption:
      "With Pro-Chancellor Dr. Madhu Chitkara and the DICE student engineering squad beside their award-winning custom electric motorcycle.",
  },
  {
    src: "./media/hero/hero-09-ai-smart-farming.jpg",
    title: "IIT Ropar AWaDH-TIF National Recognition",
    date: "2024",
    caption:
      "Honoured at IIT Ropar (Top 4 nationwide in the Researcher Category Ideathon) alongside Dr. Madhu Chitkara and Dr. Manvinder Sharma.",
  },
  {
    src: "./media/events/maker-interaction-02.jpeg",
    title: "Mentoring on the DICE Lab Floor",
    date: "Feb 2026",
    caption:
      "Joining undergraduate builders right on the DICE workbench floor during the reverse-engineering session.",
  },
  {
    src: "./media/events/chronicle-gallery-07.webp",
    title: "6th Bharatiya Vigyan Sammelan & Expo",
    date: "Dec 2023",
    caption:
      "Representing Chitkara University as invited Judge and Punjab State Coordinator at Science City, Ahmedabad.",
  },
  {
    src: "./media/hero/hero-02-workbench.jpg",
    title: "Engineer's Day DICE Cohort",
    date: "Sep 2023",
    caption:
      "Standing at the heart of the DICE student builders celebrating Engineer's Day podium finishes on campus.",
  },
  {
    src: "./media/events/technovision-4-01.jpeg",
    title: "Technovision 4.0 Assistive Mobility Showcase",
    date: "2025",
    caption:
      "Guiding DICE student teams demonstrating the Smart Electric Wheelchair and hardware builds on campus.",
  },
]

const RESEARCH_DOMAINS = [
  "Silicon Carbide Power Devices",
  "Fiber Optic Point Sensors",
  "Wireless Sensor Networks (WSN)",
  "Internet of Things (IoT)",
  "Electric Mobility & EV Retrofits",
  "Artificial Intelligence & Deep Learning",
  "Blockchain & Distributed Ledgers",
  "Interdisciplinary Engineering Pedagogy",
]

function formatInventorNames(raw: string): string {
  return raw.toLowerCase().replace(/\b([a-z])/g, (_, ch: string) => ch.toUpperCase())
}

export function DeanProfilePage() {
  const [galleryIdx, setGalleryIdx] = useState<number | null>(null)

  const displayName = siteData.staff.founder.name.replace("Talwaar", "Talwar")
  const deanPatents = siteData.research.patentsTable.filter((p) =>
    /talwar/i.test(p.inventor)
  )
  const deanGrants = siteData.fundedProjects.filter((g) => /talwar/i.test(g.mentor))
  const highlightedPatents = deanPatents.slice(0, 6)
  const activePhoto = galleryIdx !== null ? DEAN_GALLERY[galleryIdx] : null
  const gallerySwipe = useSwipeNavigation(
    () => setGalleryIdx((i) => (i === null ? 0 : (i + 1) % DEAN_GALLERY.length)),
    () =>
      setGalleryIdx((i) =>
        i === null ? 0 : (i - 1 + DEAN_GALLERY.length) % DEAN_GALLERY.length
      ),
    galleryIdx !== null
  )

  return (
    <Layout>
      {/* Editorial Obsidian Masthead */}
      <section className="relative bg-[#111113] text-[#FAF8F4] border-b border-white/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/about"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-white/20 bg-white/5 hover:bg-white hover:text-[#111113] px-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Department & Staff</span>
            </Link>

            <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
              /about/dr-rajneesh-talwar
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Portrait Column */}
            <div className="lg:col-span-4">
              <div className="lab-reticle rounded-sm border border-white/20 bg-[#18181B] overflow-hidden max-w-sm mx-auto lg:mx-0">
                <div className="aspect-[4/5] bg-black overflow-hidden">
                  <img
                    src={resolveMediaUrl(siteData.staff.founder.image)}
                    alt={displayName}
                    width={420}
                    height={525}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="px-4 py-3 border-t border-white/15 bg-[#111113] flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FACC15]">
                    Dean · DICE CUIET
                  </span>
                  <span className="font-mono text-[11px] text-zinc-300">Chitkara University</span>
                </div>
              </div>
            </div>

            {/* Narrative Intro Column */}
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-3">
                <span className="inline-block bg-[#DC2626] text-white px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em]">
                  Academic Leader · Inventor · Student Mentor
                </span>
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.06]">
                  {displayName}
                </h1>
                <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-[#FACC15]">
                  {siteData.staff.founder.designations.join(" · ")}
                </p>
              </div>

              <p className="text-base sm:text-lg text-zinc-200 leading-relaxed max-w-3xl border-l-4 border-[#FACC15] pl-5">
                Engineering education comes alive when students move beyond textbook diagrams, take apart everyday hardware on campus workbenches, and carry working prototypes to national platforms.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={siteData.staff.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#FACC15] hover:bg-yellow-300 text-[#111113] px-5 text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                >
                  <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
                  <span>Connect on LinkedIn</span>
                  <ExternalLinkMark className="h-3.5 w-3.5" />
                </a>
                <Link
                  to="/work/prototypes"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-white/25 hover:bg-white hover:text-[#111113] text-white px-5 text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                >
                  <span>Explore Student Builds</span>
                  <ForwardMark className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics Band */}
      <section className="border-b border-border bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-border">
          {[
            {
              value: `${deanPatents.length}/${siteData.research.patentsTable.length}`,
              label: "DICE Patents Co-Invented",
              note: "Joint filings with faculty & student innovators",
            },
            {
              value: "₹11.5L",
              label: "Funded Grants Mentored",
              note: `${deanGrants.length} NewGen IEDC & IIT Ropar awards`,
            },
            {
              value: "20+ Yrs",
              label: "Academic Leadership",
              note: "Teaching, doctoral supervision & deanship",
            },
            {
              value: "3 FDPs",
              label: "National Faculty Editions",
              note: "IoT, Python, AI, AR/VR & Blockchain tracks",
            },
          ].map((item) => (
            <div key={item.label} className="py-7 px-4 sm:px-6 space-y-1">
              <div className="font-display-dice text-2xl sm:text-3xl text-brand-ink tabular-nums">
                {item.value}
              </div>
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                {item.label}
              </div>
              <p className="text-xs text-muted-foreground">{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Academic Journey & Research Footprint */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Academic Roots & Leadership Career */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="inline-block bg-[#FACC15] text-[#111113] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
                Biography & Academic Pedigree
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                From Silicon Carbide Devices to Campus-Wide Hardware Culture
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>
                Prior to steering <span className="font-semibold text-foreground">DICE</span> and{" "}
                <span className="font-semibold text-foreground">CSE Examination</span> at Chitkara University, Dr. Rajneesh Talwar held senior institutional leadership roles across Punjab, serving as Director and Principal at Chandigarh Engineering College (Jhanjeri) alongside department leadership at RIMT, mentoring postgraduate M.Tech and Ph.D. scholars across electronics and computing systems.
              </p>
              <p>
                Within Chitkara University, he shaped DICE into an open-workbench engineering hub where first-year undergraduates dismantle commercial hardware in{" "}
                <span className="font-semibold text-foreground">Machina Inversa</span>, engineer electric mobility builds and assistive IoT devices, and transition from introductory breadboards to deployable campus and industry prototypes.
              </p>
              <p>
                He also leads interdisciplinary student delegations to national hackathons across IITs and NITs, anchors joint academic conferences with Panjab University, FPTU-Vietnam, and NTU-UK, and convenes national Faculty Development Programs empowering educators with applied AI, IoT, and hardware workflows.
              </p>
            </div>

            {/* Education Timeline Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-sm border border-border bg-card p-5 space-y-1.5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-brand-ink">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Ph.D. · 2010</span>
                </div>
                <h3 className="font-bold text-base text-foreground">
                  Electronics & Communication
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Thapar University, Patiala. High-power SiC semiconductor device modeling and sensor physics.
                </p>
              </div>
              <div className="rounded-sm border border-border bg-card p-5 space-y-1.5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-brand-ink">
                  <Landmark className="h-4 w-4" aria-hidden="true" />
                  <span>M.Tech · 2002</span>
                </div>
                <h3 className="font-bold text-base text-foreground">
                  Thapar University, Patiala
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Postgraduate specialization in Electronics & Communication systems before entering academic leadership.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Research Focus, U.S. Patent & Scholarly Publishing */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-sm border border-border bg-card p-6 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>Research & Engineering Domains</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {RESEARCH_DOMAINS.map((domain) => (
                  <Badge key={domain} variant="secondary" className="text-xs py-1 px-2.5">
                    {domain}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="rounded-sm border border-border bg-card p-6 space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Notable Recognition & Publishing</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                <li className="border-l-2 border-primary pl-3">
                  <span className="font-semibold text-foreground">Granted U.S. Patent:</span>{" "}
                  Inventor of the <em>Fiber Optic Point Temperature Sensor</em> (filed 2005).
                </li>
                <li className="border-l-2 border-primary pl-3">
                  <span className="font-semibold text-foreground">Peer-Reviewed Publications:</span>{" "}
                  Published in <em>IEEE Transactions on Industrial Informatics</em>, <em>IEEE Internet of Things Journal</em>, and <em>Sensors</em>, plus IGI Global chapters on deep-learning Brain-Computer Interfaces.
                </li>
                <li className="border-l-2 border-primary pl-3">
                  <span className="font-semibold text-foreground">Technical Committees:</span>{" "}
                  Technical Program Committee contributor and peer reviewer across international IEEE and multidisciplinary engineering symposia.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Photographic Chronicle Gallery */}
        <div className="space-y-6 pt-6 border-t border-border">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-2">
              <span className="inline-block bg-[#111113] text-[#FACC15] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
                Moments From Campus & National Stages
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                With DICE Builders, Partners & Dignitaries
              </h2>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              Click any photo to inspect full screen
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEAN_GALLERY.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setGalleryIdx(idx)}
                className="group text-left rounded-sm border border-border bg-card hover:border-foreground/50 overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div className="relative aspect-[16/10] w-full bg-muted overflow-hidden">
                  <img
                    src={resolveMediaUrl(photo.src)}
                    alt={photo.title}
                    width={640}
                    height={400}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-2.5 right-2.5 min-h-[36px] min-w-[36px] rounded-sm bg-[#111113]/85 text-white inline-flex items-center justify-center group-hover:bg-[#FACC15] group-hover:text-[#111113] transition-colors border border-white/20">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-brand-ink font-semibold uppercase">{photo.date}</span>
                    <span className="text-muted-foreground">0{idx + 1}</span>
                  </div>
                  <h3 className="font-bold text-base text-foreground group-hover:text-brand-ink transition-colors">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                    {photo.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Mentored Grants + Selected Patents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-border">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Grants Mentored ({deanGrants.length})</span>
              </div>
              <Link
                to="/work/funded-grants"
                className="font-mono text-xs font-semibold text-foreground hover:text-brand-ink hover:underline"
              >
                Open Grants -&gt;
              </Link>
            </div>

            <div className="space-y-3">
              {deanGrants.map((grant) => (
                <div
                  key={grant.id}
                  className="rounded-sm border border-border bg-card p-4 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <h3 className="font-bold text-sm text-foreground">{grant.name}</h3>
                    <p className="text-xs text-muted-foreground">{grant.sponsor}</p>
                  </div>
                  <div className="text-right shrink-0 space-y-1">
                    <div className="font-mono text-sm font-bold text-brand-ink">
                      {grant.funding}
                    </div>
                    <Badge variant="secondary" className="font-mono text-[10px]">
                      {grant.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
                <FileBadge2 className="h-4 w-4" aria-hidden="true" />
                <span>Selected Patents ({deanPatents.length} Filed in Archive)</span>
              </div>
              <Link
                to="/research/patents"
                className="font-mono text-xs font-semibold text-foreground hover:text-brand-ink hover:underline"
              >
                All Patents -&gt;
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlightedPatents.map((pat) => (
                <div
                  key={pat.srNo}
                  className="rounded-sm border border-border bg-card p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="bg-[#FACC15] text-[#111113] px-2 py-0.5 font-semibold">
                      Patent {String(pat.srNo).padStart(2, "0")}
                    </span>
                    <span className="text-muted-foreground">{pat.applicationNo}</span>
                  </div>
                  <h3 className="font-bold text-sm text-foreground leading-snug line-clamp-2">
                    {pat.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {formatInventorNames(pat.inventor)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Compact Footer Navigation Strip */}
        <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/about"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-border bg-card hover:bg-secondary px-4 text-xs font-mono font-semibold uppercase tracking-wider text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Our Esteemed Staff</span>
          </Link>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/chronicle"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-border bg-card hover:bg-secondary px-4 text-xs font-mono font-semibold uppercase tracking-wider text-foreground transition-colors"
            >
              <span>Open Field Chronicle</span>
              <ForwardMark className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Photo Lightbox */}
      <Dialog open={galleryIdx !== null} onOpenChange={() => setGalleryIdx(null)}>
        <DialogContent
          className="w-[95vw] sm:max-w-5xl max-h-[92vh] p-0 overflow-hidden bg-[#111113] border-white/15"
          closeButtonClassName="top-4 right-4 text-white/90 hover:text-[#111113] hover:bg-[#FACC15] border border-white/25 bg-[#111113]/90"
        >
          <HazardBar height="thin" />
          {activePhoto && (
            <div className="p-5 sm:p-6 space-y-4 text-[#FAF8F4]">
              <DialogHeader className="pr-10">
                <DialogTitle className="text-white">{activePhoto.title}</DialogTitle>
                <DialogDescription className="text-zinc-300">
                  {activePhoto.caption}
                </DialogDescription>
              </DialogHeader>
              <div
                {...gallerySwipe}
                className="relative w-full h-[64vh] sm:h-[70vh] max-h-[700px] bg-[#1C1A1E] rounded-sm overflow-hidden flex items-center justify-center touch-pan-y"
              >
                <img
                  src={resolveMediaUrl(activePhoto.src)}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-70 brightness-90 pointer-events-none select-none"
                />
                <img
                  src={resolveMediaUrl(activePhoto.src)}
                  alt={activePhoto.title}
                  className="relative z-[1] w-full h-full object-contain"
                />
                <GalleryOverlayNav
                  current={galleryIdx ?? 0}
                  total={DEAN_GALLERY.length}
                  onPrev={() =>
                    setGalleryIdx((i) =>
                      i === null ? 0 : (i - 1 + DEAN_GALLERY.length) % DEAN_GALLERY.length
                    )
                  }
                  onNext={() =>
                    setGalleryIdx((i) => (i === null ? 0 : (i + 1) % DEAN_GALLERY.length))
                  }
                  prevLabel="Previous photo"
                  nextLabel="Next photo"
                />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  )
}
