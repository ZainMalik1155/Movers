import { Link } from "react-router-dom";
import {
  ArrowRight, Phone, ShieldCheck, Star, Truck, Clock, MapPin,
  Sparkles, Building2, Boxes, Award,
} from "lucide-react";
import { motion } from "framer-motion";
import { IMG, BLOGS } from "@/app/data";
import Reveal from "@/app/components/Reveal";
import ReviewsGrid from "@/app/components/ReviewsGrid";
import CalculatorWidget from "@/app/components/CalculatorWidget";
import ContactForm from "@/app/components/ContactForm";
import truckReal from "@/assets/truck-real.jpg";
import ArchHero from "@/app/components/ArchHero";
import InteractiveServices from "@/app/components/InteractiveServices";
import LiveStats from "@/app/components/LiveStats";
import ComparisonBars from "@/app/components/ComparisonBars";
import HomeFAQ from "@/app/components/HomeFAQ";

export default function HomePage() {
  return (
    <>
      {/* ============== HERO ============== */}
      <ArchHero />

      {/* ============== TRUST MARQUEE ============== */}
      <section className="bg-ink text-white/80 py-5 overflow-hidden border-y border-white/5">
        <div className="marquee text-[11px] uppercase tracking-[0.32em] font-mono">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex items-center gap-12 pr-12">
              {["BBB Accredited", "USDOT Licensed", "Fully Insured", "AMSA Member", "47 Years Family-Owned", "98% On-Time", "Real Crews · Never Subcontracted", "Climate Storage", "Specialty-Item Certified"].map((t) => (
                <span key={t} className="flex items-center gap-12">
                  <span>{t}</span>
                  <span className="text-brass">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ============== LIVE STATS — glowing borders ============== */}
      <LiveStats />

      {/* ============== SERVICES — interactive 3D tilt grid + modal ============== */}
      <InteractiveServices />

      {/* ============== WHY MURRAY'S — Animated comparison bars ============== */}
      <ComparisonBars />

      {/* ============== PROCESS — Day-of-move timeline ============== */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <Reveal>
          <p className="pill bg-accent text-forest">✦ How it goes</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-medium text-balance max-w-3xl">
            Four steps. <em className="not-italic text-brass">Zero surprises.</em>
          </h2>
        </Reveal>

        <div className="mt-16 relative">
          {/* spine */}
          <div className="hidden md:block absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 dotted-divider text-foreground/20" />
          <div className="grid md:grid-cols-4 gap-5 relative">
            {[
              { n: "01", t: "Walkthrough", d: "Free virtual or in-home survey. No pressure, no upsell.", icon: MapPin, time: "Day 1" },
              { n: "02", t: "Quote", d: "Flat or hourly — the number you see is the number you pay.", icon: ShieldCheck, time: "Day 1–2" },
              { n: "03", t: "Move day", d: "Crew arrives uniformed, on time, with the right truck.", icon: Truck, time: "Move day" },
              { n: "04", t: "Settled in", d: "Unpack, debris removed, foreman follow-up call.", icon: Sparkles, time: "+24 hours" },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1}>
                <div className={`gradient-border p-7 h-full hover:-translate-y-2 transition-transform duration-500 ${i % 2 ? "md:translate-y-6" : ""}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-display italic text-4xl text-brass/80">{s.n}</span>
                    <s.icon className="h-5 w-5 text-forest" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.3em] text-brass">{s.time}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="mt-16 relative rounded-[2rem] overflow-hidden ring-soft shadow-elevated group">
            <img
              src={truckReal}
              alt="Murray's moving truck loaded with wrapped furniture and stacked boxes, crew handing off cartons"
              loading="lazy"
              width={1920}
              height={1080}
              className="w-full h-[300px] md:h-[440px] object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.16 0.035 295 / 0.78) 0%, oklch(0.16 0.035 295 / 0.15) 45%, transparent 70%)",
              }}
            />
            <div className="absolute inset-0 bg-mesh opacity-20 mix-blend-soft-light pointer-events-none" />
            <div className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 max-w-md text-white">
              <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-brass">✦ On the road today</p>
              <h3 className="mt-3 font-display text-3xl md:text-5xl font-medium leading-[1.05] text-balance">
                Real trucks. <em className="not-italic text-brass">Real crews.</em>
              </h3>
              <p className="mt-3 text-sm md:text-base text-white/75 max-w-sm">
                GPS-tracked fleet, blanket-wrapped loads, and a foreman on every job — never subcontracted.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============== AWARDS / CREDENTIALS ============== */}
      <section className="bg-cream/50 py-16 border-y border-border">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-center font-mono text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
            Trusted, accredited, recognised
          </p>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-8 items-center">
            {[
              { i: Award, t: "BBB", s: "A+ Accredited" },
              { i: ShieldCheck, t: "USDOT", s: "Licensed Carrier" },
              { i: Star, t: "Google", s: "4.9 · 1,200+ reviews" },
              { i: Building2, t: "AMSA", s: "ProMover" },
              { i: Boxes, t: "Angi", s: "Certified Pro" },
            ].map((b, i) => (
              <Reveal key={b.t} delay={i * 0.06}>
                <div className="flex flex-col items-center text-center group">
                  <div className="h-14 w-14 rounded-full bg-white ring-soft flex items-center justify-center text-forest group-hover:bg-brass transition-colors">
                    <b.i className="h-6 w-6" />
                  </div>
                  <p className="mt-3 font-display text-xl font-medium">{b.t}</p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-mono mt-0.5">{b.s}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============== CALCULATOR ============== */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <Reveal>
          <CalculatorWidget embedded />
        </Reveal>
      </section>

      {/* ============== STORY ============== */}
      <section className="mx-auto max-w-7xl px-6 py-24 grid md:grid-cols-12 gap-12 items-center">
        <Reveal className="md:col-span-6">
          <div className="relative">
            <img src={IMG.family} alt="Family moving day" className="rounded-3xl ring-soft shadow-elevated w-full aspect-[4/5] object-cover" />
            <motion.img
              src={IMG.boxes} alt="Packed boxes"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="absolute -bottom-10 -right-6 w-44 h-44 object-cover rounded-2xl ring-soft shadow-elevated hidden md:block float-slow"
            />
            <div className="absolute -top-5 -left-5 hidden md:flex flex-col items-center justify-center h-28 w-28 rounded-full bg-brass text-ink font-display rotate-[-12deg] shadow-brass">
              <span className="text-3xl font-medium leading-none">47</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] mt-1">years strong</span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-6">
          <p className="pill bg-accent text-forest">✦ Our story</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-medium text-balance">
            Three generations.<br/>
            <em className="text-brass not-italic">One handshake promise.</em>
          </h2>
          <p className="mt-6 text-foreground/80 leading-relaxed text-lg">
            Murray's started in 1978 with a single truck and a notebook. Today we run a fleet, a climate-controlled
            warehouse, and a team of 48 — but the standard hasn't changed: show up early, wrap everything, communicate
            like a friend, and treat every box like it's the last one you own.
          </p>
          <Link to="/about" className="mt-7 inline-flex items-center gap-2 text-forest font-semibold link-underline">
            Read the full story <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      {/* ============== REVIEWS ============== */}
      <section className="bg-cream/60 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <ReviewsGrid />
        </div>
      </section>

      {/* ============== JOURNAL TEASER ============== */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="pill bg-accent text-forest">✦ Field notes</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-medium text-balance">From the loading dock</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/blog" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-forest hover:text-forest transition link-underline">
              All articles <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {BLOGS.map((b, i) => (
            <Reveal key={b.slug} delay={(i % 4) * 0.06}>
              <Link to={`/blog/${b.slug}`} className="group block rounded-3xl overflow-hidden ring-soft bg-white hover:shadow-elevated transition-all hover:-translate-y-1">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={b.image} alt={b.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brass">{b.category}</p>
                  <h3 className="mt-2 font-display text-xl font-medium text-balance leading-snug">{b.title}</h3>
                  <p className="mt-3 text-xs text-muted-foreground font-mono">{b.date} · {b.read} read</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============== FAQ ============== */}
      <HomeFAQ />


      <section className="relative py-24 md:py-32 bg-forest text-white overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-15" />
        <div className="absolute inset-0 grain opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <p className="pill bg-white/10 text-brass border border-white/10">✦ Get in touch</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-medium text-balance">
              Tell us about<br/>
              <em className="not-italic text-brass">your move.</em>
            </h2>
            <p className="mt-6 text-white/80 max-w-md text-lg leading-relaxed">
              Most quotes back within the hour. No spam, no upsell, no pressure — just real numbers from a real human.
            </p>
            <div className="mt-10 space-y-5">
              <ContactInfo icon={<Phone />} label="Call us">{`(800) 274-5276`}</ContactInfo>
              <ContactInfo icon={<MapPin />} label="Service area">Tri-state · NY, NJ, CT</ContactInfo>
              <ContactInfo icon={<Clock />} label="Hours">Mon–Sat · 7am – 8pm</ContactInfo>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-white text-foreground ring-soft shadow-elevated p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ContactInfo({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <div className="h-12 w-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-brass">{icon}</div>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/55">{label}</p>
        <p className="font-display text-xl">{children}</p>
      </div>
    </div>
  );
}
