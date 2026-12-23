"use client";

import { motion, useReducedMotion } from "framer-motion";

const PARTICLES = Array.from({ length: 34 }, (_, i) => ({
  id: i + 1,
  x: `${((i * 29 + 7) % 94) + 3}%`,
  y: `${((i * 43 + 11) % 92) + 4}%`,
  size: i % 4 === 0 ? 3 : i % 2 === 0 ? 2 : 1.5,
  duration: 7 + (i % 7) * 1.4,
  delay: (i % 6) * 0.65,
  emerald: i % 3 === 0,
}));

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
          x: ["-5%", "5%", "-5%"],
          y: ["-4%", "4%", "-4%"],
          opacity: [0.14, 0.24, 0.14],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -left-40 h-[560px] w-[560px] rounded-full bg-emerald-500/20 blur-[160px]"
      />
      <motion.div
        animate={{
          x: ["5%", "-5%", "5%"],
          y: ["4%", "-4%", "4%"],
          opacity: [0.12, 0.22, 0.12],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-40 bottom-0 h-[560px] w-[560px] rounded-full bg-teal-500/18 blur-[160px]"
      />

      {/* Twinkling & drifting starfield particles matching reference video */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
          animate={{
            y: [0, -34, 0],
            x: [0, p.emerald ? 8 : -8, 0],
            opacity: [0.12, 0.85, 0.12],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute rounded-full ${
            p.emerald
              ? "bg-emerald-300/80 shadow-[0_0_8px_rgba(52,211,153,0.75)]"
              : "bg-white/70 shadow-[0_0_6px_rgba(255,255,255,0.45)]"
          }`}
        />
      ))}
    </div>
  );
}
