import { useEffect, useState } from "react";

/**
 * Live status pill. Computes Open/Closed against Mon–Sat 7am–8pm America/New_York.
 * Ticks every minute. Pure client-side — but updates without a reload.
 */
export default function LiveStatus() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  // NY time
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric", minute: "2-digit", weekday: "short", hour12: true,
  });
  const parts = fmt.formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const weekday = get("weekday"); // Mon, Sun…
  const hour24 = Number(
    new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", hour12: false }).format(now)
  );
  const isSunday = weekday === "Sun";
  const open = !isSunday && hour24 >= 7 && hour24 < 20;

  const time = `${get("hour")}:${get("minute")} ${get("dayPeriod")}`;

  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 backdrop-blur px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.22em] text-white/85">
      <span className="relative flex h-2 w-2">
        {open && (
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? "bg-emerald-400" : "bg-rose-400"}`} />
      </span>
      <span>{open ? "Open now" : "Closed"}</span>
      <span className="text-white/50">·</span>
      <span>{weekday} {time} ET</span>
    </span>
  );
}
