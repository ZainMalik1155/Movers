import PageHeader from "@/app/components/PageHeader";
import Reveal from "@/app/components/Reveal";
import { IMG, STATS } from "@/app/data";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title={<>Three generations. <em className="text-[oklch(0.78_0.18_75)] not-italic">One handshake.</em></>}
        subtitle="From a single truck in 1978 to a tri-state fleet — same family, same standard."
      />
      <section className="mx-auto max-w-6xl px-6 py-20 grid md:grid-cols-2 gap-14 items-center">
        <Reveal>
          <img src={IMG.loading} alt="Murray's crew loading a truck" className="rounded-3xl ring-soft shadow-elevated aspect-[4/5] object-cover" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl font-semibold text-balance">Built on the boring stuff.</h2>
          <p className="mt-5 text-foreground/80 leading-relaxed">
            We don't have a slogan. We have a checklist — 184 items long — that runs every job from the first phone call
            to the last box unpacked. The reason customers come back (and send their parents to us) isn't a clever ad.
            It's that the truck shows up at 7:58 instead of 8:15.
          </p>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Every crew member is a Murray's employee — never a subcontractor. Every truck is on our lot, not a rental.
            Every quote is signed by a coordinator who answers their phone on a Saturday.
          </p>
        </Reveal>
      </section>

      <section className="bg-[oklch(0.96_0.018_75)] py-20">
        <div className="mx-auto max-w-6xl px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="rounded-2xl bg-white p-6 ring-soft text-center">
                <p className="font-display text-4xl font-semibold text-primary">
                  {s.value}<span className="text-[oklch(0.65_0.16_35)]">{s.suffix}</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
