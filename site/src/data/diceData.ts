import rawSiteData from "./site-data.json"
import cmsTracks from "./cms-tracks.json"
import cmsResearch from "./cms-research.json"

export interface NavItem {
  title: string
  path: string
}

export interface EventItem {
  id: number
  title: string
  date: string
  content: string
  images: string[]
}

export interface WhatsForYouItem {
  type: "workshop" | "codathon" | "hackathon" | "seminar"
  name: string
  text: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface FooterSocial {
  type: string
  link: string
}

export interface FooterLink {
  name: string
  href: string
}

export interface FounderInfo {
  name: string
  designations: string[]
  image: string
  linkedin: string
}

export interface StaffMember {
  name: string
  roles: string[]
  image: string
  linkedin?: string
}

export interface PublicationItem {
  faculty: string
  title: string
  status: string
  database: string
}

export interface PatentRow {
  srNo: number
  title: string
  inventor: string
  department: string
  applicant: string
  filingDate: string
  applicationNo: string
  publicationDate: string
  journalNo: string
}

export interface FdpSlide {
  url: string
  caption: string
}

export interface FdpItem {
  id: number
  title: string
  date: string
  endDate: string
  description: string
  images: FdpSlide[]
}

export interface HackathonItem {
  sno: number
  name: string
  year: string
  description: string
  images: string[]
  videos?: string[]
  videoUrl?: string
  organizedBy?: string
  venue?: string
  participation?: string
}

export interface FundedProject {
  id: number
  name: string
  funding: string
  department: string
  sponsor: string
  sponsorLink: string
  year: string
  description: string
  mentor: string
  status: "Completed" | "Ongoing" | string
  mediaType: "image" | "video" | "link"
  mediaUrls: string[]
  projectLink?: string
}

export interface IndustrialVisitItem {
  title: string
  date: string
  content: string
  image_url: string
}

export interface ProjectSpec {
  spec: string
  desc: string
}

export interface ProjectItem {
  id: number
  title: string
  description: string
  specss?: string
  specs: ProjectSpec[]
  sdgs: number[]
  sdg_explanation: string[]
  images: string[]
}

export interface CompetitionItem {
  sno: number
  name: string
  date: string
  organizedBy: string
  venue: string
  participation: string
  description?: string
  images: string[]
}

export interface SiteData {
  navItems: NavItem[]
  mouLink: string
  joinDiceFormUrl: string
  openProjectsApplyUrl: string
  events: EventItem[]
  whatsForYou: WhatsForYouItem[][]
  faq: FaqItem[]
  footerSocials: FooterSocial[]
  footerLinks: FooterLink[]
  staff: {
    founder: FounderInfo
    members: StaffMember[]
  }
  aboutSliderImages: string[]
  research: {
    publications: PublicationItem[]
    patentsCards: unknown[]
    patentsTable: PatentRow[]
  }
  fdps: FdpItem[]
  hackathons: HackathonItem[]
  fundedProjects: FundedProject[]
  industrialVisits: IndustrialVisitItem[]
  upcomingEvents: Array<{
    eventName: string
    name: string
    eventDate: string
    eventDetail: string
    EventFormLink: string
  }>
  projects: ProjectItem[]
  openProjects: string[]
  competitions: CompetitionItem[]
}

// Known missing/404 upstream media files from the original GitHub Pages deployment
const KNOWN_BROKEN_PATHS = new Set<string>([
  "",
  "/DICE-WEBSITE/assets/dice.png",
  "./assets/FDP/2026-S4-2.jpeg",
  "./assets/projects/kickscooter4group.jpg",
  "./assets/events/SIH26-1.1.jpg",
  "./assets/events/SIH26-1.JPG",
  "./assets/events/SIH26-2.1.JPG",
  "./assets/events/SIH26-2.2.jpg",
  "./assets/events/SIH26-2.JPG",
  "./assets/events/SIH26-3.2.jpg",
  "./assets/events/SIH26-4.jpg",
  "./assets/events/SIH26-5.1.JPG",
  "/assets/hackathons/sih1.mp4",
  "/assets/hackathons/sih2.mp4",
  "/assets/hackathons/hackverse2024.mp4",
])

export function isKnownBrokenAsset(rawPath: string | undefined | null): boolean {
  if (!rawPath) return true
  return KNOWN_BROKEN_PATHS.has(rawPath.trim())
}

const baseData = rawSiteData as SiteData

const extraTracks = (cmsTracks.items as Array<{ title?: string; active?: boolean }>)
  .filter((t) => t.title?.trim() && t.active !== false)
  .map((t) => t.title!.trim())

const extraPubs = cmsResearch.publications as PublicationItem[]
const extraPatentsRaw = cmsResearch.patents as Array<Omit<PatentRow, "srNo">>
const basePatentsCount = baseData.research.patentsTable.length
const extraPatents: PatentRow[] = extraPatentsRaw.map((p, idx) => ({
  ...p,
  srNo: basePatentsCount + idx + 1,
}))

export const siteData: SiteData = {
  ...baseData,
  openProjects: [...extraTracks, ...baseData.openProjects],
  projects: baseData.projects.map((p) => {
    const valid = p.images.filter((img) => !isKnownBrokenAsset(img))
    return {
      ...p,
      images: valid.length > 0 ? valid : p.images,
    }
  }),
  research: {
    ...baseData.research,
    publications: [...extraPubs, ...baseData.research.publications],
    patentsTable: [...baseData.research.patentsTable, ...extraPatents],
  },
}

const EXTERNAL_ASSET_MAP: Record<string, string> = {
  "https://www.chitkara.edu.in/wp-content/themes/chitkara/images/CU_logo-5.svg":
    "external-assets/www.chitkara.edu.in_CU_logo-5.svg",
  "https://cdn.vectorstock.com/i/preview-1x/82/52/white-soft-light-background-vector-26318252.jpg":
    "external-assets/cdn.vectorstock.com_white-soft-light-background-vector-26318252.jpg",
  "https://img.freepik.com/free-vector/blurred-bokeh-banner-perfect-backdrop-your-creative-project-vector_1017-48613.jpg":
    "external-assets/img.freepik.com_blurred-bokeh-banner-perfect-backdrop-your-creative-project-vector_1017-48613.jpg",
  "https://lh5.googleusercontent.com/p/AF1QipNE9uw_rVqgH7aQEdIw1PjVERXRPItNwYNmoiOg=s709-k-no":
    "external-assets/lh5.googleusercontent.com_aboutHero-lh5-googleusercontent.jpg",
}

export function resolveMediaUrl(rawPath: string | undefined | null): string {
  if (!rawPath) return ""
  const trimmed = rawPath.trim()
  const base = import.meta.env.BASE_URL || "./"

  if (EXTERNAL_ASSET_MAP[trimmed]) {
    return `${base}${EXTERNAL_ASSET_MAP[trimmed]}`
  }

  // Fix upstream CSS path bugs where valid images exist under assets/slider/
  if (trimmed === "/public/assets/about45.jpg") {
    return `${base}assets/slider/about45.jpg`
  }
  if (trimmed === "/assests/slider/about2.jpg") {
    return `${base}assets/slider/about2.jpg`
  }

  if (trimmed.startsWith("/DICE-WEBSITE/")) {
    return `${base}${trimmed.slice("/DICE-WEBSITE/".length)}`
  }
  if (trimmed.startsWith("./")) {
    return `${base}${trimmed.slice(2)}`
  }
  if (trimmed.startsWith("/")) {
    return `${base}${trimmed.slice(1)}`
  }
  return trimmed
}

export const HERO_SLIDES = [
  "/DICE-WEBSITE/assets/heroBg-D4hjHADF.jpeg",
  "/DICE-WEBSITE/assets/herobg2-DV6JLKiJ.jpg",
  "/DICE-WEBSITE/assets/herobg3-D2XIS5WH.jpg",
  "/DICE-WEBSITE/assets/herobg4-26aHPs4N.jpg",
  "/DICE-WEBSITE/assets/herobg5-RL4lJ9Pp.jpg",
  "/DICE-WEBSITE/assets/herobg6-YXAYG6K2.jpg",
  "/DICE-WEBSITE/assets/herobg7-Dkmzc9wI.jpg",
  "/public/assets/about45.jpg",
  "/DICE-WEBSITE/assets/iit_ropar_ai_smart_farming-CobPyLxi.jpg",
  "/DICE-WEBSITE/assets/dice_ebike-B-pWb9LF.jpg",
]

export const CORE_MEDIA = {
  diceLogo: "/DICE-WEBSITE/assets/diceLogo-wKo7ckbU.png",
  chitkaraLogo:
    "https://www.chitkara.edu.in/wp-content/themes/chitkara/images/CU_logo-5.svg",
  introIllustration: "/DICE-WEBSITE/assets/image3-BFWtn3xe.webp",
  whatsForYouIllustration: "/DICE-WEBSITE/assets/image2-BZEpu3se.jpeg",
  showcaseVideo: "/DICE-WEBSITE/assets/DiceVid2-BtvY-_BM.mp4",
  pastEventsVideo: "/DICE-WEBSITE/assets/DiceVid3-DFfEgahO.mp4",
  researchChart: "./assets/chart.png",
  contactBackdrop:
    "https://img.freepik.com/free-vector/blurred-bokeh-banner-perfect-backdrop-your-creative-project-vector_1017-48613.jpg",
  blogsBackdrop:
    "https://cdn.vectorstock.com/i/preview-1x/82/52/white-soft-light-background-vector-26318252.jpg",
}

export const CONTACT_INFO = {
  email: "dice@chitkara.edu.in",
  phone: "+91 798 657 7702",
  phoneHref: "tel:+917986577702",
  addressLines: ["Chitkara University", "Rajpura, Punjab", "Location: India"],
  instagramUrl: "https://www.instagram.com/dice_cuiet/",
  linkedinUrl: "https://www.linkedin.com/in/dice-chitkara-university-12481b266/",
  universityUrl: "https://www.chitkara.edu.in/",
  coordinatorName: "Ms. Navneet",
  coordinatorPhone: "8146939181",
  coordinatorPhoneHref: "tel:+918146939181",
  upcomingEventsNotice:
    "To participate in upcoming events or ongoing build projects, contact Ms. Navneet at 8146939181.",
  upcomingMarqueeText:
    "Python · Arduino Uno · Raspberry Pi Workshops | Join & Build: Autonomous Grass Cutter · Drone-Based Campus Survey · E-Bike BLDC Motor Installation · Voice-Controlled Wheelchair · Smart Voice-Controlled Curtains · Smart Interacting Humanoid · Smart Vending Machine · DICE Mobile App - Interested students are welcome to participate!",
}

export const HOME_COPY = {
  heroTitle: "DICE",
  heroSubtitle: "DEPARTMENT OF INTERDISCIPLINARY COURSES IN ENGINEERING",
  deanText: "Dean: Dr. Rajneesh Talwar",
  introHeading: "Engineering Adventures: Where Dreams Take Flight!",
  introBody:
    "Welcome to the Department of Interdisciplinary Courses in Engineering! This place is all about sparking your imagination and helping you dive into the coolest parts of engineering. We're talking about doing exciting research, exploring new ideas for patents, and getting hands-on in workshops. It's like a playground for your brain, where you can discover what you're really good at and make amazing stuff happen. So, if you're ready to have fun while learning and push the limits of what you think is possible, then this is the place for you! Let's embark on this awesome engineering journey together!",
  aboutHeroTitle: "Welcome to the DICE community",
  aboutHeroSubtitle: "Where Ideas Meet Innovation",
  whoWeAreHeading: "Engineering Across Disciplines",
  whoWeAreBody:
    "The Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University fosters collaboration among students and faculty from diverse academic backgrounds. It encourages them to work together on interdisciplinary projects, competitions, and hackathons, thereby promoting cross-disciplinary competencies and futuristic career decisions. By providing a platform for interaction with industry professionals, DICE helps students make informed career choices and stay abreast of industry trends. This initiative aligns with the objectives of the Government of India's National Education Policy (NEP) 2020, which emphasizes vocational exposure for learners and the integration of vocational education into academic institutions. NEP 2020's mandate is expected to lead to significant growth in vocational education, making it accessible to millions of students across the country. DICE embodies a community of developers, innovators, and entrepreneurs dedicated to leveraging technology to create positive change and fostering collaboration, innovation, and creativity.",
  pastEventsTitle: "Some glimpse of our past events",
  pastEventsBody:
    "Embark on a visual journey through our past events, presented in a captivating video. Each scene offers a glimpse into our history, unfolding like a storybook. Experience our triumphs, setbacks, and the unfolding of time through dynamic imagery and narration. Dive into our narrative, where every frame reveals a piece of our collective heritage. Showcasing vibrant collaboration among students and faculty from diverse fields. Through projects, competitions, and industry engagements, DICE fosters innovation and cross-disciplinary learning, preparing students for dynamic career paths aligned with the evolving demands of the industry.",
}

export const QPS_APS_STATS = {
  qps: [
    { year: "2023", value: 25.25 },
    { year: "2024", value: 99.33 },
    { year: "2025", value: 16.65 },
    { year: "2026 (ongoing)", value: 21.1 },
  ],
  aps: [
    { year: "2023", value: 20.5 },
    { year: "2024", value: 31.33 },
    { year: "2025", value: 9.05 },
    { year: "2026 (ongoing)", value: 3 },
  ],
}

export const PARTNER_INSTITUTIONS = [
  { name: "Chitkara University", tag: "Host Institution" },
  { name: "IIT Mandi", tag: "Xpecto '25 & '26" },
  { name: "IIT Roorkee", tag: "Cognizance '26" },
  { name: "IIT Jodhpur", tag: "3rd Place EdTech" },
  { name: "IIT Ropar", tag: "Awadh-TIF Funded" },
  { name: "LNMIIT Jaipur", tag: "1st Place Plinth '25" },
  { name: "SAP University Alliances", tag: "Hackfest '24" },
  { name: "Shopclues", tag: "Smart Cataloging" },
  { name: "Punjab Pollution Control Board", tag: "Waste Reduction" },
  { name: "NewGen IEDC", tag: "Seed Grants" },
  { name: "CURIN", tag: "Agro Expo" },
  { name: "PSCST", tag: "Vigyaan Manthan" },
]

/** Converts any display title into a clean, lowercase, hyphen-separated URL slug. */
export function slugifyTitle(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

/** Generates a deterministic, URL-safe slug for any prototype build title. */
export function getPrototypeSlug(title: string): string {
  return slugifyTitle(title)
}

/** Looks up a prototype and its canonical lab index by URL slug. */
export function findPrototypeBySlug(
  slug: string | undefined
): { project: ProjectItem; index: number } | null {
  if (!slug) return null
  const normalized = slug.toLowerCase().trim()
  const index = siteData.projects.findIndex((p) => getPrototypeSlug(p.title) === normalized)
  if (index === -1) return null
  return { project: siteData.projects[index], index }
}
