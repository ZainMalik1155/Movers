import { motion } from "framer-motion";

/** Animated SVG truck driving across the bottom of a section. */
export default function TruckLine() {
  return (
    <div className="relative w-full h-16 overflow-hidden pointer-events-none select-none">
      <div className="absolute inset-x-6 bottom-3 dotted-divider text-foreground/20" />
      <motion.svg
        viewBox="0 0 120 48"
        className="absolute bottom-2 h-12 w-28 text-forest drive"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <rect x="2" y="14" width="60" height="22" rx="2" />
        <path d="M62 18 h22 l12 10 v8 h-34 z" />
        <circle cx="22" cy="38" r="5" fill="currentColor" />
        <circle cx="78" cy="38" r="5" fill="currentColor" />
        <path d="M70 22 h12 l8 6 h-20 z" fill="color-mix(in oklab, currentColor 12%, transparent)" />
      </motion.svg>
    </div>
  );
}
