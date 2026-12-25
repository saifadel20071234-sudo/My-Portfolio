"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useLanguage } from "@/context/LanguageContext";

interface MetricItem {
  target: number;
  suffix: string;
  label: string;
  labelAr: string;
  sublabel: string;
  sublabelAr: string;
}

const IMPACT_METRICS: MetricItem[] = [
  {
    target: 10,
    suffix: "+",
    label: "AI, IoT & Full-Stack Projects",
    labelAr: "مشروع ذكاء اصطناعي وويب و IoT",
    sublabel: "Production & Research Builds",
    sublabelAr: "أنظمة إنتاجية وأبحاث تطبيقية",
  },
  {
    target: 2,
    suffix: "nd / 45",
    label: "Teams Nationwide",
    labelAr: "على مستوى الجمهورية (المركز الثاني)",
    sublabel: "RoboDam 2026 — IoT Track",
    sublabelAr: "مسابقة RoboDam 2026 — مسار IoT",
  },
  {
    target: 500,
    suffix: "+",
    label: "Hours Intensive AI Diploma",
    labelAr: "ساعة تدريب دبلومة الذكاء الاصطناعي",
    sublabel: "Instant Academy (Near Completion)",
    sublabelAr: "أكاديمية إنستانت (قريبة من الإتمام)",
  },
  {
    target: 2,
    suffix: "+",
    label: "University Conferences Led",
    labelAr: "مؤتمرات جامعية كبرى",
    sublabel: "KNU Flagship Events & Orientation",
    sublabelAr: "تنظيم فعاليات KNU واستقبال الدفعات",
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
    <bdi dir="ltr" className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl">
      {value}
      <span className="text-emerald-400">{suffix}</span>
    </bdi>
  );
}

export function ImpactMetricsStrip() {
  const { isArabic } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-60px" });

  return (
    <section
      aria-label={isArabic ? "أبرز الأرقام والإنجازات" : "Key Impact Metrics"}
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
                  {isArabic ? metric.labelAr : metric.label}
                </p>
                <p className="mt-1 font-mono text-[10px] text-zinc-500 sm:text-[11px]">
                  {isArabic ? metric.sublabelAr : metric.sublabel}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
