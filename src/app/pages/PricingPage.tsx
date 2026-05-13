import { Check, X, Star } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "@/app/components/PageHeader";
import Reveal from "@/app/components/Reveal";

const PLANS = [
  {
    name: "Local Essentials",
    price: 89,
    unit: "/hr · 2 movers",
    desc: "Apartments and small homes within 25 miles.",
    features: ["2 uniformed movers", "Wrapped truck", "Furniture pads", "Basic protection"],
    excludes: ["Packing materials", "Long carry > 75ft"],
  },
  {
    name: "Family Move",
    price: 149,
    unit: "/hr · 3 movers",
    desc: "Most popular for 2–3 bedroom homes within the tri-state.",
    features: ["3 uniformed movers", "Full wrap & pad", "Wardrobe boxes", "Furniture disassembly", "Priority scheduling"],
    excludes: ["Cross-state transport"],
    featured: true,
  },
  {
    name: "Estate & Long-Distance",
    price: 0,
    unit: "Custom flat rate",
    desc: "4+ bedroom, specialty items, or out-of-state — every quote bespoke.",
    features: ["Dedicated coordinator", "GPS-tracked truck", "Climate transit", "Full-value insurance", "On-time guarantee"],
    excludes: [],
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title={<>Honest rates. <em className="text-[oklch(0.78_0.18_75)] not-italic">Zero surprises.</em></>}
        subtitle="Three transparent tiers. No hidden fuel fees, no stair-tax footnotes."
      />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div className={`relative h-full rounded-3xl p-8 ring-soft transition-all hover:-translate-y-1 ${
                p.featured ? "bg-hero text-white shadow-elevated" : "bg-white"
              }`}>
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[oklch(0.65_0.16_35)] text-white text-xs font-semibold px-3 py-1 inline-flex items-center gap-1">
                    <Star className="h-3 w-3 fill-white" /> Most Popular
                  </span>
                )}
                <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                <p className={`mt-1 text-sm ${p.featured ? "text-white/75" : "text-muted-foreground"}`}>{p.desc}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  {p.price > 0 ? (
                    <>
                      <span className="font-display text-5xl font-semibold">${p.price}</span>
                      <span className={`text-sm ${p.featured ? "text-white/70" : "text-muted-foreground"}`}>{p.unit}</span>
                    </>
                  ) : (
                    <span className="font-display text-3xl font-semibold">{p.unit}</span>
                  )}
                </div>
                <ul className="mt-7 space-y-2.5 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check className={`h-4 w-4 mt-0.5 ${p.featured ? "text-[oklch(0.85_0.12_60)]" : "text-primary"}`} /> {f}
                    </li>
                  ))}
                  {p.excludes.map((f) => (
                    <li key={f} className="flex gap-2 opacity-60">
                      <X className="h-4 w-4 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`mt-8 block text-center rounded-xl py-3 font-semibold transition ${
                    p.featured ? "bg-white text-primary hover:scale-[1.02]" : "bg-hero text-white hover:scale-[1.02]"
                  }`}
                >
                  Get a quote
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Hourly rates include truck, fuel, mileage, and basic protection. 3-hour minimum.
        </p>
      </section>
    </>
  );
}
