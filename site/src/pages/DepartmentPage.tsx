import { useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { AlertCircle, CheckCircle2, GraduationCap, Mail, MapPin, Phone } from "lucide-react"
import { InstagramIcon, LinkedinIcon } from "@/components/BrandIcons"
import { NavbarDiceMark } from "@/components/DiceBrandMark"
import { ExternalLinkMark, ForwardMark } from "@/components/DiceIcons"
import { HazardBar } from "@/components/LabStripe"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { FaqSection } from "@/components/FaqSection"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  CONTACT_INFO,
  HOME_COPY,
  resolveMediaUrl,
  siteData,
} from "@/data/diceData"

export function DepartmentPage({ focusContact = false }: { focusContact?: boolean }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [submitting, setSubmitting] = useState(false)
  const [formStatus, setFormStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null)

  const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormStatus(null)

    if (contactEndpoint) {
      setSubmitting(true)
      try {
        const res = await fetch(contactEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
            source: "DICE Campus Desk",
          }),
        })
        if (!res.ok) throw new Error("Request failed")
        setFormStatus({ type: "ok", text: "Inquiry delivered to the DICE Campus Desk." })
        setForm({ name: "", email: "", message: "" })
      } catch {
        setFormStatus({
          type: "err",
          text: "Could not deliver via webhook. Please email dice@chitkara.edu.in or use the intake form.",
        })
      } finally {
        setSubmitting(false)
      }
      return
    }

    const subject = encodeURIComponent(`DICE Campus Inquiry from ${form.name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`
    )
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`
    setFormStatus({
      type: "ok",
      text: "Prepared email draft to dice@chitkara.edu.in in your mail app.",
    })
  }

  const deanDisplayName = siteData.staff.founder.name.replace("Talwaar", "Talwar")

  return (
    <Layout>
      <PageHeader
        indexLabel={focusContact ? "05 · Contact" : "04 · Department"}
        title={focusContact ? "Contact & Campus Desk" : "About the DICE Community"}
        subtitle={
          focusContact
            ? "Reach out with any student project, workshop, or collaboration inquiries."
            : HOME_COPY.aboutHeroSubtitle
        }
        meta="Chitkara University · Rajpura"
      />

      {/* Department Overview + Visual Quartet */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="inline-block bg-[#FACC15] text-[#111113] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
                Inside the Department
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                {HOME_COPY.whoWeAreHeading}
              </h2>
            </div>

            <p className="text-base sm:text-[17px] font-medium text-foreground leading-relaxed border-l-4 border-primary pl-4">
              The Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University brings together students and faculty mentors across Computer Science, Electronics, Electrical, Mechanical, and Design streams to build real-world hardware prototypes, assistive systems, and interdisciplinary solutions.
            </p>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Rather than keeping engineering confined to siloed theory, DICE gives students early hands-on lab access alongside mentorship for national hackathons, IIT techfest competitions, and industry collaborations. Through vocational project integration aligned with the Government of India&apos;s National Education Policy (NEP) 2020, learners explore applied R&amp;D from their very first year, develop cross-disciplinary confidence, and turn bold ideas into working builds and published patents.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  index: "01",
                  title: "Cross-Branch Teams",
                  detail: "Students collaborate across CSE, ECE, Electrical, and Mechanical streams.",
                },
                {
                  index: "02",
                  title: "Hands-On Fabrication",
                  detail: "Practical prototyping embedded directly into undergraduate study.",
                },
                {
                  index: "03",
                  title: "Industry & Patents",
                  detail: "Mentored for national hackathons, grants, and published filings.",
                },
              ].map((pillar) => (
                <div
                  key={pillar.index}
                  className="rounded-sm border border-border bg-card p-3.5 space-y-1"
                >
                  <span className="font-mono text-[11px] font-semibold text-brand-ink">
                    {pillar.index}
                  </span>
                  <h3 className="text-xs font-bold text-foreground uppercase tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-snug">{pillar.detail}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link to="/" className="inline-flex items-center hover:opacity-85 transition-opacity">
                <NavbarDiceMark className="h-9 w-auto text-foreground" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {[
              {
                src: siteData.aboutSliderImages[0],
                alt: "DICE students and Dean Dr. Rajneesh Talwar at Chitkara University",
                caption: "DICE Cohort · Chitkara Campus",
              },
              {
                src: "./media/events/maker-interaction-02.jpeg",
                alt: "Inside the physical DICE Lab workbench during Machina Inversa",
                caption: "Inside DICE Lab Floor",
              },
              {
                src: "./media/hero/hero-05-projects.jpg",
                alt: "DICE team winning the SIEP E-Bike Challenge Future Award",
                caption: "SIEP E-Bike Award Build",
              },
              {
                src: "./media/events/technovision-4-01.jpeg",
                alt: "DICE assistive mobility showcase at Technovision 4.0",
                caption: "Technovision 4.0 Showcase",
              },
            ].map((item) => (
              <div
                key={item.src}
                className="group relative aspect-[4/3] rounded-sm overflow-hidden border border-border bg-muted"
              >
                <img
                  src={resolveMediaUrl(item.src)}
                  alt={item.alt}
                  width={480}
                  height={360}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D0D10]/90 via-[#0D0D10]/45 to-transparent px-3 py-2">
                  <span className="font-mono text-[11px] font-medium text-[#FAF8F4]">
                    {item.caption}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Esteemed Staff */}
      <section className="bg-[#111113] text-[#FAF8F4]">
        <HazardBar height="beam" label="DEPARTMENT LEADERSHIP & FACULTY MENTORS" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-10">
          <div className="space-y-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FACC15]">
              Faculty Roster
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Our Esteemed Staff
            </h2>
          </div>

          {/* Dean Feature Row (Commanding scale) */}
          <div className="lab-reticle rounded-sm border border-white/20 bg-[#18181B] p-6 sm:p-9 flex flex-col md:flex-row items-center gap-8 sm:gap-10 max-w-5xl">
            <Link
              to="/about/dr-rajneesh-talwar"
              className="w-60 sm:w-68 h-72 sm:h-80 rounded-sm overflow-hidden border border-white/20 bg-black shrink-0 group"
              aria-label={`Open dedicated profile for ${deanDisplayName}`}
            >
              <img
                src={resolveMediaUrl(siteData.staff.founder.image)}
                alt={deanDisplayName}
                width={280}
                height={320}
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>
            <div className="space-y-4 text-center md:text-left">
              <span className="inline-block bg-[#DC2626] text-white px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider">
                Department Leadership
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                <Link
                  to="/about/dr-rajneesh-talwar"
                  className="hover:text-[#FACC15] transition-colors"
                >
                  {deanDisplayName}
                </Link>
              </h3>
              <div className="space-y-1 text-base text-zinc-300">
                {siteData.staff.founder.designations.map((d) => (
                  <p key={d}>{d}</p>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-4">
                <Link
                  to="/about/dr-rajneesh-talwar"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#FACC15] hover:bg-yellow-300 text-[#111113] px-5 text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                >
                  <span>Full Biography & Achievements</span>
                  <ForwardMark className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={siteData.staff.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-white/25 hover:bg-white hover:text-[#111113] text-white px-4 text-sm font-semibold transition-colors"
                >
                  <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn Profile</span>
                  <ExternalLinkMark className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Faculty Grid (Compact sibling cards) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl">
            {siteData.staff.members.map((member) => (
              <div
                key={member.name}
                className="rounded-md border border-white/15 bg-[#18181B] overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <div className="aspect-square bg-black overflow-hidden">
                    <img
                      src={resolveMediaUrl(member.image)}
                      alt={member.name}
                      width={280}
                      height={280}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-3.5 space-y-1">
                    <h3 className="font-bold text-sm sm:text-base text-white">{member.name}</h3>
                    {member.roles.map((r) => (
                      <p key={r} className="text-[11px] text-zinc-300 leading-snug">
                        {r}
                      </p>
                    ))}
                  </div>
                </div>
                {member.linkedin && (
                  <div className="px-3.5 pb-3 border-t border-white/10 pt-2">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[32px] items-center gap-1.5 text-xs font-semibold text-[#FACC15] hover:underline"
                    >
                      <LinkedinIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>LinkedIn</span>
                      <ExternalLinkMark className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Desk */}
      <section id="contact-desk" className="scroll-mt-[70px] max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block bg-[#111113] text-[#FACC15] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
              Reach Out
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed">
              Reach out to our department desk for student onboarding, project mentorship, or campus event inquiries.
            </p>

            <div className="space-y-3 pt-2 text-sm">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex min-h-[36px] items-center gap-3 font-medium hover:text-brand-ink transition-colors"
              >
                <Mail className="h-4 w-4 text-brand-ink shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex min-h-[36px] items-center gap-3 font-medium hover:text-brand-ink transition-colors"
              >
                <Phone className="h-4 w-4 text-brand-ink shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <div className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="h-4 w-4 text-brand-ink shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  {CONTACT_INFO.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-border bg-card px-4 py-2 text-xs font-semibold hover:border-foreground/40"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-brand-ink" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-border bg-card px-4 py-2 text-xs font-semibold hover:border-foreground/40"
              >
                <LinkedinIcon className="h-3.5 w-3.5 text-brand-ink" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={CONTACT_INFO.universityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-border bg-card px-4 py-2 text-xs font-semibold hover:border-foreground/40"
              >
                <GraduationCap className="h-3.5 w-3.5 text-brand-ink" aria-hidden="true" />
                <span>Chitkara University</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="lab-reticle rounded-sm border border-border bg-card p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="text-sm font-medium flex items-center gap-2.5"
                >
                  <span className="font-mono text-xs text-brand-ink">01</span>
                  <span>Your Name</span>
                </label>
                <Input
                  id="contact-name"
                  name="name"
                  required
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="min-h-[44px] rounded-sm"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="text-sm font-medium flex items-center gap-2.5"
                >
                  <span className="font-mono text-xs text-brand-ink">02</span>
                  <span>Email Address</span>
                </label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="email@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="min-h-[44px] rounded-sm"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-medium flex items-center gap-2.5"
                >
                  <span className="font-mono text-xs text-brand-ink">03</span>
                  <span>Message or Inquiry</span>
                </label>
                <Input
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Write your inquiry or track interest..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="min-h-[44px] rounded-sm"
                />
              </div>

              {formStatus && (
                <div
                  role="status"
                  className={`flex items-center gap-2 rounded-sm border px-4 py-3 text-sm ${
                    formStatus.type === "ok"
                      ? "border-emerald-600/35 bg-emerald-500/10 text-emerald-700"
                      : "border-destructive/30 bg-red-500/10 text-destructive"
                  }`}
                >
                  {formStatus.type === "ok" ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{formStatus.text}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[46px] rounded-sm bg-primary hover:bg-[#B91C1C] text-primary-foreground px-7 font-semibold"
                >
                  <span>{submitting ? "Sending Inquiry..." : "Send Inquiry"}</span>
                  <Mail className="ml-2 h-4 w-4" />
                </Button>

                <a
                  href={siteData.joinDiceFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-border bg-background hover:bg-secondary px-5 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors"
                >
                  <span>Open Student Intake Form</span>
                  <ExternalLinkMark className="h-3.5 w-3.5" />
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      <FaqSection />
    </Layout>
  )
}
