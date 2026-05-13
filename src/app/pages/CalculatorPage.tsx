import PageHeader from "@/app/components/PageHeader";
import CalculatorWidget from "@/app/components/CalculatorWidget";
import Reveal from "@/app/components/Reveal";
import { ShieldCheck, Clock, Truck } from "lucide-react";

export default function CalculatorPage() {
  return (
    <>
      <PageHeader
        eyebrow="Cost Calculator"
        title={<>Get a real estimate <em className="text-[oklch(0.78_0.18_75)] not-italic">in seconds</em>.</>}
        subtitle="Slide, toggle, and see your range. No email, no signup — just numbers."
      />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal>
          <CalculatorWidget />
        </Reveal>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {[
            { i: <ShieldCheck className="h-5 w-5" />, t: "Why a range?", d: "Final price depends on stairs, long carries, and pack-day choices. Walkthroughs lock it in." },
            { i: <Clock className="h-5 w-5" />, t: "How fast?", d: "Most full quotes return within an hour during business hours." },
            { i: <Truck className="h-5 w-5" />, t: "What's included?", d: "Truck, fuel, mileage, pads, and basic protection are always in the rate." },
          ].map((b, i) => (
            <Reveal key={b.t} delay={i * 0.06}>
              <div className="rounded-2xl bg-white ring-soft p-6">
                <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center text-primary">{b.i}</div>
                <h3 className="mt-4 font-semibold">{b.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{b.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
