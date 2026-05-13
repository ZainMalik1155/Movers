import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ROWS = [
  { feature: "On-time arrival rate", you: 98, others: 71 },
  { feature: "In-house W-2 crews", you: 100, others: 38 },
  { feature: "Flat-quote accuracy", you: 99, others: 64 },
  { feature: "Damage-free deliveries", you: 99.4, others: 82 },
  { feature: "24h post-move follow-up", you: 100, others: 12 },
];

export default function ComparisonBars() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section className="bg-forest text-white py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <p className="pill bg-white/10 text-brass border border-white/10">✦ Why Murray's</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-medium text-balance max-w-3xl">
              The gap is <em className="not-italic text-brass">measurable</em>.
            </h2>
          </div>
          <div className="flex items-center gap-6 text-sm font-mono uppercase tracking-[0.22em]">
            <span className="flex items-center gap-2">
              <span className="h-2 w-6 rounded-full bg-brass" /> Murray's
            </span>
            <span className="flex items-center gap-2 text-white/55">
              <span className="h-2 w-6 rounded-full bg-white/25" /> Industry avg
            </span>
          </div>
        </div>

        <div ref={ref} className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-6 md:p-10 space-y-8">
          {ROWS.map((r, i) => (
            <div key={r.feature}>
              <div className="flex justify-between items-end mb-2.5 text-sm">
                <span className="font-display text-lg md:text-xl">{r.feature}</span>
                <span className="font-mono text-xs text-white/60">
                  <span className="text-brass">{r.you}%</span> · {r.others}%
                </span>
              </div>

              {/* Murray's bar */}
              <div className="relative h-4 rounded-full bg-white/10 overflow-hidden mb-2">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: r.you / 100 } : {}}
                  transition={{ duration: 1.2, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "left", boxShadow: "0 0 24px color-mix(in oklab, var(--brass) 70%, transparent)" }}
                  className="absolute inset-0 bg-gradient-to-r from-brass to-[color:var(--forest)] rounded-full"
                />
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 1 + i * 0.12 }}
                  style={{ left: `${r.you}%` }}
                  className="absolute -translate-x-1/2 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-white shadow-brass"
                />
              </div>

              {/* Others bar */}
              <div className="relative h-2 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: r.others / 100 } : {}}
                  transition={{ duration: 1.2, delay: 0.4 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "left" }}
                  className="absolute inset-0 bg-white/30 rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
