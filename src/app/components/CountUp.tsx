import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function CountUp({
  to,
  duration = 1.8,
  decimals = 0,
  format,
}: {
  to: number;
  duration?: number;
  decimals?: number;
  format?: (n: number) => string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [text, setText] = useState(format ? format(0) : (0).toFixed(decimals));
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: duration * 1000, bounce: 0 });
  const rounded = useTransform(spring, (v) =>
    format ? format(v) : v.toLocaleString(undefined, { maximumFractionDigits: decimals, minimumFractionDigits: decimals })
  );

  useEffect(() => {
    const unsub = rounded.on("change", (v) => setText(String(v)));
    return () => unsub();
  }, [rounded]);

  useEffect(() => {
    if (inView) mv.set(to);
  }, [inView, to, mv]);

  return <span ref={ref}>{text}</span>;
}
