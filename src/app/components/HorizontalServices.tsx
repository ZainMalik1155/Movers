import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { SERVICES } from "@/app/data";

/**
 * Scroll-pinned horizontal scroller — vertical scroll translates a horizontal
 * track of service cards. This is genuinely impossible to reproduce in a
 * WordPress theme without custom JS.
 */
export default function HorizontalServices() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  // Move slightly past the last card; tuned to card width.
  const x = useTransform(scrollYProgress, [0, 1], ["2vw", "-78%"]);

  return (
    <section ref={wrapRef} className="relative h-[420vh] bg-cream/40">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        {/* Header */}
        <div className="mx-auto max-w-7xl w-full px-6 pt-28 pb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="pill bg-accent text-forest">✦ Services · scroll →</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-medium text-balance max-w-2xl">
              Six specialties.<br/>
              <em className="not-italic text-brass">One standard.</em>
            </h2>
          </div>
          {/* Scroll progress bar */}
          <div className="hidden md:flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            <span>drag · scroll</span>
            <div className="h-[2px] w-40 bg-border overflow-hidden">
              <motion.div className="h-full bg-forest origin-left" style={{ scaleX: scrollYProgress }} />
            </div>
          </div>
        </div>

        {/* Track */}
        <div className="flex-1 flex items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-6 pl-[2vw]">
            {SERVICES.map((s, i) => (
              <article
                key={s.slug}
                className="relative shrink-0 w-[78vw] sm:w-[58vw] md:w-[44vw] lg:w-[34vw] h-[62vh] rounded-[2rem] overflow-hidden ring-soft group"
              >
                <img src={s.image} alt={s.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/15" />
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between text-white/85">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em]">0{i + 1} / 0{SERVICES.length}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em]">{s.slug.replace("-", " · ")}</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <h3 className="font-display text-3xl md:text-4xl font-medium">{s.title}</h3>
                  <p className="mt-2 text-sm text-white/85 max-w-md">{s.blurb}</p>
                  <ul className="mt-5 grid gap-1.5 text-xs text-white/85">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 mt-0.5 text-brass shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                  <Link to="/services" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass text-ink px-4 py-2 text-sm font-semibold">
                    Learn more <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
            {/* Trailing CTA card */}
            <article className="shrink-0 w-[78vw] sm:w-[58vw] md:w-[44vw] lg:w-[34vw] h-[62vh] rounded-[2rem] bg-forest text-white p-8 flex flex-col justify-between ring-soft">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brass">Tailored move</p>
                <h3 className="mt-4 font-display text-4xl font-medium">Don't see <em className="text-brass not-italic">your</em> exact need?</h3>
                <p className="mt-3 text-white/75">From wine cellars to studio gear — if it moves, we move it.</p>
              </div>
              <Link to="/contact" className="inline-flex items-center justify-between rounded-full bg-brass text-ink px-5 py-3 font-semibold">
                Talk to a foreman <ArrowUpRight className="h-5 w-5" />
              </Link>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
