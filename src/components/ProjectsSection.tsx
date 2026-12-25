"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, Globe, Terminal } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData, ProjectItem } from "@/data/portfolio";
import { portfolioDataAr } from "@/data/portfolioAr";

function ProjectMockup({ project }: { project: ProjectItem }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
    >
      <SpotlightCard className="rounded-2xl border border-white/10 bg-[#090d0b] p-3 shadow-[0_25px_70px_rgba(0,0,0,0.8)] transition-colors hover:border-emerald-500/40 sm:p-5">
      <div className="pointer-events-none absolute -top-20 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[80px]" />

      {project.deviceType === "terminal" && project.metricsPreview ? (
        <div className="relative rounded-xl border border-white/10 bg-black p-5">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
              <Terminal className="h-3.5 w-3.5 text-emerald-400" />
              system_metrics.py
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {project.metricsPreview.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-[#080c0a] p-3.5"
              >
                <div className="font-mono text-[10px] tracking-wider text-emerald-400 uppercase">
                  {item.label}
                </div>
                <div className="mt-1 text-sm font-semibold text-white">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-black">
          {project.image && (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>
      )}

      {/* Floating Bottom-Right Category Pill matching video */}
      <div className="mt-3 flex justify-end">
        <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-black/90 px-3 py-1.5 font-mono text-[11px] font-medium tracking-wider text-zinc-200">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {project.categoryLabel}
        </span>
      </div>
      </SpotlightCard>
    </motion.div>
  );
}

export function ProjectsSection() {
  const { isArabic } = useLanguage();
  const [showAll, setShowAll] = useState(false);
  const projectsList = isArabic ? portfolioDataAr.projects : portfolioData.projects;
  const initialCount = 4;
  const visibleProjects = showAll
    ? projectsList
    : projectsList.slice(0, initialCount);
  const hiddenCount = projectsList.length - initialCount;

  return (
    <section
      id="projects"
      className="relative border-t border-white/10 py-16 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs tracking-[0.25em] text-emerald-400 uppercase">
            {isArabic ? "02 — أعمالي" : "02 — MY WORK"}
          </p>
          <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
            {isArabic ? (
              <>
                أبرز <span className="text-emerald-400">المشاريع.</span>
              </>
            ) : (
              <>
                FEATURED <span className="text-emerald-400">PROJECTS.</span>
              </>
            )}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-zinc-400 sm:text-lg">
            {isArabic
              ? "مجموعة مختارة من المشاريع التي تعكس رحلتي في الذكاء الاصطناعي والأنظمة المدمجة وتطوير الويب المتكامل."
              : "A selection of projects that showcase my development journey, technical skills, and problem-solving approach."}
          </p>
        </motion.div>

        {/* Alternating Project Showcases */}
        <div className="mt-10 space-y-16 sm:mt-16 sm:space-y-24 lg:space-y-28">
          {visibleProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5 }}
                className="group grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-14"
              >
                {/* Mockup Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <ProjectMockup project={project} />
                </div>

                {/* Details Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="h-px w-6 bg-white/25" />
                    <span className="font-mono text-xs font-medium tracking-[0.2em] text-emerald-400 uppercase">
                      {project.categoryLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                    {project.title.replace(/\.$/, "")}
                    <span className="text-emerald-400">.</span>
                  </h3>
                  <p className="mt-1.5 font-mono text-xs tracking-[0.2em] text-zinc-400 uppercase">
                    {project.subtitle}
                  </p>

                  <p className="mt-5 text-base leading-relaxed text-zinc-300">
                    {project.description}
                  </p>

                  {/* 2-Column Features */}
                  <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="mt-7">
                    <p className="font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase">
                      {isArabic ? "التقنيات المستخدمة" : "Built With"}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <motion.span
                          key={t}
                          whileHover={{ y: -2, scale: 1.06 }}
                          transition={{ type: "spring", stiffness: 420, damping: 22 }}
                          className="cursor-default rounded-full border border-white/10 bg-[#090d0b] px-3.5 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                        >
                          <bdi dir="ltr">{t}</bdi>
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2, scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ type: "spring", stiffness: 400, damping: 22 }}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-emerald-300"
                    >
                      <GithubIcon className="h-4 w-4" />
                      {isArabic ? "عرض على GitHub" : "VIEW ON GITHUB"}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </motion.a>
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2, scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        transition={{ type: "spring", stiffness: 400, damping: 22 }}
                        className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-emerald-300 transition-colors hover:bg-emerald-400 hover:text-black"
                      >
                        <Globe className="h-4 w-4" />
                        {isArabic ? "معاينة المشروع" : "LIVE PROJECT"}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Show All / Show Less Toggle */}
        {hiddenCount > 0 && (
          <div className="mt-14 flex justify-center sm:mt-20">
            <motion.button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-emerald-500/45 bg-emerald-500/15 px-7 py-3.5 font-mono text-xs font-bold tracking-wider text-emerald-300 uppercase shadow-[0_0_30px_rgba(52,211,153,0.14)] transition-colors hover:bg-emerald-400 hover:text-black"
            >
              {showAll ? (
                <>
                  {isArabic ? "عرض مشاريع أقل" : "Show Less Projects"}
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  {isArabic
                    ? `عرض كل المشاريع (${hiddenCount} إضافية)`
                    : `Show All Projects (${hiddenCount} More)`}
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </motion.button>
          </div>
        )}

        {/* Explore More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 flex flex-col items-center justify-center gap-4 border-t border-white/10 pt-14 text-center"
        >
          <p className="font-mono text-xs tracking-[0.25em] text-zinc-400 uppercase">
            {isArabic ? "حابب تشوف مشاريع أكتر؟" : "Want to see more?"}
          </p>
          <a
            href={portfolioData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-6 py-3 font-mono text-xs font-semibold tracking-wider text-emerald-300 transition-all hover:bg-emerald-400 hover:text-black"
          >
            <GithubIcon className="h-4 w-4" />
            {isArabic ? "تصفح حسابي على GitHub" : "EXPLORE MY GITHUB"}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
