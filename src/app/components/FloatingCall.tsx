import { Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function FloatingCall() {
  return (
    <motion.a
      href="tel:8002745276"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, type: "spring" }}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-copper text-white px-5 py-3 shadow-elevated hover:scale-105 transition-transform"
      aria-label="Call Murray's Moving"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 animate-ping" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
      </span>
      <Phone className="h-4 w-4" />
      <span className="text-sm font-semibold hidden sm:inline">(800) 274-5276</span>
    </motion.a>
  );
}
