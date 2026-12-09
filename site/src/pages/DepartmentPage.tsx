import { useEffect, useState, type FormEvent } from "react"
import { ArrowUpRight, GraduationCap, Mail, MapPin, Phone } from "lucide-react"
import AnimatedContent from "@/components/AnimatedContent"
import { InstagramIcon, LinkedinIcon } from "@/components/BrandIcons"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { FaqSection } from "@/components/FaqSection"
import { Badge } from "@/components/ui/badge"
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

  useEffect(() => {
    if (!focusContact) return
    const el = document.getElementById("contact-desk")
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 120)
    }
  }, [focusContact])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    window.open(siteData.joinDiceFormUrl, "_blank", "noopener,noreferrer")
  }

  return (
    <Layout>
      <PageHeader
        indexLabel={focusContact ? "05 / CONTACT" : "04 / DEPARTMENT"}
        title={focusContact ? "Contact & Campus Desk" : "About the DICE Community"}
        subtitle={
          focusContact
            ? "We'd love to hear from you! Reach out with any project, event, or collaboration inquiries."
            : HOME_COPY.aboutHeroSubtitle
        }
        meta="Chitkara University • Rajpura"
      />

      {/* Who We Are + Visual Quartet */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <Badge variant="outline" className="font-mono text-xs border-red-500/35 text-red-600">
              NEP 2020 Aligned
            </Badge>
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
                className="h-12 w-auto object-contain dark:brightness-110"
              />
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border bg-muted">
              <img
                src={resolveMediaUrl(siteData.aboutSliderImages[0])}
                alt="DICE community showcase 1"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border bg-muted">
              <img
                src={resolveMediaUrl(siteData.aboutSliderImages[1])}
                alt="DICE community showcase 2"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border bg-muted">
              <img
                src={resolveMediaUrl(CORE_MEDIA.introIllustration)}
                alt="Engineering adventures"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border bg-muted">
              <img
                src={resolveMediaUrl(CORE_MEDIA.whatsForYouIllustration)}
                alt="What's for you at DICE"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Esteemed Staff */}
      <section className="border-y border-border bg-card/60 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="space-y-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-red-600">
              Leadership & Mentors
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Our Esteemed Staff
            </h2>
          </div>

          {/* Dean Feature Row */}
          <AnimatedContent distance={20} duration={0.5}>
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-8 max-w-3xl">
              <div className="w-44 h-52 rounded-2xl overflow-hidden border border-border bg-muted shrink-0">
                <img
                  src={resolveMediaUrl(siteData.staff.founder.image)}
                  alt={siteData.staff.founder.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="space-y-3 text-center sm:text-left">
                <Badge className="bg-red-600 text-white">Department Leadership</Badge>
                <h3 className="text-2xl font-bold">{siteData.staff.founder.name}</h3>
                <div className="space-y-0.5 text-sm text-muted-foreground">
                  {siteData.staff.founder.designations.map((d) => (
                    <p key={d}>{d}</p>
                  ))}
                </div>
                <a
                  href={siteData.staff.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:underline pt-1"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </AnimatedContent>

          {/* Faculty Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteData.staff.members.map((member, idx) => (
              <AnimatedContent key={member.name} distance={18} duration={0.45} delay={idx * 0.05}>
                <div className="rounded-2xl border border-border bg-card overflow-hidden flex flex-col justify-between h-full">
                  <div>
                    <div className="aspect-[4/5] bg-muted overflow-hidden">
                      <img
                        src={resolveMediaUrl(member.image)}
                        alt={member.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="p-5 space-y-1.5">
                      <h3 className="font-bold text-lg">{member.name}</h3>
                      {member.roles.map((r) => (
                        <p key={r} className="text-xs text-muted-foreground">
                          {r}
                        </p>
                      ))}
                    </div>
                  </div>
                  {member.linkedin && (
                    <div className="px-5 pb-5">
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:underline"
                      >
                        <LinkedinIcon className="h-3.5 w-3.5" />
                        <span>LinkedIn</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Desk */}
      <section id="contact-desk" className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-red-600">
              Reach Out
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed">
              We'd love to hear from you! Feel free to reach out to us with any questions, feedback, or project inquiries.
            </p>

            <div className="space-y-4 pt-2 text-sm">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-3 font-medium hover:text-red-600 transition-colors"
              >
                <Mail className="h-4 w-4 text-red-600 shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-3 font-medium hover:text-red-600 transition-colors"
              >
                <Phone className="h-4 w-4 text-red-600 shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <div className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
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
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold hover:border-red-500/40"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-red-600" />
                <span>Instagram</span>
              </a>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold hover:border-red-500/40"
              >
                <LinkedinIcon className="h-3.5 w-3.5 text-red-600" />
                <span>LinkedIn</span>
              </a>
              <a
                href={CONTACT_INFO.universityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold hover:border-red-500/40"
              >
                <GraduationCap className="h-3.5 w-3.5 text-red-600" />
                <span>Chitkara University</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2.5">
                  <span className="font-mono text-xs text-red-600">01</span>
                  <span>What's your name</span>
                </label>
                <Input
                  name="name"
                  required
                  placeholder="Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="h-11 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2.5">
                  <span className="font-mono text-xs text-red-600">02</span>
                  <span>What's your Email</span>
                </label>
                <Input
                  name="email"
                  type="email"
                  required
                  placeholder="email@mail.com *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="h-11 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2.5">
                  <span className="font-mono text-xs text-red-600">03</span>
                  <span>What's your message</span>
                </label>
                <Input
                  name="message"
                  required
                  placeholder="Hello, wanted to join you *"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="h-11 rounded-xl"
                />
              </div>

              <Button type="submit" size="lg" className="rounded-full bg-red-600 hover:bg-red-700 text-white px-8">
                Submit via DICE Form <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </section>

      <FaqSection />
    </Layout>
  )
}
