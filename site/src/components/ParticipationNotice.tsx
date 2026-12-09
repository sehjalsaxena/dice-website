import { Phone } from "lucide-react"
import { CONTACT_INFO } from "@/data/diceData"

interface ParticipationNoticeProps {
  variant?: "auto" | "dark"
  className?: string
}

/**
 * Shared intake coordinator notice highlighting Ms. Navneet's name and clickable phone number.
 */
export function ParticipationNotice({
  variant = "auto",
  className = "text-sm sm:text-base font-medium leading-relaxed",
}: ParticipationNoticeProps) {
  const isDarkSurface = variant === "dark"

  return (
    <p className={`${isDarkSurface ? "text-zinc-300" : "text-foreground"} ${className}`}>
      To participate in upcoming events or ongoing build projects, contact{" "}
      <mark
        className={
          isDarkSurface
            ? "inline bg-[#FACC15]/20 text-[#FAF8F4] font-semibold px-1.5 py-0.5 rounded-[2px] border-b-2 border-[#FACC15] [box-decoration-break:clone]"
            : "inline bg-[#FACC15]/35 dark:bg-[#FACC15]/18 text-foreground font-semibold px-1.5 py-0.5 rounded-[2px] border-b-2 border-[#CA8A04] dark:border-[#FACC15] [box-decoration-break:clone]"
        }
      >
        {CONTACT_INFO.coordinatorName}
      </mark>{" "}
      at{" "}
      <a
        href={CONTACT_INFO.coordinatorPhoneHref}
        className="inline-flex items-center gap-1.5 rounded-sm bg-[#FACC15] hover:bg-yellow-300 text-[#111113] font-mono font-semibold text-xs sm:text-sm px-2.5 py-0.5 transition-colors tabular-nums align-baseline whitespace-nowrap"
        aria-label={`Call ${CONTACT_INFO.coordinatorName} at ${CONTACT_INFO.coordinatorPhone}`}
      >
        <Phone className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>{CONTACT_INFO.coordinatorPhone}</span>
      </a>
      .
    </p>
  )
}
