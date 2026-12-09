import { useMemo, useState, type ChangeEvent, type FormEvent } from "react"
import { Link, useParams } from "react-router-dom"
import { AlertCircle, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CORE_MEDIA, resolveMediaUrl } from "@/data/diceData"

interface EventPayload {
  eventName: string
  scriptUrl: string
}

const FIELDS = [
  { label: "Name", name: "name", type: "text" },
  { label: "Email", name: "email", type: "email" },
  { label: "Roll Number", name: "rollno", type: "text" },
  { label: "Hosteller / Day Scholar", name: "hostllerOrDayScholar", type: "text" },
  { label: "Mobile Number", name: "mobile", type: "text" },
  { label: "Branch", name: "branch", type: "text" },
  { label: "Semester", name: "semester", type: "text" },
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

    try {
      await fetch(payload.scriptUrl, {
        method: "POST",
        mode: "no-cors",
        body,
      })
      setStatus({ type: "ok", text: "Registration successful!" })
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
      setStatus({ type: "err", text: "Error submitting form." })
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground px-4 py-12 flex flex-col items-center justify-center bg-drafting-grid">
      <Link to="/" className="mb-8">
        <img
          src={resolveMediaUrl(CORE_MEDIA.diceLogo)}
          alt="DICE Logo"
          className="h-12 w-auto object-contain dark:brightness-110"
        />
      </Link>

      <div className="w-full max-w-xl rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-sm">
        <div className="text-center mb-8 space-y-1">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-red-600">
            Event Registration
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold">Register here for:</h1>
          <p className="text-lg text-muted-foreground font-medium">
            {payload.eventName}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {FIELDS.map((field, idx) => (
            <div key={field.name} className="space-y-1.5">
              <label className="text-sm font-medium flex items-center gap-2.5">
                <span className="font-mono text-xs text-red-600">0{idx + 1}</span>
                <span>{field.label}</span>
              </label>
              <Input
                type={field.type}
                name={field.name}
                placeholder={`${field.label} *`}
                value={form[field.name]}
                onChange={handleChange}
                required
                className="h-11 rounded-xl"
              />
            </div>
          ))}

          {status && (
            <div
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
                status.type === "ok"
                  ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30"
                  : "bg-red-500/10 text-red-600 border border-red-500/30"
              }`}
            >
              {status.type === "ok" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{status.text}</span>
            </div>
          )}

          <Button type="submit" size="lg" className="w-full rounded-full bg-red-600 hover:bg-red-700 text-white">
            Submit Registration
          </Button>
        </form>
      </div>
    </div>
  )
}
