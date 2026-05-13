import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Sparkles, ArrowUpRight, Truck, ShieldCheck, Star, Clock } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative mt-24 bg-ink text-white overflow-hidden">
      {/* Decorative purple glows */}
      <div
        aria-hidden
        className="absolute -top-48 -right-32 h-[34rem] w-[34rem] rounded-full opacity-40 blur-3xl"
        style={{ background: "var(--brass)" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-56 -left-32 h-[36rem] w-[36rem] rounded-full opacity-50 blur-3xl"
        style={{ background: "var(--forest)" }}
      />
      <div className="absolute inset-0 bg-mesh opacity-20 mix-blend-screen pointer-events-none" />

      {/* CTA strip */}
      <div className="relative mx-auto max-w-7xl px-6 pt-20">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] backdrop-blur-md p-8 md:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-brass">Ready when you are</p>
            <h3 className="mt-3 font-display text-3xl md:text-5xl font-medium leading-[1.05] text-balance">
              Get a real quote in <em className="not-italic text-brass">under an hour.</em>
            </h3>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <Link
              to="/calculator"
              className="inline-flex items-center gap-2 rounded-full bg-white text-ink px-6 py-3.5 text-sm font-semibold shadow-elevated hover:scale-[1.03] transition-transform"
            >
              Instant quote <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:8002745276"
              className="inline-flex items-center gap-2 rounded-full bg-brass text-white px-6 py-3.5 text-sm font-semibold shadow-brass hover:scale-[1.03] transition-transform"
            >
              <Phone className="h-4 w-4" /> (800) 274-5276
            </a>
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="relative mx-auto max-w-7xl px-6 mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: Star, label: "4.9 / 5", sub: "1,200+ Google reviews" },
            { icon: ShieldCheck, label: "USDOT", sub: "Licensed & insured" },
            { icon: Truck, label: "47 yrs", sub: "Family-owned since 1978" },
            { icon: Clock, label: "98%", sub: "On-time arrivals" },
          ].map((b) => (
            <div
              key={b.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex items-center gap-3"
            >
              <span className="h-10 w-10 rounded-xl bg-brass/15 text-brass flex items-center justify-center shrink-0">
                <b.icon className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-base">{b.label}</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/55 mt-0.5">{b.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer grid */}
      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="bg-white inline-block rounded-2xl p-3 ring-1 ring-white/10">
              <Logo className="h-10 w-auto text-foreground" />
            </div>
            <p className="mt-5 text-white/70 max-w-sm leading-relaxed">
              Family-trusted moving &amp; storage since 1978. Local, long-distance and commercial
              relocations handled with white-glove care across the tri-state.
            </p>
            <div className="mt-6 space-y-3 text-sm text-white/85">
              <FRow icon={<Phone className="h-4 w-4" />}>(800) 274-5276</FRow>
              <FRow icon={<Mail className="h-4 w-4" />}>hello@murraysmoving.com</FRow>
              <FRow icon={<MapPin className="h-4 w-4" />}>Tri-state · NY · NJ · CT</FRow>
              <FRow icon={<Clock className="h-4 w-4" />}>Mon–Sat · 7am – 8pm ET</FRow>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-mono text-[10px] tracking-[0.3em] uppercase text-brass">Company</h4>
            <ul className="mt-5 space-y-3 text-sm">
              <FLink to="/about">About</FLink>
              <FLink to="/services">Services</FLink>
              <FLink to="/pricing">Pricing</FLink>
              <FLink to="/blog">Journal</FLink>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-mono text-[10px] tracking-[0.3em] uppercase text-brass">Resources</h4>
            <ul className="mt-5 space-y-3 text-sm">
              <FLink to="/calculator">Cost Calculator</FLink>
              <FLink to="/faq">FAQ</FLink>
              <FLink to="/contact">Contact</FLink>
              <li>
                <a href="tel:8002745276" className="link-underline text-white/75 hover:text-white">
                  Get a Quote
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <a
              href="https://thevisionai.us/"
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-3xl bg-gradient-to-br from-brass/15 to-forest/30 border border-brass/30 p-6 hover:border-brass transition-all relative overflow-hidden"
            >
              <div
                aria-hidden
                className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-brass/30 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"
              />
              <div className="relative">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-brass">
                  <Sparkles className="h-3.5 w-3.5" /> Designed &amp; developed by
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-display text-2xl font-semibold">The Vision AI</span>
                  <ArrowUpRight className="h-5 w-5 text-white/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <p className="mt-3 text-sm text-white/75 leading-relaxed">
                  We build trusted, custom-coded websites in{" "}
                  <span className="text-white font-semibold">2–3 working days</span>. No templates.
                  No themes. Just sharp, hand-crafted code.
                </p>
                <div className="mt-4 inline-flex items-center text-xs font-semibold text-brass">
                  thevisionai.us →
                </div>
              </div>
            </a>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} Murray's Moving &amp; Storage. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.22em] text-[10px]">
            Designed &amp; developed by{" "}
            <a
              href="https://thevisionai.us/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brass font-semibold hover:underline"
            >
              The Vision AI
            </a>{" "}
            — custom websites in 2–3 days.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FRow({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3">
      <span className="h-8 w-8 rounded-lg bg-white/5 border border-white/10 text-brass flex items-center justify-center">
        {icon}
      </span>
      <span>{children}</span>
    </p>
  );
}

function FLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="link-underline text-white/75 hover:text-white">
        {children}
      </Link>
    </li>
  );
}
