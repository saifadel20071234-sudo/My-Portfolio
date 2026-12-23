"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData, SkillCategory } from "@/data/portfolio";

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("All");

  const filteredSkills =
    activeCategory === "All"
      ? portfolioData.skills
      : portfolioData.skills.filter((s) => s.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative border-t border-white/10 bg-black py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs tracking-[0.25em] text-emerald-400 uppercase">
            03 — MY SKILLS
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl">
            TECHNICAL <span className="text-emerald-400">SKILLS.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
            Technologies and tools I use across AI, web, and embedded systems.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mt-9 flex flex-wrap gap-2"
        >
          {portfolioData.skillCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "text-black"
                    : "border border-white/10 bg-[#080c0a] text-zinc-400 hover:border-emerald-500/40 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-emerald-400"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Compact Icon Tile Grid matching video */}
        {filteredSkills.length ? (
          <motion.div
            layout
            className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group flex cursor-pointer flex-col items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-[#090d0b] px-3 py-4 text-center transition-colors hover:border-emerald-500/50 hover:bg-[#0e1511]"
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-black font-mono text-xs font-bold tracking-wider transition-transform group-hover:scale-110"
                    style={{
                      color: skill.accent,
                      boxShadow: `0 0 18px ${skill.accent}22`,
                    }}
                  >
                    {skill.shortCode}
                  </div>
                  <p className="text-[11px] font-medium text-zinc-300 group-hover:text-white">
                    {skill.name}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <p className="mt-10 rounded-xl border border-white/10 bg-[#090d0b] px-5 py-6 text-center font-mono text-xs text-zinc-500">
            No {activeCategory.toLowerCase()} technologies listed yet.
          </p>
        )}
      </div>
    </section>
  );
}
