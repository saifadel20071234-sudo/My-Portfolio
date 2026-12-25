"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, MessageCircle, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
import { portfolioDataAr } from "@/data/portfolioAr";

const heroSocials = [
  {
    label: "Email",
    href: portfolioData.socials.email,
    icon: <Mail className="h-4 w-4" />,
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/${portfolioData.phoneRaw.replace(/[^0-9]/g, "")}`,
    icon: <MessageCircle className="h-4 w-4" />,
  },
  {
    label: "GitHub",
    href: portfolioData.socials.github,
    icon: <GithubIcon className="h-4 w-4" />,
  },
  {
    label: "LinkedIn",
    href: portfolioData.socials.linkedin,
    icon: <LinkedinIcon className="h-4 w-4" />,
  },
];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const { isArabic } = useLanguage();
  const roleTitle = isArabic ? portfolioDataAr.roleBigTitle : portfolioData.roleBigTitle;
  const firstName = isArabic ? portfolioDataAr.firstName : portfolioData.firstName;
  const pillars = isArabic ? portfolioDataAr.heroPillars : portfolioData.heroPillars;

  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden pt-20 pb-8 lg:justify-end lg:pb-0"
    >
      {/* 3D Perspective Green Grid Floor matching reference video */}
      <div className="perspective-grid-floor pointer-events-none absolute inset-x-[-20%] top-[46%] z-0 h-[65vh] opacity-55 lg:top-[54%]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-44 bg-gradient-to-t from-black via-black/80 to-transparent" />
      <div className="pointer-events-none absolute top-[35%] left-1/2 z-0 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/18 blur-[120px] sm:h-[440px] sm:w-[440px] sm:blur-[150px] lg:top-[40%]" />

      {/* Massive 3D Metallic Chrome Text Behind Portrait */}
      <div className="pointer-events-none absolute inset-x-0 top-[14%] z-0 flex justify-center overflow-hidden px-2 sm:top-[20%] lg:top-[34%]">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`hero-chrome-glint select-none text-center font-display leading-[0.95] font-black tracking-tight uppercase ${
            isArabic
              ? "text-[9.5vw] sm:text-[8.2vw] lg:text-[6.8rem]"
              : "text-[13vw] leading-[0.88] sm:text-[11vw] lg:text-[9.5rem]"
          }`}
        >
          {roleTitle}
        </motion.h2>
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-5 px-5 pt-10 sm:gap-8 sm:px-8 sm:pt-14 lg:grid-cols-12 lg:pt-20">
        {/* Left: HELLO, I'M SAIF */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="order-2 flex flex-col items-center pb-2 text-center lg:order-1 lg:col-span-4 lg:items-start lg:pb-36 lg:ps-8 lg:text-start"
        >
          <span className="font-mono text-xs font-semibold tracking-[0.3em] text-emerald-400 uppercase">
            {isArabic ? "أهلاً، أنا" : "Hello, I'm"}
          </span>

          <h1 className="mt-1.5 font-display text-3xl font-black tracking-tight text-white uppercase sm:text-5xl">
            {firstName}
          </h1>

          <div className="mt-5 flex items-center gap-2.5 sm:mt-7">
            {heroSocials.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                whileHover={{ y: -4, scale: 1.12 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#090d0b]/85 text-zinc-300 transition-colors hover:border-emerald-400/60 hover:bg-emerald-400/10 hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:h-11 sm:w-11"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Center: Frameless Cutout Portrait with Continuous Living Motion */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-4"
        >
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    y: [0, -10, 0],
                    scale: [1, 1.018, 1],
                    rotate: [0, 0.45, 0, -0.45, 0],
                  }
            }
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.035, y: -6 }}
            className="relative h-[300px] w-[240px] sm:h-[430px] sm:w-[340px] lg:h-[520px] lg:w-[410px]"
          >
            <Image
              src={portfolioData.portraitUrl}
              alt={`${portfolioData.fullName} — ${portfolioData.roleSubtitle}`}
              fill
              priority
              sizes="(max-width: 640px) 240px, (max-width: 1024px) 340px, 410px"
              className="object-contain object-bottom drop-shadow-[0_0_35px_rgba(52,211,153,0.16)]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black via-black/75 to-transparent sm:h-28" />
          </motion.div>
        </motion.div>

        {/* Right: Starred Focus Pillars matching video */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="order-3 flex flex-col items-center pb-4 lg:col-span-4 lg:items-end lg:pb-24"
        >
          <ul className="grid grid-cols-1 gap-2 text-start sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-1 lg:space-y-2.5">
            {pillars.map((pillar) => (
              <motion.li
                key={pillar}
                whileHover={{ x: 6, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="flex cursor-default items-center gap-2.5 font-display text-xs font-bold text-white transition-colors hover:text-emerald-300 sm:gap-3 sm:text-base"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-400 sm:h-4 sm:w-4" />
                <span>{pillar}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
