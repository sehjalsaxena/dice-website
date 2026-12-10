import { useId, useState } from "react"
import { ChevronDown } from "lucide-react"
import { siteData } from "@/data/diceData"

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const baseId = useId()

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 space-y-2.5 sm:space-y-3">
          <span className="inline-block bg-[#FACC15] text-[#111113] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
            06 · DICE Student FAQ
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Answers on joining the DICE student community, preparing for core team selection, and participating in lab workshops.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="rounded-sm border border-border bg-card px-4 sm:px-6 divide-y divide-border">
            {siteData.faq.map((item, idx) => {
              const isOpen = openIndex === idx
              const triggerId = `${baseId}-trigger-${idx}`
              const panelId = `${baseId}-panel-${idx}`

              return (
                <div key={idx}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                      className="flex w-full items-center justify-between gap-4 py-4 sm:py-5 text-left text-sm sm:text-base font-semibold text-foreground hover:text-brand-ink transition-colors cursor-pointer"
                    >
                      <span>{item.question.trim()}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-brand-ink" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    hidden={!isOpen}
                    className="grid transition-[grid-template-rows] duration-200 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed pb-5">
                        {item.answer.trim().replace("out Event page", "our Chronicle & Events page")}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
