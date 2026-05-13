import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { SERVICES } from "@/app/data";
import Reveal from "@/app/components/Reveal";
import PageHeader from "@/app/components/PageHeader";

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={<>Six specialties. <em className="text-[oklch(0.78_0.18_75)] not-italic">One standard.</em></>}
        subtitle="From a studio across town to a corporate HQ across the country — every job runs on the same playbook."
      />
      <section className="mx-auto max-w-7xl px-6 py-20 space-y-24">
        {SERVICES.map((s, i) => (
          <Reveal key={s.slug}>
            <article className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className="relative rounded-3xl overflow-hidden ring-soft shadow-elevated aspect-[4/3]">
                <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover hover:scale-105 transition-transform duration-1000" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[oklch(0.65_0.16_35)] font-semibold">0{i+1}</p>
                <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-balance">{s.title}</h2>
                <p className="mt-4 text-foreground/80 leading-relaxed">{s.blurb}</p>
                <ul className="mt-6 space-y-2.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center"><Check className="h-3 w-3" /></span>
                      {b}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-hero text-white px-5 py-3 text-sm font-semibold hover:scale-[1.03] transition">
                  Request quote <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </section>
    </>
  );
}
