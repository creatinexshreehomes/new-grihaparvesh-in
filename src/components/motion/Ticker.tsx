import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

const ITEMS = [
  "🏠 New listing in Kankarbagh — ₹45L",
  "✅ Property verified in Gaya",
  "👤 New agent joined from Muzaffarpur",
  "📍 500+ properties in Boring Road",
  "💬 1,200 inquiries sent today",
];

export function Ticker() {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const loop = [...ITEMS, ...ITEMS];
  return (
    <div
      className="overflow-hidden bg-navy/5 border-y border-navy/10 py-2.5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        className="flex gap-10 whitespace-nowrap text-sm text-navy/80 font-medium"
        animate={reduce ? {} : { x: paused ? undefined : ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        style={{ willChange: "transform" }}
      >
        {loop.map((it, i) => (
          <span key={i} className="flex items-center gap-2">
            <span>{it}</span>
            <span className="opacity-30">•</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
