"use client";

import { motion } from "framer-motion";
import { SpotlightCard } from "@/components/SpotlightCard";
import { portfolioData } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-white/10 py-16 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-0">
          {/* Left: Stacked Giant Title */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 lg:pr-12"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-white/25" />
              <p className="font-mono text-xs tracking-[0.25em] text-emerald-400 uppercase">
                01 — ABOUT ME
              </p>
            </div>
            <h2 className="mt-4 font-display text-4xl leading-[0.94] font-black tracking-tight text-white uppercase sm:mt-5 sm:text-6xl lg:text-7xl">
              GET TO
              <br />
              KNOW
              <br />
              <span className="text-emerald-400">ME.</span>
            </h2>
          </motion.div>

          {/* Right: Vertical Divider + WHO I AM + Large Readable Bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-14"
          >
            <p className="font-mono text-xs font-semibold tracking-[0.25em] text-emerald-400 uppercase">
              WHO I AM
            </p>
            <h3 className="mt-2.5 font-display text-2xl leading-tight font-extrabold text-white sm:mt-3 sm:text-3xl lg:text-4xl">
              {portfolioData.about.headline}{" "}
              <span className="text-emerald-400">
                {portfolioData.about.highlight}
              </span>
            </h3>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {portfolioData.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {portfolioData.about.cards.map((card) => (
                <motion.div
                  key={card.index}
                  whileHover={{ y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 380, damping: 24 }}
                >
                  <SpotlightCard className="h-full cursor-default rounded-xl border border-white/10 bg-[#080c0a] p-5 transition-colors hover:border-emerald-500/50 hover:bg-[#0c1410]">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400">
                      <span>{card.index}</span>
                      <span className="h-px w-4 bg-white/20" />
                      <span className="text-[10px] tracking-widest text-zinc-500">
                        SERVICE
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-sm font-extrabold tracking-wide text-white">
                      {card.title}
                    </h4>
                    <p className="mt-1 font-mono text-xs text-zinc-400">
                      {card.subtitle}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
