import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { siteData } from "@/data/diceData"

export function FaqSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 space-y-3">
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
          <Accordion
            type="single"
            collapsible
            className="rounded-sm border border-border bg-card px-5 sm:px-6"
          >
            {siteData.faq.map((item, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`} className="border-border">
                <AccordionTrigger className="text-left text-base font-semibold py-5 hover:text-brand-ink">
                  {item.question.trim()}
                </AccordionTrigger>
                <AccordionContent className="text-sm sm:text-base text-muted-foreground leading-relaxed pb-5">
                  {item.answer.trim().replace("out Event page", "our Chronicle & Events page")}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
