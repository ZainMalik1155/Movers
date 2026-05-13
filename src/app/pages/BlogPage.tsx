import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/app/components/PageHeader";
import Reveal from "@/app/components/Reveal";
import { BLOGS } from "@/app/data";

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Field notes"
        title={<>Stories from the <em className="text-[oklch(0.78_0.18_75)] not-italic">loading dock</em>.</>}
        subtitle="Practical playbooks, foreman war-stories, and the small things that save big days."
      />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {BLOGS.map((b, i) => (
            <Reveal key={b.slug} delay={(i % 2) * 0.08}>
              <Link to={`/blog/${b.slug}`} className="group block rounded-3xl overflow-hidden ring-soft bg-white hover:shadow-elevated transition-all hover:-translate-y-1">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={b.image} alt={b.title} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="p-7">
                  <p className="text-xs uppercase tracking-[0.18em] text-[oklch(0.65_0.16_35)] font-semibold">{b.category}</p>
                  <h2 className="mt-3 font-display text-2xl md:text-3xl font-semibold text-balance group-hover:text-primary transition-colors">{b.title}</h2>
                  <p className="mt-3 text-sm text-muted-foreground">{b.excerpt}</p>
                  <p className="mt-5 text-xs text-muted-foreground flex items-center gap-2">
                    {b.date} · {b.read} read <ArrowRight className="h-3.5 w-3.5 ml-auto group-hover:translate-x-1 transition-transform" />
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
