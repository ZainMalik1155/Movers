import type { ReactNode } from "react";
import { motion } from "framer-motion";

export default function PageHeader({
  eyebrow, title, subtitle,
}: { eyebrow: string; title: ReactNode; subtitle?: string }) {
  return (
    <section className="relative pt-36 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-hero" />
      <div className="absolute inset-0 grain" />
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[oklch(0.78_0.18_75)] opacity-25 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-6 text-center text-white">
        <motion.p
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-[0.3em] text-[oklch(0.85_0.12_60)]"
        >{eyebrow}</motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="mt-5 font-display text-5xl md:text-7xl font-semibold text-balance"
        >{title}</motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}
            className="mt-5 text-white/80 max-w-2xl mx-auto"
          >{subtitle}</motion.p>
        )}
      </div>
    </section>
  );
}
