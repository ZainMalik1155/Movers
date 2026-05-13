import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { REVIEWS } from "@/app/data";

export default function ReviewsGrid() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 ring-soft text-xs font-semibold">
            <GoogleG /> Google Reviews
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-balance">
            Loved by neighbours. <span className="text-[oklch(0.65_0.16_35)]">Trusted by thousands.</span>
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-[oklch(0.78_0.18_75)] text-[oklch(0.78_0.18_75)]" />)}
            </div>
            <p className="text-sm font-semibold mt-0.5">4.9 / 5 · 380+ reviews</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {REVIEWS.map((r, i) => (
          <motion.article
            key={r.name + i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.06, duration: 0.55, ease: [0.22,1,0.36,1] }}
            className="group rounded-2xl bg-white ring-soft p-6 hover:shadow-soft transition-all hover:-translate-y-1"
          >
            <div className="flex items-center gap-3">
              <img src={r.avatar} alt={r.name} className="h-11 w-11 rounded-full object-cover" loading="lazy" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-sm">{r.name}</p>
                  <GoogleG />
                </div>
                <p className="text-xs text-muted-foreground">{r.role} · {r.date}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-0.5">
              {[...Array(r.rating)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-[oklch(0.78_0.18_75)] text-[oklch(0.78_0.18_75)]" />)}
            </div>
            <p className="mt-3 text-sm text-foreground/85 leading-relaxed">{r.text}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

function GoogleG() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
      <path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4c-.2 1.2-1 2.3-2.1 3v2.5h3.4c2-1.8 3.1-4.5 3.1-7.3z"/>
      <path fill="#34A853" d="M12 22c2.8 0 5.2-.9 6.9-2.5l-3.4-2.5c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.7v2.6C4.4 19.8 7.9 22 12 22z"/>
      <path fill="#FBBC05" d="M6.2 13.7C6 13.1 5.9 12.5 5.9 12s.1-1.1.3-1.7V7.7H2.7C2 9 1.6 10.4 1.6 12s.4 3 1.1 4.3l3.5-2.6z"/>
      <path fill="#EA4335" d="M12 5.7c1.5 0 2.9.5 3.9 1.5l2.9-2.9C17.2 2.7 14.8 1.6 12 1.6 7.9 1.6 4.4 3.8 2.7 7.7l3.5 2.6C7 7.5 9.3 5.7 12 5.7z"/>
    </svg>
  );
}
