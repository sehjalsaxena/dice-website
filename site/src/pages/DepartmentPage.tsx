import { useEffect, useState, type FormEvent } from "react"
import { CheckCircle2, GraduationCap, Mail, MapPin, Phone } from "lucide-react"
import { InstagramIcon, LinkedinIcon } from "@/components/BrandIcons"
import { ExternalLinkMark } from "@/components/DiceIcons"
import { HazardBar } from "@/components/LabStripe"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { FaqSection } from "@/components/FaqSection"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  CONTACT_INFO,
  CORE_MEDIA,
  HOME_COPY,
  resolveMediaUrl,
  siteData,
} from "@/data/diceData"

export function DepartmentPage({ focusContact = false }: { focusContact?: boolean }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [submittedNote, setSubmittedNote] = useState(false)

  useEffect(() => {
    if (!focusContact) return
    const el = document.getElementById("contact-desk")
    if (!el) return
    const timer = window.setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 340)
    return () => clearTimeout(timer)
  }, [focusContact])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmittedNote(true)
    window.open(siteData.joinDiceFormUrl, "_blank", "noopener,noreferrer")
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

      {/* Who We Are + Visual Quartet */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block bg-[#FACC15] text-[#111113] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
              NEP 2020 Aligned
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              {HOME_COPY.whoWeAreHeading}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              {HOME_COPY.whoWeAreBody}
            </p>
            <div className="pt-2">
              <img
                src={resolveMediaUrl(CORE_MEDIA.diceLogo)}
                alt="DICE Logo"
                width={158}
                height={60}
                className="h-12 w-auto object-contain rounded-sm bg-white p-1.5 border border-border/60"
              />
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-border bg-muted">
              <img
                src={resolveMediaUrl(siteData.aboutSliderImages[0])}
                alt="DICE community showcase 1"
                width={480}
                height={360}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-border bg-muted">
              <img
                src={resolveMediaUrl(siteData.aboutSliderImages[1])}
                alt="DICE community showcase 2"
                width={480}
                height={360}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-border bg-muted">
              <img
                src={resolveMediaUrl(CORE_MEDIA.introIllustration)}
                alt="Engineering adventures"
                width={480}
                height={360}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-border bg-muted">
              <img
                src={resolveMediaUrl(CORE_MEDIA.whatsForYouIllustration)}
                alt="What is inside DICE"
                width={480}
                height={360}
                className="w-full h-full object-cover"
              />
            </div>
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

          {/* Dean Feature Row */}
          <div className="lab-reticle rounded-sm border border-white/15 bg-[#18181B] p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-8 max-w-3xl">
            <div className="w-44 h-52 rounded-sm overflow-hidden border border-white/15 bg-black shrink-0">
              <img
                src={resolveMediaUrl(siteData.staff.founder.image)}
                alt={deanDisplayName}
                width={176}
                height={208}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="space-y-3 text-center sm:text-left">
              <span className="inline-block bg-[#DC2626] text-white px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider">
                Department Leadership
              </span>
              <h3 className="text-2xl font-bold text-white">{deanDisplayName}</h3>
              <div className="space-y-0.5 text-sm text-zinc-300">
                {siteData.staff.founder.designations.map((d) => (
                  <p key={d}>{d}</p>
                ))}
              </div>
              <a
                href={siteData.staff.founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#FACC15] hover:underline pt-1"
              >
                <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn Profile</span>
                <ExternalLinkMark className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Faculty Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteData.staff.members.map((member) => (
              <div
                key={member.name}
                className="rounded-md border border-white/15 bg-[#18181B] overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <div className="aspect-[4/5] bg-black overflow-hidden">
                    <img
                      src={resolveMediaUrl(member.image)}
                      alt={member.name}
                      width={400}
                      height={500}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <h3 className="font-bold text-lg text-white">{member.name}</h3>
                    {member.roles.map((r) => (
                      <p key={r} className="text-xs text-zinc-300">
                        {r}
                      </p>
                    ))}
                  </div>
                </div>
                {member.linkedin && (
                  <div className="px-5 pb-4 border-t border-white/10 pt-3">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#FACC15] hover:underline"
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

        <HazardBar height="beam" />
      </section>

      {/* Contact Desk */}
      <section id="contact-desk" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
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

              {submittedNote && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-sm border border-emerald-600/35 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-400"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Opened official DICE student form in a new tab.</span>
                </div>
              )}

              <Button
                type="submit"
                className="min-h-[46px] rounded-sm bg-primary hover:bg-[#B91C1C] text-primary-foreground px-7 font-semibold"
              >
                <span>Open DICE Intake Form</span>
                <ExternalLinkMark className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </section>

      <FaqSection />
    </Layout>
  )
}
