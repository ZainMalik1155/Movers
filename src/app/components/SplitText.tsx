import { motion } from "framer-motion";

/** Letter-by-letter stagger reveal — splits each word so spaces aren't broken. */
export default function SplitText({
  text,
  className = "",
  delay = 0,
  duration = 0.7,
}: {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  const words = text.split(" ");
  let counter = 0;
  return (
    <span className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {word.split("").map((ch, ci) => {
            const i = counter++;
            return (
              <motion.span
                key={ci}
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ delay: delay + i * 0.025, duration, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {ch}
              </motion.span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
