"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/data/portfolio";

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

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-black pt-20"
    >
      {/* 3D Perspective Green Grid Floor matching reference video */}
      <div className="perspective-grid-floor pointer-events-none absolute inset-x-[-20%] top-[54%] z-0 h-[65vh] opacity-55" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-44 bg-gradient-to-t from-black via-black/80 to-transparent" />
      <div className="pointer-events-none absolute top-[40%] left-1/2 z-0 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/18 blur-[150px]" />

      {/* Top-Left VIEW PROJECTS link matching video */}
      <motion.a
        href="#projects"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ x: 4, scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 380, damping: 24 }}
        className="absolute top-20 left-6 z-20 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.22em] text-zinc-200 uppercase transition-colors hover:text-emerald-400 sm:left-12"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
        VIEW PROJECTS
        <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
      </motion.a>

      {/* Massive 3D Metallic Chrome Text Behind Portrait */}
      <div className="pointer-events-none absolute inset-x-0 top-[34%] z-0 flex justify-center overflow-hidden px-2">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="intro-chrome-text select-none text-center font-display text-[7.5vw] leading-[0.88] font-black tracking-[0.03em] whitespace-nowrap uppercase sm:text-[6.2vw] lg:text-[8.2rem] lg:scale-x-[1.32] lg:scale-y-[1.18]"
        >
          {portfolioData.roleBigTitle}
        </motion.h2>
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-8 px-5 pt-16 sm:px-8 lg:grid-cols-12 lg:pt-20">
        {/* Left: HELLO, I'M SEIF */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="order-2 flex flex-col items-center pb-8 text-center lg:order-1 lg:col-span-4 lg:items-start lg:pb-36 lg:pl-8 lg:text-left"
        >
          <span className="font-mono text-xs font-semibold tracking-[0.3em] text-emerald-400 uppercase">
            Hello, I&apos;m
          </span>

          <h1 className="mt-1.5 font-display text-4xl font-black tracking-tight text-white uppercase sm:text-5xl">
            {portfolioData.firstName}
          </h1>

          <div className="mt-7 flex items-center gap-2.5">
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
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#090d0b]/85 text-zinc-300 transition-colors hover:border-emerald-400/60 hover:bg-emerald-400/10 hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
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
            className="relative h-[380px] w-[300px] sm:h-[470px] sm:w-[370px] lg:h-[520px] lg:w-[410px]"
          >
            <Image
              src={portfolioData.portraitUrl}
              alt={`${portfolioData.fullName} — ${portfolioData.roleSubtitle}`}
              fill
              priority
              sizes="(max-width: 768px) 300px, 410px"
              className="object-contain object-bottom drop-shadow-[0_0_35px_rgba(52,211,153,0.16)]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/75 to-transparent" />
          </motion.div>
        </motion.div>

        {/* Right: Starred Focus Pillars matching video */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="order-3 flex flex-col items-center pb-10 lg:col-span-4 lg:items-end lg:pb-24"
        >
          <ul className="space-y-2.5 text-left">
            {portfolioData.heroPillars.map((pillar) => (
              <motion.li
                key={pillar}
                whileHover={{ x: 6, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="flex cursor-default items-center gap-3 font-display text-sm font-bold text-white transition-colors hover:text-emerald-300 sm:text-base"
              >
                <Sparkles className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{pillar}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
