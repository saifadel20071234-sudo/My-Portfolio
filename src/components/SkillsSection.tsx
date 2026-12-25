"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Users, ChevronRight, Sparkles } from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData, SkillCategory } from "@/data/portfolio";
import { portfolioDataAr, skillCategoryLabelsAr } from "@/data/portfolioAr";

type SkillBranch = "technical" | "soft";

export function SkillsSection() {
  const { isArabic } = useLanguage();
  const [activeBranch, setActiveBranch] = useState<SkillBranch>("technical");
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("All");

  const softSkillsList = isArabic
    ? portfolioDataAr.softSkills
    : portfolioData.softSkills;

  const filteredSkills =
    activeCategory === "All"
      ? portfolioData.skills
      : portfolioData.skills.filter((s) => s.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative border-t border-white/10 py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs tracking-[0.25em] text-emerald-400 uppercase">
            {isArabic ? "03 — مهاراتي" : "03 — MY SKILLS"}
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl lg:text-5xl">
            {isArabic ? (
              <>
                خريطة <span className="text-emerald-400">المهارات.</span>
              </>
            ) : (
              <>
                SKILLS <span className="text-emerald-400">MAP.</span>
              </>
            )}
          </h2>
          <p className="mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
            {isArabic
              ? "استكشف قدراتي عبر فرعي الهندسة التقنية والمهارات الشخصية والقيادية."
              : "Explore my capabilities across Technical Engineering and Soft Skills."}
          </p>
        </motion.div>

        {/* 2-Column Interactive Map Layout */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Interactive Branch Map */}
          <div className="lg:col-span-4">
            <div className="relative space-y-3.5 rounded-2xl border border-white/10 bg-[#080c0a]/90 p-4 sm:space-y-4 sm:p-5">
              <p className="font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase">
                {isArabic ? "اختر الفرع" : "Select Branch"}
              </p>

              {/* Branch 1: Technical Skills */}
              <div>
                <motion.button
                  type="button"
                  onClick={() => setActiveBranch("technical")}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 24 }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl border p-4 text-start transition-colors ${
                    activeBranch === "technical"
                      ? "border-emerald-400/60 bg-emerald-500/15 text-white shadow-[0_0_25px_rgba(52,211,153,0.12)]"
                      : "border-white/10 bg-black/50 text-zinc-400 hover:border-emerald-500/35 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                        activeBranch === "technical"
                          ? "border-emerald-400/50 bg-emerald-400 text-black"
                          : "border-white/10 bg-white/5 text-emerald-400"
                      }`}
                    >
                      <Cpu className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold">
                        {isArabic ? "المهارات التقنية" : "Technical Skills"}
                      </p>
                      <p className="font-mono text-[10px] text-zinc-400">
                        {portfolioData.skills.length}{" "}
                        {isArabic ? "تقنية وأداة" : "Technologies"}
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 transition-transform ${
                      activeBranch === "technical"
                        ? "rotate-90 text-emerald-400"
                        : "text-zinc-500"
                    }`}
                  />
                </motion.button>

                {/* Sub-categories Tree under Technical Skills */}
                <AnimatePresence initial={false}>
                  {activeBranch === "technical" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 ms-5 space-y-1.5 border-s border-emerald-500/30 ps-4">
                        {portfolioData.skillCategories.map((category) => {
                          const isActive = activeCategory === category;
                          return (
                            <motion.button
                              key={category}
                              type="button"
                              onClick={() => setActiveCategory(category)}
                              whileHover={{ x: 4 }}
                              whileTap={{ scale: 0.97 }}
                              className={`relative flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-start text-xs font-medium transition-colors ${
                                isActive
                                  ? "bg-emerald-400/15 font-semibold text-emerald-300"
                                  : "text-zinc-400 hover:bg-white/5 hover:text-white"
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    isActive
                                      ? "bg-emerald-400 shadow-[0_0_8px_#34d399]"
                                      : "bg-zinc-600"
                                  }`}
                                />
                                {isArabic
                                  ? skillCategoryLabelsAr[category]
                                  : category}
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Branch 2: Soft Skills */}
              <motion.button
                type="button"
                onClick={() => setActiveBranch("soft")}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl border p-4 text-left transition-colors ${
                  activeBranch === "soft"
                    ? "border-emerald-400/60 bg-emerald-500/15 text-white shadow-[0_0_25px_rgba(52,211,153,0.12)]"
                    : "border-white/10 bg-black/50 text-zinc-400 hover:border-emerald-500/35 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                      activeBranch === "soft"
                        ? "border-emerald-400/50 bg-emerald-400 text-black"
                        : "border-white/10 bg-white/5 text-emerald-400"
                    }`}
                  >
                    <Users className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold">
                      {isArabic ? "المهارات الشخصية والقيادة" : "Soft Skills"}
                    </p>
                    <p className="font-mono text-[10px] text-zinc-400">
                      {softSkillsList.length}{" "}
                      {isArabic ? "مهارات قيادية وشخصية" : "Core Strengths"}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className={`h-4 w-4 transition-transform ${
                    activeBranch === "soft"
                      ? "rotate-90 text-emerald-400"
                      : "text-zinc-500"
                  }`}
                />
              </motion.button>
            </div>
          </div>

          {/* RIGHT: Active Branch Content Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {activeBranch === "technical" ? (
                <motion.div
                  key={`tech-${activeCategory}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl border border-white/10 bg-[#080c0a]/80 p-4 sm:p-6"
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 sm:mb-5">
                    <span className="font-mono text-xs tracking-wider text-emerald-400 uppercase">
                      {isArabic
                        ? `المهارات التقنية / ${skillCategoryLabelsAr[activeCategory]}`
                        : `Technical Skills / ${activeCategory}`}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      {filteredSkills.length} {isArabic ? "عنصر" : "items"}
                    </span>
                  </div>

                  {filteredSkills.length ? (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
                      {filteredSkills.map((skill) => (
                        <motion.div
                          key={skill.name}
                          whileHover={{ y: -5, scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 24,
                          }}
                        >
                          <SpotlightCard
                            enableTilt={false}
                            className="group flex h-full cursor-pointer flex-col items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-[#090d0b] px-3 py-4 text-center transition-colors hover:border-emerald-500/50 hover:bg-[#0e1511]"
                          >
                            <div
                              className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-black font-mono text-xs font-bold tracking-wider transition-transform group-hover:scale-110"
                              style={{
                                color: skill.accent,
                                boxShadow: `0 0 18px ${skill.accent}22`,
                              }}
                            >
                              {skill.shortCode}
                            </div>
                            <p className="mt-2.5 text-[11px] font-medium text-zinc-300 group-hover:text-white">
                              {skill.name}
                            </p>
                          </SpotlightCard>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <p className="py-10 text-center font-mono text-xs text-zinc-500">
                      No technologies listed in this category yet.
                    </p>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="soft-skills"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-500/25 bg-[#080c0a]/80 p-4 text-center sm:min-h-[300px] sm:p-6 lg:p-8"
                >
                  {softSkillsList.length > 0 ? (
                    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
                      {softSkillsList.map((item) => (
                        <motion.div
                          key={item.title}
                          whileHover={{ y: -4, scale: 1.02 }}
                        >
                          <SpotlightCard className="h-full rounded-xl border border-white/10 bg-[#090d0b] p-5 text-start transition-colors hover:border-emerald-500/45">
                            <h4 className="font-display text-sm font-bold text-white">
                              {item.title}
                            </h4>
                            {item.detail && (
                              <p className="mt-1.5 text-xs text-zinc-400">
                                {item.detail}
                              </p>
                            )}
                          </SpotlightCard>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="max-w-sm space-y-3">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                        <Sparkles className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {isArabic ? "المهارات الشخصية" : "Soft Skills"}
                      </h3>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
