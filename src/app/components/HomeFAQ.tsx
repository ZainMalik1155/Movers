import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { FAQS } from "@/app/data";
import Reveal from "./Reveal";

export default function HomeFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const list = FAQS.slice(0, 6);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left — sticky header */}
        <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
          <p className="pill bg-accent text-forest">✦ Questions, answered</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-medium text-balance leading-[1.05]">
            Everything you'd ask <em className="not-italic text-brass">on the call.</em>
          </h2>
          <p className="mt-5 text-foreground/70 leading-relaxed max-w-md">
            The questions our coordinators answer most often — straight, no fluff. Still need a
            human? We're one ring away.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 rounded-full bg-forest text-white px-5 py-3 text-sm font-semibold hover:scale-[1.03] transition-transform"
            >
              All FAQs <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold hover:border-forest hover:text-forest transition"
            >
              Ask a human
            </Link>
          </div>

          <div className="mt-10 hidden lg:block">
            <div className="rounded-2xl border border-border p-5 bg-white/60 backdrop-blur">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-brass">Avg response</p>
              <p className="mt-2 font-display text-3xl font-medium">
                under <span className="text-brass">9 min</span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">During business hours, Mon–Sat</p>
            </div>
          </div>
        </Reveal>

        {/* Right — accordion */}
        <div className="lg:col-span-8 space-y-3">
          {list.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <div
                  className={`rounded-2xl border transition-all duration-500 overflow-hidden ${
                    isOpen
                      ? "border-brass bg-white shadow-elevated"
                      : "border-border bg-white/70 hover:bg-white"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-start gap-5 text-left p-5 md:p-6"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-brass mt-2 w-8 shrink-0">
                      {(i + 1).toString().padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-display text-lg md:text-xl font-medium leading-snug text-balance">
                      {f.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className={`mt-1 h-9 w-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen ? "bg-brass text-white" : "bg-accent text-forest"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 md:px-6 pb-6 md:pb-7 pl-[4.5rem] text-foreground/75 leading-relaxed text-pretty">
                          {f.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
