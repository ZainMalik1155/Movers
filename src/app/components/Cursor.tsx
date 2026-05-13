import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Custom site cursor — a small brass dot follows the pointer with a soft
 * outer ring that lags behind via spring physics. Hides on touch devices.
 * This is the kind of detail you cannot get from a WordPress theme.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 250, damping: 28, mass: 0.6 });
  const ringY = useSpring(dotY, { stiffness: 250, damping: 28, mass: 0.6 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);

    const move = (e: PointerEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setHover(!!t?.closest("a, button, [role='button'], input, textarea, select, label"));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [dotX, dotY]);

  if (!enabled) return null;

  return (
    <>
      <style>{`@media (pointer: fine) { html, body, a, button { cursor: none !important; } }`}</style>
      <motion.div
        aria-hidden
        style={{ x: dotX, y: dotY }}
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-2 w-2 rounded-full bg-brass shadow-[0_0_12px_rgba(200,154,74,0.7)]" />
      </motion.div>
      <motion.div
        aria-hidden
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed left-0 top-0 z-[99] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            scale: hover ? 1.6 : 1,
            opacity: hover ? 1 : 0.55,
            borderColor: hover ? "var(--brass)" : "var(--forest)",
          }}
          transition={{ duration: 0.25 }}
          className="h-9 w-9 rounded-full border mix-blend-multiply"
        />
      </motion.div>
    </>
  );
}
