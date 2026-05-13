import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Phone, ShieldCheck, Star } from "lucide-react";
import heroSlide1 from "@/assets/hero-slide-1.jpg";
import heroSlide2 from "@/assets/hero-slide-2.jpg";
import heroSlide3 from "@/assets/hero-slide-3.jpg";
import MagneticButton from "./MagneticButton";
import LiveStatus from "./LiveStatus";

const SLIDES = [
  {
    n: "01",
    title: "Premium Home Moves",
    sub: "White-glove relocations for homes that matter.",
    image: heroSlide1,
    alt: "Uniformed crew loading wrapped furniture outside a modern luxury home",
  },
  {
    n: "02",
    title: "Long Distance, On Time",
    sub: "Cross-state delivery with GPS-tracked trucks.",
    image: heroSlide2,
    alt: "Murray's long-distance moving truck on a highway under a deep purple twilight sky",
  },
  {
    n: "03",
    title: "Climate Storage",
    sub: "Monitored, vaulted, climate-controlled warehousing.",
    image: heroSlide3,
    alt: "Rows of climate-controlled vault crates inside a secure storage warehouse",
  },
];

export default function ArchHero() {
  const [active, setActive] = useState(0);
  const slide = SLIDES[active];

  return (
    <section className="relative pt-24 pb-10 px-4 md:px-8">
      <div className="relative mx-auto max-w-[1500px] rounded-[2.5rem] overflow-hidden bg-ink shadow-elevated">
        {/* Hero image */}
        <div className="relative aspect-[4/5] sm:aspect-[16/10] md:aspect-[16/8] w-full">
          <AnimatePresence mode="sync">
            <motion.img
              key={slide.n}
              src={slide.image}
              alt={slide.alt}
              initial={{ scale: 1.12, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1, opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          {/* gradient veils — lighter on mobile so image breathes */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.16 0.035 295 / 0.35) 0%, oklch(0.16 0.035 295 / 0.05) 30%, oklch(0.16 0.035 295 / 0.85) 100%)",
            }}
          />
          <div className="absolute inset-0 bg-mesh opacity-25 mix-blend-soft-light" />

          {/* Floating glass nav island */}
          <div className="absolute top-4 left-4 right-4 md:top-5 md:left-5 md:right-5 flex items-center justify-between gap-3 z-10">
            <div className="glass rounded-full pl-1.5 pr-2 md:pl-2 md:pr-1 py-1 flex items-center gap-2">
              <span className="h-8 w-8 md:h-9 md:w-9 rounded-full bg-brass text-white flex items-center justify-center font-display text-sm font-bold">
                M
              </span>
              <div className="flex flex-col leading-none mr-2">
                <span className="font-display text-sm font-semibold text-ink">Murray's</span>
                <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-ink/60">Since 1978</span>
              </div>
            </div>

            <div className="hidden lg:flex glass rounded-full px-5 py-2.5 gap-2 items-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/70">est. 1978</span>
              <span className="text-ink/30">·</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-forest">tri-state · ny · nj · ct</span>
            </div>

            <a
              href="tel:8002745276"
              className="hidden md:inline-flex items-center gap-2 glass rounded-full px-4 py-2.5 text-sm font-semibold text-ink hover:bg-white transition"
            >
              <Phone className="h-4 w-4 text-brass" /> (800) 274-5276
            </a>
          </div>

          {/* Numbered slider — vertical on desktop, horizontal pills on mobile */}
          <div className="absolute md:left-5 md:top-1/2 md:-translate-y-1/2 md:flex-col flex flex-row gap-2 md:gap-3 left-4 right-4 top-20 justify-end md:justify-start md:right-auto z-10">
            {SLIDES.map((s, i) => {
              const isActive = i === active;
              return (
                <button
                  key={s.n}
                  onClick={() => setActive(i)}
                  className={`relative h-10 w-10 md:h-14 md:w-14 rounded-full border transition-all duration-500 font-display text-sm md:text-lg ${
                    isActive
                      ? "bg-brass text-white border-brass shadow-brass scale-110"
                      : "glass text-ink/80 border-white/40 hover:bg-white"
                  }`}
                >
                  {s.n}
                  {isActive && (
                    <motion.span
                      layoutId="slide-ring"
                      className="absolute -inset-1.5 md:-inset-2 rounded-full border border-brass/60"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Bottom-right circular CTA */}
          <Link
            to="/calculator"
            style={{ position: "absolute", bottom: "1.25rem", right: "1.25rem", zIndex: 20 }}
            className="group h-16 w-16 md:h-28 md:w-28 rounded-full bg-brass text-white flex items-center justify-center shadow-brass pulse-ring"
            aria-label="Get instant quote"
          >
            <ArrowRight className="h-6 w-6 md:h-9 md:w-9 transition-transform group-hover:translate-x-1" />
          </Link>

          {/* Bottom large title */}
          <div className="absolute left-0 right-0 bottom-0 p-5 pr-24 md:p-12 md:pr-40 text-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.n}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-end gap-3 md:gap-8"
              >
                <span className="font-display text-5xl md:text-[9rem] font-medium leading-none text-white/95 hidden sm:inline">
                  {slide.n}
                </span>
                <div className="pb-1 md:pb-6">
                  <h1 className="font-display text-2xl md:text-6xl font-medium leading-[1] text-balance">
                    {slide.title}
                  </h1>
                  <p className="mt-1.5 md:mt-3 text-sm md:text-base text-white/80 max-w-md text-pretty">
                    {slide.sub}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Top-right open status pill */}
          <div className="absolute top-24 right-6 hidden md:block">
            <LiveStatus />
          </div>
        </div>
      </div>

      {/* Subhero — quick CTAs + trust */}
      <div className="mx-auto max-w-[1500px] mt-6 grid lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 rounded-[2rem] bg-white ring-soft p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-5 justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-brass">Murray's Moving · Tri-state</p>
            <p className="mt-2 font-display text-2xl md:text-3xl text-balance max-w-xl">
              Local, long-distance & commercial — wrapped, tracked, handled like our own.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <MagneticButton>
              <Link
                to="/calculator"
                className="inline-flex items-center gap-2 rounded-full bg-forest text-white px-5 py-3 text-sm font-semibold shadow-elevated"
              >
                Instant quote <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
            <MagneticButton strength={0.2}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold hover:border-forest hover:text-forest transition"
              >
                Talk to us
              </Link>
            </MagneticButton>
          </div>
        </div>
        <div className="lg:col-span-5 rounded-[2rem] bg-forest text-white p-6 md:p-8 grid grid-cols-3 gap-3 relative overflow-hidden">
          <div className="absolute inset-0 bg-mesh opacity-25 pointer-events-none" />
          {[
            { icon: Star, label: "4.9★ Google", sub: "1,200+ reviews" },
            { icon: ShieldCheck, label: "USDOT", sub: "Licensed · Insured" },
            { icon: Phone, label: "24/7 line", sub: "Real human" },
          ].map((b) => (
            <div key={b.label} className="relative">
              <b.icon className="h-5 w-5 text-brass" />
              <p className="mt-3 font-display text-base leading-tight">{b.label}</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/55 mt-1">{b.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
