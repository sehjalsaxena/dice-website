import { findChronicleBySlug } from "@/data/chronicleData"
import { findPrototypeBySlug } from "@/data/diceData"

interface SeoMeta {
  title: string
  description: string
}

const DEFAULT_SEO: SeoMeta = {
  title: "DICE | Department of Interdisciplinary Courses in Engineering",
  description:
    "Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University: hardware prototypes, patents, funded grants, workshops, and faculty research.",
}

const STATIC_SEO: Record<string, SeoMeta> = {
  "/": DEFAULT_SEO,
  "/work": {
    title: "Prototypes | DICE Lab, Chitkara University",
    description:
      "Inspect 9 hardware and IoT prototypes engineered by DICE students and faculty at Chitkara University.",
  },
  "/work/prototypes": {
    title: "Prototypes | DICE Lab, Chitkara University",
    description:
      "Inspect 9 hardware and IoT prototypes engineered by DICE students and faculty at Chitkara University.",
  },
  "/work/funded-grants": {
    title: "Funded Grants | DICE Lab, Chitkara University",
    description:
      "Explore ₹11.5L in externally funded hardware and AI-smart farming projects backed by NewGen IEDC and IIT Ropar.",
  },
  "/work/grants": {
    title: "Funded Grants | DICE Lab, Chitkara University",
    description:
      "Explore ₹11.5L in externally funded hardware and AI-smart farming projects backed by NewGen IEDC and IIT Ropar.",
  },
  "/work/open-tracks": {
    title: "Open Student Build Tracks | DICE Lab, Chitkara University",
    description:
      "Apply to join 8 active interdisciplinary student engineering teams inside DICE Lab.",
  },
  "/chronicle": {
    title: "Field Chronicle | DICE Lab, Chitkara University",
    description:
      "Browse 56 archived DICE workshops, hackathons, IIT techfest wins, industrial visits, and faculty development programmes.",
  },
  "/research": {
    title: "Research & Patents | DICE Lab, Chitkara University",
    description:
      "Peer-reviewed SCI, SCIE, and Scopus publications alongside 20 published patents filed by DICE faculty and scholars.",
  },
  "/research/publications": {
    title: "Publications | DICE Lab, Chitkara University",
    description:
      "Indexed SCI, SCIE, and Scopus research papers authored by DICE faculty and researchers.",
  },
  "/research/patents": {
    title: "Published Patents | DICE Lab, Chitkara University",
    description:
      "Directory of 20 published Indian patent filings engineered inside the DICE Lab at Chitkara University.",
  },
  "/about": {
    title: "Department & Staff | DICE Lab, Chitkara University",
    description:
      "Learn about DICE's interdisciplinary community, faculty mentors, and campus desk at Chitkara University.",
  },
  "/about/dr-rajneesh-talwar": {
    title: "Prof. (Dr.) Rajneesh Talwar | Dean, DICE Chitkara University",
    description:
      "Profile, academic pedigree, U.S. & Indian patents, mentored grants, and campus leadership of Dean Dr. Rajneesh Talwar.",
  },
  "/dean": {
    title: "Prof. (Dr.) Rajneesh Talwar | Dean, DICE Chitkara University",
    description:
      "Profile, academic pedigree, U.S. & Indian patents, mentored grants, and campus leadership of Dean Dr. Rajneesh Talwar.",
  },
  "/contact": {
    title: "Contact & Campus Desk | DICE Lab, Chitkara University",
    description:
      "Contact the DICE department desk at Chitkara University, Rajpura for student onboarding, labs, and collaborations.",
  },
}

function upsertMeta(selector: string, attrName: "name" | "property", attrValue: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

/** Updates document title and social/search meta tags to reflect the active route. */
export function applyRouteSeo(pathname: string) {
  if (typeof document === "undefined") return
  const lower = pathname.toLowerCase()
  let meta: SeoMeta | undefined = STATIC_SEO[lower]

  if (!meta && (lower.startsWith("/work/") || lower.startsWith("/projects/"))) {
    const slug = pathname.split("/").filter(Boolean)[1]
    const match = findPrototypeBySlug(slug)
    if (match) {
      meta = {
        title: `${match.project.title} | DICE Prototypes`,
        description:
          match.project.description ||
          `${match.project.title} hardware prototype engineered in the DICE Lab at Chitkara University.`,
      }
    }
  }

  if (!meta && lower.startsWith("/chronicle/")) {
    const slug = pathname.slice("/chronicle/".length).split("/")[0]
    const match = findChronicleBySlug(slug)
    if (match) {
      const snippet = match.entry.body.replace(/\s+/g, " ").trim().slice(0, 155)
      meta = {
        title: `${match.entry.title} | DICE Field Chronicle`,
        description: snippet || `${match.entry.categoryLabel} · ${match.entry.date}`,
      }
    }
  }

  const finalMeta = meta || DEFAULT_SEO
  document.title = finalMeta.title
  upsertMeta('meta[name="description"]', "name", "description", finalMeta.description)
  upsertMeta('meta[property="og:title"]', "property", "og:title", finalMeta.title)
  upsertMeta('meta[property="og:description"]', "property", "og:description", finalMeta.description)
  upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", finalMeta.title)
  upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", finalMeta.description)
}
