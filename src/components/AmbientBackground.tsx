"use client";

import { motion, useReducedMotion } from "framer-motion";

const PARTICLES = [
  { id: 1, x: "8%", y: "14%", size: 2, duration: 9, delay: 0 },
  { id: 2, x: "18%", y: "72%", size: 3, duration: 12, delay: 1.2 },
  { id: 3, x: "27%", y: "34%", size: 2, duration: 10, delay: 0.5 },
  { id: 4, x: "38%", y: "84%", size: 2.5, duration: 14, delay: 2.1 },
  { id: 5, x: "49%", y: "22%", size: 2, duration: 11, delay: 0.8 },
  { id: 6, x: "58%", y: "64%", size: 3, duration: 13, delay: 1.6 },
  { id: 7, x: "68%", y: "18%", size: 2, duration: 9.5, delay: 2.5 },
  { id: 8, x: "77%", y: "48%", size: 2.5, duration: 12.5, delay: 0.3 },
  { id: 9, x: "86%", y: "78%", size: 2, duration: 10.5, delay: 1.9 },
  { id: 10, x: "92%", y: "28%", size: 3, duration: 13.5, delay: 0.9 },
  { id: 11, x: "14%", y: "46%", size: 2, duration: 11.5, delay: 2.8 },
  { id: 12, x: "63%", y: "88%", size: 2.5, duration: 10, delay: 1.1 },
  { id: 13, x: "42%", y: "52%", size: 2, duration: 12, delay: 0.4 },
  { id: 14, x: "82%", y: "12%", size: 2, duration: 11, delay: 2.2 },
];

export function AmbientBackground() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slowly drifting emerald ambient nebulas */}
      <motion.div
        animate={{
          x: ["-4%", "4%", "-4%"],
          y: ["-3%", "3%", "-3%"],
          opacity: [0.12, 0.2, 0.12],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-emerald-500/20 blur-[160px]"
      />
      <motion.div
        animate={{
          x: ["4%", "-4%", "4%"],
          y: ["3%", "-3%", "3%"],
          opacity: [0.1, 0.18, 0.1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full bg-teal-500/15 blur-[160px]"
      />

      {/* Floating starfield particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
          animate={{
            y: [0, -28, 0],
            opacity: [0.15, 0.75, 0.15],
            scale: [1, 1.35, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute rounded-full bg-emerald-300/70 shadow-[0_0_8px_rgba(52,211,153,0.6)]"
        />
      ))}
    </div>
  );
}
