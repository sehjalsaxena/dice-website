import AnimatedContent from "@/components/AnimatedContent"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { siteData } from "@/data/diceData"

export function FaqSection() {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
      <AnimatedContent distance={20} duration={0.5}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-red-600">
              06 / FAQ
            </span>
            <h2 className="text-3xl font-bold tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Common questions on joining the DICE community, cracking the core team interview, and accessing lab resources.
            </p>
          </div>

          <div className="lg:col-span-8">
            <Accordion
              type="single"
              collapsible
              className="rounded-2xl border border-border bg-card px-6 py-1"
            >
              {siteData.faq.map((item, idx) => (
                <AccordionItem key={idx} value={`faq-${idx}`} className="border-border/70">
                  <AccordionTrigger className="text-left text-base font-semibold py-5 hover:text-red-600">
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
      </AnimatedContent>
    </section>
  )
}
