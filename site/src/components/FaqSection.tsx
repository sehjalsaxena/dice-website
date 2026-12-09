import AnimatedContent from "@/components/AnimatedContent"
import BlurText from "@/components/BlurText"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { siteData } from "@/data/diceData"

export function FaqSection() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
      <AnimatedContent distance={30} duration={0.6}>
        <div className="text-center mb-10 space-y-2">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-red-500">
            Quick Answers
          </span>
          <div className="flex justify-center">
            <BlurText
              text="Frequently Asked Questions"
              className="text-3xl sm:text-4xl font-bold tracking-tight justify-center"
              animateBy="words"
              delay={60}
            />
          </div>
        </div>

        <Accordion
          type="single"
          collapsible
          className="rounded-2xl border border-border bg-card/70 px-6 py-2 shadow-sm"
        >
          {siteData.faq.map((item, idx) => (
            <AccordionItem key={idx} value={`faq-${idx}`} className="border-border/60">
              <AccordionTrigger className="text-left text-base font-semibold hover:text-red-500 py-5">
                {item.question.trim()}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm sm:text-base leading-relaxed pb-5">
                {item.answer.trim().replace("out Event page", "our Events page")}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </AnimatedContent>
    </section>
  )
}
