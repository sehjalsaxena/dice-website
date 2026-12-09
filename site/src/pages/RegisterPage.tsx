import { useMemo, useState, type ChangeEvent, type FormEvent } from "react"
import { Link, useParams } from "react-router-dom"
import { CheckCircle2, AlertCircle } from "lucide-react"
import BorderGlow from "@/components/BorderGlow"
import StarBorder from "@/components/StarBorder"
import { Input } from "@/components/ui/input"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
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
  const theme = useResolvedTheme()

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
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  )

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
        text: "No submission endpoint configured for this preview URL.",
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
    <div className="min-h-screen bg-background text-foreground px-4 py-12 flex flex-col items-center justify-center">
      <Link to="/" className="mb-8">
        <img
          src={resolveMediaUrl(CORE_MEDIA.diceLogo)}
          alt="DICE Logo"
          className="h-14 w-auto object-contain dark:brightness-110"
        />
      </Link>

      <div className="w-full max-w-2xl">
        <BorderGlow
          borderRadius={24}
          backgroundColor={theme === "dark" ? "#141418" : "#ffffff"}
          glowColor="0 84 60"
          colors={["#ef4444", "#f97316", "#ec4899"]}
          className="p-6 sm:p-10"
        >
          <div className="text-center mb-8 space-y-1">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-red-500">
              Event Registration
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold">Register here for:</h1>
            <p className="text-lg sm:text-xl text-muted-foreground font-medium">
              {payload.eventName}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {FIELDS.map((field, idx) => (
              <div key={field.name} className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-3">
                  <span className="font-mono text-xs text-red-500">{idx + 1}</span>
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
                    ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                    : "bg-red-500/15 text-red-500 border border-red-500/30"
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

            <div className="pt-2">
              <StarBorder
                as="button"
                type="submit"
                theme={theme}
                color="#ef4444"
                trailColor="#f97316"
                backgroundColor="#dc2626"
                textColor="#ffffff"
                radius={999}
                className="w-full sm:w-52 font-semibold"
              >
                Submit
              </StarBorder>
            </div>
          </form>
        </BorderGlow>
      </div>
    </div>
  )
}
