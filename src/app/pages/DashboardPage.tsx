import { Link } from "react-router-dom";
import { BarChart3, CalendarClock, ClipboardCheck, PhoneCall, Truck } from "lucide-react";
import Reveal from "@/app/components/Reveal";

const stats = [
  { label: "Active move requests", value: "18", icon: ClipboardCheck },
  { label: "Crews scheduled", value: "7", icon: Truck },
  { label: "Avg. response time", value: "9m", icon: PhoneCall },
  { label: "This week capacity", value: "82%", icon: BarChart3 },
];

export default function DashboardPage() {
  return (
    <section className="relative overflow-hidden bg-gradient-cream px-6 py-28 md:py-36">
      <div className="absolute inset-0 bg-mesh opacity-60" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-3xl">
            <span className="pill bg-white text-forest shadow-soft">
              <CalendarClock className="h-3.5 w-3.5" /> Operations dashboard
            </span>
            <h1 className="mt-6 text-5xl md:text-7xl text-foreground leading-none">
              Murray's moving command center
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              A client-safe SPA dashboard route for reviewing daily move pipeline, crew capacity, and quote activity.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.label}>
                <article className="gradient-border p-6 shadow-soft">
                  <Icon className="h-6 w-6 text-brass" />
                  <p className="mt-8 text-4xl font-display text-foreground">{item.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{item.label}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link to="/contact" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-brass">
              Contact dispatch
            </Link>
            <Link to="/calculator" className="rounded-full border border-border bg-white px-6 py-3 font-semibold text-foreground shadow-soft">
              Open calculator
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}