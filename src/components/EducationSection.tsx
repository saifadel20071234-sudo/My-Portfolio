"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Expand,
  GraduationCap,
} from "lucide-react";
import { LightboxItem, LightboxModal } from "@/components/LightboxModal";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
import { portfolioDataAr } from "@/data/portfolioAr";

export function EducationSection() {
  const { isArabic } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const educationList = isArabic
    ? portfolioDataAr.education
    : portfolioData.education;
  const honorsList = isArabic ? portfolioDataAr.honors : portfolioData.honors;
  const certificatesList = isArabic
    ? portfolioDataAr.certificates
    : portfolioData.certificates;

  const lightboxItems = useMemo<LightboxItem[]>(() => {
    const items: LightboxItem[] = [];
    honorsList.forEach((honor) => {
      if (honor.image) {
        items.push({
          src: honor.image,
          title: honor.title,
          subtitle: `${honor.organization} • ${honor.date}`,
        });
      }
      if (honor.gallery) {
        honor.gallery.forEach((src, i) => {
          items.push({
            src,
            title: `${honor.title} (${i + 1}/${honor.gallery!.length})`,
            subtitle: `${honor.organization} • ${honor.date}`,
          });
        });
      }
    });
    certificatesList.forEach((cert) => {
      if (cert.image) {
        items.push({
          src: cert.image,
          title: cert.title,
          subtitle: `${cert.issuer} • ${cert.date}`,
          externalUrl: cert.url,
        });
      }
    });
    return items;
  }, [honorsList, certificatesList]);

  const openBySrc = (src: string) => {
    const idx = lightboxItems.findIndex((item) => item.src === src);
    if (idx !== -1) setLightboxIndex(idx);
  };
  return (
    <section
      id="education"
      className="relative border-t border-white/10 py-16 sm:py-24 lg:py-32"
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
            {isArabic
              ? "04 — التعليم والجوائز والشهادات"
              : "04 — EDUCATION, HONORS & CERTIFICATES"}
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl lg:text-5xl">
            {isArabic ? (
              <>
                مسيرتي <span className="text-emerald-400">الأكاديمية.</span>
              </>
            ) : (
              <>
                MY ACADEMIC <span className="text-emerald-400">JOURNEY.</span>
              </>
            )}
          </h2>
          <p className="mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
            {isArabic
              ? "التأسيس الأكاديمي، الجوائز القومية، القيادة الطلابية، والشهادات الموثقة."
              : "Academic foundation, national competition awards, leadership, and verified technical certificates."}
          </p>
        </motion.div>

        {/* Education Timeline Card */}
        <div className="mt-8 space-y-4 sm:mt-12 sm:space-y-5">
          {educationList.map((edu) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, scale: 1.008 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#080c0a] p-4 transition-colors hover:border-emerald-500/45 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 transition-transform group-hover:scale-110 sm:h-12 sm:w-12">
                    <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-emerald-400">
                      {edu.institution}
                    </p>
                    <p className="mt-1 font-mono text-xs text-zinc-400">
                      {edu.department} • {edu.period}
                      {edu.gpa ? ` • ${edu.gpa}` : ""}
                    </p>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400">
                      {edu.details}
                    </p>
                    {edu.coursework && (
                      <p className="mt-2.5 max-w-3xl font-mono text-[11px] leading-relaxed text-zinc-500">
                        <span className="text-emerald-400/90">
                          {isArabic ? "المقررات والتدريب:" : "Coursework:"}
                        </span>{" "}
                        {edu.coursework}
                      </p>
                    )}
                  </div>
                </div>

                <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {edu.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Honors & Leadership Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {honorsList.map((honor, idx) => (
            <motion.div
              key={honor.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5, scale: 1.015 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 340, damping: 24, delay: idx * 0.04 }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#080c0a] p-4 transition-colors hover:border-emerald-500/45 sm:p-6"
            >
              {honor.image && (
                <button
                  type="button"
                  onClick={() => openBySrc(honor.image!)}
                  className="group/img relative mb-5 block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-black text-left"
                >
                  <Image
                    src={honor.image}
                    alt={honor.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 540px"
                    className="object-cover transition-transform duration-500 group-hover/img:scale-105"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[10px] text-zinc-200 opacity-0 backdrop-blur-sm transition-opacity group-hover/img:opacity-100">
                    <Expand className="h-3 w-3 text-emerald-400" />
                    Zoom
                  </span>
                </button>
              )}
              {honor.gallery && honor.gallery.length > 0 && (
                <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {honor.gallery.map((src, gIdx) => (
                    <motion.button
                      key={src}
                      type="button"
                      onClick={() => openBySrc(src)}
                      whileHover={{ scale: 1.05, y: -2 }}
                      transition={{ type: "spring", stiffness: 380, damping: 24 }}
                      className="group/gal relative aspect-[4/3] cursor-pointer overflow-hidden rounded-lg border border-white/10 bg-black"
                    >
                      <Image
                        src={src}
                        alt={`${honor.title} — ${gIdx + 1}`}
                        fill
                        sizes="(max-width: 768px) 45vw, 180px"
                        className="object-cover object-top"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity group-hover/gal:opacity-100">
                        <Expand className="h-4 w-4 text-emerald-300" />
                      </span>
                    </motion.button>
                  ))}
                </div>
              )}
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 transition-transform group-hover:scale-110">
                  <Award className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-300">
                  {honor.badge}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">
                {honor.title}
              </h3>
              <p className="mt-1 font-mono text-[11px] text-emerald-400">
                {honor.organization} • {honor.date}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {honor.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Verified Certificates Grid */}
        {certificatesList.length > 0 && (
          <div className="mt-10">
            <p className="font-mono text-xs tracking-[0.22em] text-emerald-400 uppercase">
              {isArabic ? "الشهادات والتكريمات الموثقة" : "Verified Certificates"}
            </p>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {certificatesList.map((cert) => (
                <motion.div
                  key={cert.title}
                  whileHover={{ y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#080c0a] p-4 transition-colors hover:border-emerald-500/50"
                >
                  {cert.image ? (
                    <button
                      type="button"
                      onClick={() => openBySrc(cert.image!)}
                      className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-black"
                    >
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 360px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[10px] text-zinc-200 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                        <Expand className="h-3 w-3 text-emerald-400" />
                        Preview
                      </span>
                    </button>
                  ) : (
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-emerald-500/15 via-[#070b09] to-black p-6 text-center">
                        <BadgeCheck className="h-12 w-12 text-emerald-400 transition-transform duration-500 group-hover:scale-110" />
                        <span className="font-mono text-xs tracking-widest text-emerald-300 uppercase">
                          Verified Credential
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="mt-4 flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                        <BadgeCheck className="h-3.5 w-3.5" />
                        <span>
                          {cert.issuer} • {cert.date}
                        </span>
                      </div>
                      <h4 className="mt-1 font-display text-base font-bold text-white">
                        {cert.title}
                      </h4>
                    </div>
                    {cert.url && cert.url !== "#" && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${cert.title}`}
                        className="mt-1 shrink-0 text-zinc-400 transition-transform hover:translate-x-0.5 hover:-translate-y-0.5 hover:text-emerald-400"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </section>
  );
}
