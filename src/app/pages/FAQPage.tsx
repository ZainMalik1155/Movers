import PageHeader from "@/app/components/PageHeader";
import Reveal from "@/app/components/Reveal";
import { FAQS } from "@/app/data";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title={<>Questions, <em className="text-[oklch(0.78_0.18_75)] not-italic">straight answers</em>.</>}
        subtitle="Don't see yours? Call (800) 274-5276 — a real person picks up."
      />
      <section className="mx-auto max-w-3xl px-6 py-20">
        <Reveal>
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`f-${i}`} className="rounded-2xl bg-white ring-soft px-5 border-none">
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">{f.q}</AccordionTrigger>
                <AccordionContent className="text-foreground/80 leading-relaxed pb-5">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </section>
    </>
  );
}
