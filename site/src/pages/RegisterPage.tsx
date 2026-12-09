import { useMemo, useState, type ChangeEvent, type FormEvent } from "react"
import { Link, useParams } from "react-router-dom"
import { AlertCircle, CheckCircle2 } from "lucide-react"
import { HazardBar } from "@/components/LabStripe"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CORE_MEDIA, resolveMediaUrl } from "@/data/diceData"

interface EventPayload {
  eventName: string
  scriptUrl: string
}

const FIELDS = [
  { label: "Name", name: "name", type: "text", placeholder: "Your Name" },
  { label: "Email", name: "email", type: "email", placeholder: "name@chitkara.edu.in" },
  { label: "Roll Number", name: "rollno", type: "text", placeholder: "University Roll No." },
  {
    label: "Hosteller / Day Scholar",
    name: "hostllerOrDayScholar",
    type: "text",
    placeholder: "Hosteller or Day Scholar",
  },
  { label: "Mobile Number", name: "mobile", type: "text", placeholder: "10-digit phone" },
  { label: "Branch", name: "branch", type: "text", placeholder: "e.g. CSE, ECE, ME" },
  { label: "Semester", name: "semester", type: "text", placeholder: "Current Semester" },
] as const

export function RegisterPage() {
  const { eventId } = useParams()

  const payload = useMemo<EventPayload>(() => {
    try {
      if (!eventId) return { eventName: "DICE Event", scriptUrl: "" }
      return JSON.parse(decodeURIComponent(eventId)) as EventPayload
    } catch {
      return { eventName: eventId || "DICE Event", scriptUrl: "" }
    }
  }, [eventId])

  const [form, setForm] = useState<Record<string, string>>({
    name: "",
    email: "",
    rollno: "",
    hostllerOrDayScholar: "",
    mobile: "",
    branch: "",
    semester: "",
  })
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus(null)

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus({ type: "err", text: "Please enter a valid email address." })
      return
    }
    if (!form.email.endsWith("@chitkara.edu.in")) {
      setStatus({
        type: "err",
        text: "Please enter an email from @chitkara.edu.in domain.",
      })
      return
    }
    if (!payload.scriptUrl) {
      setStatus({
        type: "err",
        text: "No submission endpoint configured for this preview route.",
      })
      return
    }

    const body = new FormData()
    Object.entries(form).forEach(([k, v]) => body.append(k, v))

    setSubmitting(true)
    try {
      await fetch(payload.scriptUrl, {
        method: "POST",
        mode: "no-cors",
        body,
      })
      setStatus({ type: "ok", text: "Registration successful." })
      setForm({
        name: "",
        email: "",
        rollno: "",
        hostllerOrDayScholar: "",
        mobile: "",
        branch: "",
        semester: "",
      })
    } catch {
      setStatus({ type: "err", text: "Error submitting form. Please try again." })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border bg-background">
        <HazardBar height="beam" />
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="min-h-[44px] inline-flex items-center">
            <img
              src={resolveMediaUrl(CORE_MEDIA.diceLogo)}
              alt="DICE Logo"
              width={132}
              height={50}
              className="h-9 w-auto object-contain rounded-sm bg-white p-1 border border-border/60"
            />
          </Link>
          <Link
            to="/chronicle"
            className="min-h-[44px] inline-flex items-center font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground"
          >
            Back to Chronicle
          </Link>
        </div>
      </header>

      <main className="flex-1 px-4 py-10 flex items-center justify-center">
        <div className="lab-reticle w-full max-w-xl rounded-sm border border-border bg-card overflow-hidden">
          <div className="bg-[#111113] text-[#FAF8F4] p-6 border-b border-black space-y-1">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FACC15]">
              Event Registration
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold">
              Register for: {payload.eventName}
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
            {FIELDS.map((field, idx) => {
              const inputId = `reg-${field.name}`
              return (
                <div key={field.name} className="space-y-1.5">
                  <label
                    htmlFor={inputId}
                    className="text-sm font-medium flex items-center gap-2.5"
                  >
                    <span className="font-mono text-xs text-brand-ink">0{idx + 1}</span>
                    <span>{field.label}</span>
                  </label>
                  <Input
                    id={inputId}
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    value={form[field.name]}
                    onChange={handleChange}
                    required
                    className="min-h-[44px] rounded-sm"
                  />
                </div>
              )
            })}

            {status && (
              <div
                role="alert"
                className={`flex items-center gap-2 rounded-sm px-4 py-3 text-sm ${
                  status.type === "ok"
                    ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30"
                    : "bg-red-500/10 text-destructive border border-destructive/30"
                }`}
              >
                {status.type === "ok" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <Button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[46px] rounded-sm bg-primary hover:bg-[#B91C1C] text-primary-foreground font-semibold"
            >
              {submitting ? "Submitting registration..." : "Submit Registration"}
            </Button>
          </form>
        </div>
      </main>
    </div>
  )
}
