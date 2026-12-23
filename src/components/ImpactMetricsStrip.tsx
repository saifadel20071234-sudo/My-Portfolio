"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SpotlightCard } from "@/components/SpotlightCard";

interface MetricItem {
  target: number;
  prefix?: string;
  suffix: string;
  label: string;
  sublabel: string;
}

const IMPACT_METRICS: MetricItem[] = [
  {
    target: 10,
    suffix: "+",
    label: "AI, IoT & Full-Stack Projects",
    sublabel: "Production & Research Builds",
  },
  {
    target: 2,
    suffix: "nd / 45",
    label: "Teams Nationwide",
    sublabel: "RoboDam 2026 — IoT Track",
  },
  {
    target: 500,
    suffix: "+",
    label: "Hours Intensive AI Diploma",
    sublabel: "Instant Academy (Near Completion)",
  },
  {
    target: 2,
    suffix: "+",
    label: "University Conferences Led",
    sublabel: "KNU Flagship Events & Orientation",
  },
];

function AnimatedCounter({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (shouldReduceMotion) {
      const id = requestAnimationFrame(() => setValue(target));
      return () => cancelAnimationFrame(id);
    }

    let rafId = 0;
    const duration = 1250;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setValue(Math.round(eased * target));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target, shouldReduceMotion]);

  return (
    <span className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl">
      {value}
      <span className="text-emerald-400">{suffix}</span>
    </span>
  );
}

export function ImpactMetricsStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-60px" });

  return (
    <section
      aria-label="Key Impact Metrics"
      className="relative border-t border-white/10 py-10 sm:py-12"
    >
      <div ref={containerRef} className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <SpotlightCard className="h-full rounded-2xl border border-white/10 bg-[#080c0a]/90 p-4 transition-colors hover:border-emerald-500/45 sm:p-5">
                <AnimatedCounter
                  target={metric.target}
                  suffix={metric.suffix}
                  active={inView}
                />
                <p className="mt-2 font-display text-xs font-bold text-zinc-100 sm:text-sm">
                  {metric.label}
                </p>
                <p className="mt-1 font-mono text-[10px] text-zinc-500 sm:text-[11px]">
                  {metric.sublabel}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
