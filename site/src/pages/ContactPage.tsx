import { useState, type FormEvent } from "react"
import {
  ArrowUpRight,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react"
import { InstagramIcon, LinkedinIcon } from "@/components/BrandIcons"
import AnimatedContent from "@/components/AnimatedContent"
import SpotlightCard from "@/components/SpotlightCard"
import StarBorder from "@/components/StarBorder"
import { Layout } from "@/components/Layout"
import { PageHeader } from "@/components/PageHeader"
import { Input } from "@/components/ui/input"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import {
  CONTACT_INFO,
  CORE_MEDIA,
  resolveMediaUrl,
  siteData,
} from "@/data/diceData"

export function ContactPage() {
  const theme = useResolvedTheme()
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    window.open(siteData.joinDiceFormUrl, "_blank", "noopener,noreferrer")
  }

  return (
    <Layout>
      <div className="relative">
        <div
          className="fixed inset-0 -z-20 opacity-[0.06] dark:opacity-[0.05] bg-cover bg-center pointer-events-none"
          style={{
            backgroundImage: `url(${resolveMediaUrl(CORE_MEDIA.contactBackdrop)})`,
          }}
        />

        <PageHeader
          eyebrow="Get in Touch"
          title="Contact Us"
          subtitle="We'd love to hear from you! Feel free to reach out to us with any questions, feedback, or inquiries."
        />

        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form */}
            <div className="lg:col-span-7">
              <AnimatedContent distance={24} duration={0.6}>
                <SpotlightCard
                  theme={theme}
                  spotlightColor="rgba(220, 38, 38, 0.16)"
                  className="p-6 sm:p-10 rounded-3xl border border-border/80"
                >
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground flex items-center gap-3">
                        <span className="font-mono text-xs text-red-500">01</span>
                        <span>What's your name</span>
                      </label>
                      <Input
                        name="name"
                        type="text"
                        required
                        placeholder="Name *"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="h-12 rounded-xl"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground flex items-center gap-3">
                        <span className="font-mono text-xs text-red-500">02</span>
                        <span>What's your Email</span>
                      </label>
                      <Input
                        name="email"
                        type="email"
                        required
                        placeholder="email@mail.com *"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="h-12 rounded-xl"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground flex items-center gap-3">
                        <span className="font-mono text-xs text-red-500">03</span>
                        <span>What's your message</span>
                      </label>
                      <Input
                        name="message"
                        type="text"
                        required
                        placeholder="Hello, wanted to join you *"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="h-12 rounded-xl"
                      />
                    </div>

                    <div className="pt-2">
                      <StarBorder
                        as="button"
                        type="submit"
                        theme={theme}
                        color="#ef4444"
                        trailColor="#f97316"
                        backgroundColor="#dc2626"
                        textColor="#ffffff"
                        radius={14}
                        className="w-full sm:w-52 font-semibold"
                      >
                        <span>Submit Inquiry</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </StarBorder>
                      <p className="mt-2.5 text-xs text-muted-foreground">
                        Opens the official DICE Google Form to record your inquiry.
                      </p>
                    </div>
                  </form>
                </SpotlightCard>
              </AnimatedContent>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <AnimatedContent distance={24} duration={0.6} delay={0.1}>
                <SpotlightCard
                  theme={theme}
                  spotlightColor="rgba(220, 38, 38, 0.14)"
                  className="p-6 sm:p-8 rounded-3xl border border-border/80 space-y-8"
                >
                  <div className="space-y-3">
                    <h2 className="text-xs font-semibold uppercase tracking-widest text-red-500">
                      Contact Details
                    </h2>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="flex items-center gap-3 text-base font-medium hover:text-red-500 transition-colors"
                    >
                      <Mail className="h-4 w-4 text-red-500 shrink-0" />
                      <span>{CONTACT_INFO.email}</span>
                    </a>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="flex items-center gap-3 text-base font-medium hover:text-red-500 transition-colors"
                    >
                      <Phone className="h-4 w-4 text-red-500 shrink-0" />
                      <span>{CONTACT_INFO.phone}</span>
                    </a>
                  </div>

                  <div className="space-y-2 border-t border-border/60 pt-6">
                    <h2 className="text-xs font-semibold uppercase tracking-widest text-red-500">
                      Address
                    </h2>
                    <div className="flex items-start gap-3 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                      <div>
                        {CONTACT_INFO.addressLines.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-border/60 pt-6">
                    <h2 className="text-xs font-semibold uppercase tracking-widest text-red-500">
                      Socials
                    </h2>
                    <div className="flex flex-col gap-2.5 text-sm">
                      <a
                        href={CONTACT_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 text-muted-foreground hover:text-pink-500 transition-colors"
                      >
                        <InstagramIcon className="h-4 w-4" />
                        <span>Instagram</span>
                      </a>
                      <a
                        href={CONTACT_INFO.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 text-muted-foreground hover:text-blue-500 transition-colors"
                      >
                        <LinkedinIcon className="h-4 w-4" />
                        <span>LinkedIn</span>
                      </a>
                      <a
                        href={CONTACT_INFO.universityUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 text-muted-foreground hover:text-red-500 transition-colors"
                      >
                        <GraduationCap className="h-4 w-4" />
                        <span>Chitkara University</span>
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </AnimatedContent>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
