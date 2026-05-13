import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { BLOGS } from "@/app/data";
import Reveal from "@/app/components/Reveal";

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOGS.find((b) => b.slug === slug);

  if (!post) {
    return (
      <div className="min-h-[60vh] grid place-items-center px-6 text-center">
        <div>
          <h1 className="font-display text-4xl">Article not found</h1>
          <Link to="/blog" className="mt-6 inline-flex items-center gap-2 text-primary"><ArrowLeft className="h-4 w-4" /> Back to blog</Link>
        </div>
      </div>
    );
  }

  return (
    <article>
      <section className="relative pt-36 pb-12">
        <div className="mx-auto max-w-4xl px-6">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /> All articles</Link>
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-[oklch(0.65_0.16_35)] font-semibold">{post.category}</p>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-semibold text-balance">{post.title}</h1>
          <div className="mt-5 flex items-center gap-5 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4" /> {post.date}</span>
            <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" /> {post.read} read</span>
          </div>
        </div>
      </section>

      <Reveal>
        <div className="mx-auto max-w-5xl px-6">
          <img src={post.image} alt={post.title} className="rounded-3xl ring-soft shadow-elevated w-full aspect-[16/9] object-cover" />
        </div>
      </Reveal>

      <section className="mx-auto max-w-3xl px-6 py-16 prose-article">
        <Reveal>
          <p className="text-lg text-foreground/85 leading-relaxed">{post.excerpt}</p>
          <h2 className="mt-10 font-display text-3xl font-semibold">The short version</h2>
          <p className="mt-3 text-foreground/80 leading-relaxed">
            Every great move comes down to a few simple disciplines: pack heavy items in small boxes, label by room
            <em>and</em> priority, and keep an "open-first" carton with chargers, sheets, and coffee. The crew handles the rest.
          </p>
          <h2 className="mt-10 font-display text-3xl font-semibold">What our foremen do differently</h2>
          <ul className="mt-3 space-y-2 text-foreground/80">
            <li>· Walk the entire path before lifting a single box.</li>
            <li>· Photograph electronics before disconnecting.</li>
            <li>· Wrap drawers shut with shrink-film instead of emptying them.</li>
            <li>· Load the truck like a Tetris board — heavy, square, soft.</li>
          </ul>
          <h2 className="mt-10 font-display text-3xl font-semibold">Want a hand?</h2>
          <p className="mt-3 text-foreground/80 leading-relaxed">
            Call us at <a href="tel:8002745276" className="text-primary font-semibold">(800) 274-5276</a> or get an instant
            estimate from the <Link to="/calculator" className="text-primary font-semibold">cost calculator</Link>.
          </p>
        </Reveal>
      </section>
    </article>
  );
}
