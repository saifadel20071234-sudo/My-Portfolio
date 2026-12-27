"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
import { portfolioDataAr } from "@/data/portfolioAr";

export function AboutSection() {
  const { isArabic } = useLanguage();
  const about = isArabic ? portfolioDataAr.about : portfolioData.about;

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
            className="lg:col-span-5 lg:pe-12"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-white/25" />
              <p className="font-mono text-xs tracking-[0.25em] text-emerald-400 uppercase">
                {isArabic ? "01 — نبذة عني" : "01 — ABOUT ME"}
              </p>
            </div>
            <h2 className="mt-4 font-display text-4xl leading-[0.94] font-black tracking-tight text-white uppercase sm:mt-5 sm:text-6xl lg:text-7xl">
              {isArabic ? (
                <>
                  تعرّف
                  <br />
                  <span className="text-emerald-400">عليّ.</span>
                </>
              ) : (
                <>
                  GET TO
                  <br />
                  KNOW
                  <br />
                  <span className="text-emerald-400">ME.</span>
                </>
              )}
            </h2>
          </motion.div>

          {/* Right: Vertical Divider + WHO I AM + Large Readable Bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 lg:border-s lg:border-white/10 lg:ps-14"
          >
            <p className="font-mono text-xs font-semibold tracking-[0.25em] text-emerald-400 uppercase">
              {isArabic ? "من أنا" : "WHO I AM"}
            </p>
            <h3 className="mt-2.5 font-display text-2xl leading-tight font-extrabold text-white sm:mt-3 sm:text-3xl lg:text-4xl">
              {about.headline}{" "}
              <span className="text-emerald-400">{about.highlight}</span>
            </h3>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
