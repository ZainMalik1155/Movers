import { useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { X, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { SERVICES } from "@/app/data";

type Service = (typeof SERVICES)[number] & { caseResult?: string };

const RESULTS: Record<string, string> = {
  "local-moving": "Average 4-bed home: 6h door-to-door, zero damage claims in 2025.",
  "long-distance": "NYC → Boston in <14h, 100% on-time arrivals last 90 days.",
  "commercial": "50-person office relocated overnight — Monday 9am, business as usual.",
  "packing": "Full-pack 3-bed home: 9h, museum-grade materials, every box labelled.",
  "storage": "Climate vault: 24/7 surveillance, average stay 4.2 months, zero loss.",
  "specialty": "Grand pianos, antiques, fine art — 0 specialty-item claims since 2022.",
};

export default function InteractiveServices() {
  const [open, setOpen] = useState<Service | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
        <div>
          <p className="pill bg-accent text-forest">✦ What we do</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-medium text-balance max-w-3xl">
            Six services. <em className="not-italic text-brass">One standard.</em>
          </h2>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground max-w-xs">
          Hover to focus · click to open the case file
        </p>
      </div>

      <div
        onMouseLeave={() => setHovered(null)}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {SERVICES.map((s, i) => (
          <TiltCard
            key={s.slug}
            service={s as Service}
            index={i}
            dim={hovered !== null && hovered !== s.slug}
            onHover={() => setHovered(s.slug)}
            onOpen={() => setOpen(s as Service)}
          />
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-8"
            onClick={() => setOpen(null)}
          >
            <div className="absolute inset-0 bg-ink/70 backdrop-blur-md" />
            <motion.div
              initial={{ y: 40, scale: 0.96, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 40, scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-[2rem] bg-white shadow-elevated overflow-hidden grid md:grid-cols-2"
            >
              <div className="relative aspect-square md:aspect-auto">
                <img src={open.image} alt={open.title} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 pill glass-dark text-white">
                  {open.slug.replace("-", " ")}
                </span>
              </div>
              <div className="p-7 md:p-9 relative">
                <button
                  onClick={() => setOpen(null)}
                  className="absolute top-4 right-4 h-10 w-10 rounded-full bg-muted hover:bg-forest hover:text-white transition flex items-center justify-center"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
                <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-brass">Case file</p>
                <h3 className="mt-3 font-display text-3xl md:text-4xl font-medium text-balance">{open.title}</h3>
                <p className="mt-3 text-foreground/75 text-pretty">{open.blurb}</p>

                <ul className="mt-5 space-y-2.5">
                  {open.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 mt-0.5 text-brass shrink-0" /> {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-2xl bg-accent/40 border border-brass/30 p-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-forest">Recent result</p>
                  <p className="mt-1.5 text-sm font-medium text-balance">{RESULTS[open.slug]}</p>
                </div>

                <div className="mt-6 flex gap-3">
                  <Link
                    to="/calculator"
                    onClick={() => setOpen(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-forest text-white px-5 py-3 text-sm font-semibold"
                  >
                    Get a quote <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/services"
                    onClick={() => setOpen(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold hover:border-forest"
                  >
                    All services
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function TiltCard({
  service,
  index,
  dim,
  onHover,
  onOpen,
}: {
  service: Service;
  index: number;
  dim: boolean;
  onHover: () => void;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 200, damping: 20 });
  const sy = useSpring(my, { stiffness: 200, damping: 20 });
  const rotateY = useTransform(sx, [0, 1], [-10, 10]);
  const rotateX = useTransform(sy, [0, 1], [8, -8]);
  const glowX = useTransform(sx, [0, 1], ["0%", "100%"]);
  const glowY = useTransform(sy, [0, 1], ["0%", "100%"]);

  function onMove(e: React.MouseEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    mx.set(0.5);
    my.set(0.5);
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onOpen}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      animate={{ opacity: dim ? 0.78 : 1, scale: dim ? 0.985 : 1 }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", transformPerspective: 1000 }}
      className="group relative text-left rounded-3xl bg-white ring-soft p-7 hover:shadow-elevated transition-shadow overflow-hidden cursor-pointer"
    >
      {/* moving glow */}
      <motion.div
        aria-hidden
        style={{
          background: `radial-gradient(220px circle at ${glowX.get()} ${glowY.get()}, color-mix(in oklab, var(--brass) 35%, transparent), transparent 70%)`,
          left: glowX,
          top: glowY,
        }}
        className="pointer-events-none absolute inset-0"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-3xl"
        style={{
          background: `radial-gradient(400px circle at ${glowX.get()} ${glowY.get()}, color-mix(in oklab, var(--brass) 28%, transparent), transparent 60%)`,
        }}
      />

      <div className="relative" style={{ transform: "translateZ(40px)" }}>
        <div className="aspect-[4/3] -mx-3 -mt-3 rounded-2xl overflow-hidden mb-5 relative">
          <motion.img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.7 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
          <span className="absolute top-3 left-3 pill glass text-ink text-[9px]">
            0{(SERVICES.findIndex((x) => x.slug === service.slug) + 1).toString().padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl font-medium leading-tight">{service.title}</h3>
          <span className="h-9 w-9 rounded-full bg-accent text-forest flex items-center justify-center group-hover:bg-brass group-hover:text-white transition-all group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{service.blurb}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {service.bullets.slice(0, 2).map((b) => (
            <span
              key={b}
              className="text-[10px] font-mono uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-muted text-muted-foreground"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  );
}
