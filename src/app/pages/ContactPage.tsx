import PageHeader from "@/app/components/PageHeader";
import Reveal from "@/app/components/Reveal";
import ContactForm from "@/app/components/ContactForm";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={<>Tell us about <em className="text-[oklch(0.78_0.18_75)] not-italic">your move</em>.</>}
        subtitle="Most quotes back within the hour. No spam, no upsell."
      />
      <section className="mx-auto max-w-7xl px-6 py-20 grid lg:grid-cols-5 gap-10">
        <Reveal className="lg:col-span-2">
          <div className="rounded-3xl bg-hero text-white p-8 shadow-elevated h-full">
            <h2 className="font-display text-3xl font-semibold">Reach Murray's</h2>
            <p className="mt-3 text-white/75">A coordinator (not a call center) is standing by.</p>
            <div className="mt-8 space-y-5 text-sm">
              <Row icon={<Phone />} label="Phone" value="(800) 274-5276" href="tel:8002745276" />
              <Row icon={<Mail />} label="Email" value="hello@murraysmoving.com" href="mailto:hello@murraysmoving.com" />
              <Row icon={<MapPin />} label="Service area" value="Tri-state · NY, NJ, CT" />
              <Row icon={<Clock />} label="Hours" value="Mon–Sat · 7am – 8pm" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-3">
          <div className="rounded-3xl bg-white ring-soft shadow-elevated p-8">
            <h2 className="font-display text-2xl font-semibold">Request a free quote</h2>
            <p className="text-sm text-muted-foreground mt-1">Average response time: 47 minutes.</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function Row({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const content = (
    <div className="flex items-center gap-4">
      <div className="h-11 w-11 rounded-xl bg-white/15 flex items-center justify-center">{icon}</div>
      <div>
        <p className="text-xs uppercase tracking-wider text-white/60">{label}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href} className="block hover:opacity-90 transition">{content}</a> : content;
}
