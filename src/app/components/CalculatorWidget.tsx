import { useState } from "react";
import { Calculator, Truck, Package } from "lucide-react";
import { Link } from "react-router-dom";

const ROOM_BASE: Record<string, number> = {
  Studio: 480,
  "1 Bedroom": 720,
  "2 Bedroom": 1180,
  "3 Bedroom": 1690,
  "4 Bedroom": 2240,
  "5+ Bedroom": 2890,
};

export default function CalculatorWidget({ embedded = false }: { embedded?: boolean }) {
  const [size, setSize] = useState("2 Bedroom");
  const [distance, setDistance] = useState(15);
  const [packing, setPacking] = useState(false);
  const [storage, setStorage] = useState(false);
  const [stairs, setStairs] = useState(0);

  const base = ROOM_BASE[size];
  const distanceCost = distance * 4.2;
  const packingCost = packing ? base * 0.22 : 0;
  const storageCost = storage ? 180 : 0;
  const stairsCost = stairs * 60;
  const subtotal = base + distanceCost + packingCost + storageCost + stairsCost;
  const low = Math.round(subtotal * 0.9);
  const high = Math.round(subtotal * 1.18);

  return (
    <div className={`rounded-3xl bg-white shadow-elevated ring-soft overflow-hidden ${embedded ? "" : ""}`}>
      <div className="grid md:grid-cols-5">
        <div className="md:col-span-3 p-8 md:p-10">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-primary font-semibold">
            <Calculator className="h-3.5 w-3.5" /> Instant estimator
          </div>
          <h3 className="mt-3 font-display text-3xl md:text-4xl font-semibold text-balance">
            Get a ballpark in <span className="text-[oklch(0.65_0.16_35)]">10 seconds</span>
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Real numbers from real moves. Final quotes after a free walkthrough.
          </p>

          <div className="mt-7 grid sm:grid-cols-2 gap-5">
            <Block label="Home size">
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              >
                {Object.keys(ROOM_BASE).map((k) => <option key={k}>{k}</option>)}
              </select>
            </Block>
            <Block label={`Distance — ${distance} mi`}>
              <input
                type="range" min={1} max={500} value={distance}
                onChange={(e) => setDistance(+e.target.value)}
                className="w-full accent-[oklch(0.65_0.16_35)]"
              />
            </Block>
            <Block label={`Flights of stairs — ${stairs}`}>
              <input
                type="range" min={0} max={6} value={stairs}
                onChange={(e) => setStairs(+e.target.value)}
                className="w-full accent-[oklch(0.65_0.16_35)]"
              />
            </Block>
            <Block label="Add-ons">
              <div className="flex flex-wrap gap-2">
                <Toggle on={packing} onClick={() => setPacking(!packing)}>Packing</Toggle>
                <Toggle on={storage} onClick={() => setStorage(!storage)}>Storage</Toggle>
              </div>
            </Block>
          </div>
        </div>

        <div className="md:col-span-2 bg-hero text-white p-8 md:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.22em] text-white/70">Estimated range</p>
            <p className="mt-3 font-display text-5xl font-semibold leading-none">
              ${low.toLocaleString()}
            </p>
            <p className="text-white/70 text-sm mt-1">to ${high.toLocaleString()}</p>
            <ul className="mt-6 space-y-2 text-sm text-white/85">
              <li className="flex items-center gap-2"><Package className="h-4 w-4" /> {size} · {distance} mi</li>
              <li className="flex items-center gap-2"><Truck className="h-4 w-4" /> {packing ? "Full pack included" : "Self-pack"}</li>
            </ul>
          </div>
          <div className="relative mt-8 flex flex-col gap-2">
            <a href="tel:8002745276" className="inline-flex items-center justify-center rounded-xl bg-white text-primary font-semibold py-3 hover:bg-cream transition">
              Call (800) 274-5276
            </a>
            {embedded && (
              <Link to="/calculator" className="text-center text-xs text-white/70 underline-offset-4 hover:underline">
                Open the full calculator →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">{label}</p>
      {children}
    </div>
  );
}

function Toggle({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
        on
          ? "bg-primary text-primary-foreground border-primary"
          : "bg-white text-foreground border-border hover:border-primary/40"
      }`}
    >
      {children}
    </button>
  );
}
