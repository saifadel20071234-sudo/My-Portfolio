"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, BadgeCheck, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function EducationSection() {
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
            04 — EDUCATION, HONORS &amp; CERTIFICATES
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl lg:text-5xl">
            MY ACADEMIC <span className="text-emerald-400">JOURNEY.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
            Academic foundation, national competition awards, leadership, and
            verified technical certificates.
          </p>
        </motion.div>

        {/* Education Timeline Card */}
        <div className="mt-8 space-y-4 sm:mt-12 sm:space-y-5">
          {portfolioData.education.map((edu) => (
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
                        <span className="text-emerald-400/90">Coursework:</span>{" "}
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
          {portfolioData.honors.map((honor, idx) => (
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
                <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                  <Image
                    src={honor.image}
                    alt={honor.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 540px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              {honor.gallery && honor.gallery.length > 0 && (
                <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {honor.gallery.map((src, gIdx) => (
                    <motion.div
                      key={src}
                      whileHover={{ scale: 1.05, y: -2 }}
                      transition={{ type: "spring", stiffness: 380, damping: 24 }}
                      className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-black"
                    >
                      <Image
                        src={src}
                        alt={`${honor.title} — ${gIdx + 1}`}
                        fill
                        sizes="(max-width: 768px) 45vw, 180px"
                        className="object-cover object-top"
                      />
                    </motion.div>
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
        {portfolioData.certificates.length > 0 && (
          <div className="mt-10">
            <p className="font-mono text-xs tracking-[0.22em] text-emerald-400 uppercase">
              Verified Certificates
            </p>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {portfolioData.certificates.map((cert) => (
                <motion.a
                  key={cert.title}
                  href={cert.url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#080c0a] p-4 transition-colors hover:border-emerald-500/50"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                    {cert.image ? (
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 360px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-emerald-500/15 via-[#070b09] to-black p-6 text-center">
                        <BadgeCheck className="h-12 w-12 text-emerald-400 transition-transform duration-500 group-hover:scale-110" />
                        <span className="font-mono text-xs tracking-widest text-emerald-300 uppercase">
                          Verified Credential
                        </span>
                      </div>
                    )}
                  </div>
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
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
