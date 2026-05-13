import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import CountUp from "./CountUp";
import { Truck, Smile, Zap, TrendingUp } from "lucide-react";

const STATS = [
  { icon: Truck, v: 12400, suffix: "+", label: "Projects delivered", fmt: (n: number) => Math.round(n).toLocaleString() },
  { icon: Smile, v: 99.2, suffix: "%", label: "Client satisfaction", dec: 1 },
  { icon: Zap, v: 3.4, suffix: "x", label: "Faster move-day avg", dec: 1 },
  { icon: TrendingUp, v: 47, suffix: "%", label: "Repeat / referral rate" },
];

export default function LiveStats() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="absolute inset-0 bg-mesh opacity-50 pointer-events-none" />

      <div className="relative flex flex-wrap items-end justify-between gap-6 mb-12">
        <div>
          <p className="pill bg-accent text-forest">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute h-full w-full rounded-full bg-brass opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brass" />
            </span>
            Live trust layer
          </p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-medium text-balance max-w-3xl">
            Numbers we update <em className="not-italic text-brass">every quarter</em>.
          </h2>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
          Updated · Q2 2026
        </p>
      </div>

      <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {STATS.map((s, i) => (
          <StatCard key={s.label} {...s} index={i} />
        ))}
      </div>
    </section>
  );
}

function StatCard({
  icon: Icon,
  v,
  suffix,
  label,
  dec,
  fmt,
  index,
}: {
  icon: any;
  v: number;
  suffix: string;
  label: string;
  dec?: number;
  fmt?: (n: number) => string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="glow-card p-7 h-full pulse-ring"
      style={{ animationDelay: `${index * 0.4}s` } as React.CSSProperties}
    >
      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="h-10 w-10 rounded-xl bg-accent text-forest flex items-center justify-center">
            <Icon className="h-5 w-5" />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-brass flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-brass animate-pulse" /> live
          </span>
        </div>
        <p className="mt-6 font-display text-5xl md:text-6xl font-medium text-forest leading-none">
          <CountUp to={v} decimals={dec ?? 0} format={fmt} />
          <span className="text-brass">{suffix}</span>
        </p>
        <p className="mt-3 text-xs uppercase tracking-[0.22em] font-mono text-muted-foreground">{label}</p>
      </div>
    </motion.div>
  );
}
