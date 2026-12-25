"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { AmbientBackground } from "@/components/AmbientBackground";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
import { portfolioDataAr } from "@/data/portfolioAr";

interface PreloaderIntroProps {
  onComplete: () => void;
}

type Phase = "enter" | "playing" | "done";
type Stage = "void" | "spark" | "slit" | "unfold" | "snap" | "slam" | "lift";

/** Frame-timed to the reference video's post-ENTER metallic reveal + smooth name-to-role morph. */
const TIMELINE: { at: number; stage: Stage }[] = [
  { at: 0, stage: "spark" },
  { at: 1000, stage: "slit" },
  { at: 2300, stage: "unfold" },
  { at: 4300, stage: "slam" },
  { at: 5150, stage: "lift" },
];
const COMPLETE_AT = 6350;

/** Shared Web Audio synthesizer for multi-stage cinematic intro sound effects. */
function getAudioContext(): AudioContext | null {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    return AudioContextClass ? new AudioContextClass() : null;
  } catch {
    return null;
  }
}

function playEnterCue() {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(110, now);
    sub.frequency.exponentialRampToValueAtTime(55, now + 0.35);
    subGain.gain.setValueAtTime(0.14, now);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    sub.connect(subGain);
    subGain.connect(ctx.destination);
    sub.start(now);
    sub.stop(now + 0.42);

    [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = frequency;
      const start = now + index * 0.07;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.075, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.6);
    });
    setTimeout(() => void ctx.close(), 1200);
  } catch {
    // Audio is a progressive enhancement.
  }
}

function playStageSound(kind: "slit" | "unfold" | "slam" | "lift") {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    if (kind === "slit") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.35);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.9);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.05, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.0);
    } else if (kind === "unfold") {
      [293.66, 440, 587.33].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq * 0.9, now + i * 0.12);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.15, now + 0.9);
        gain.gain.setValueAtTime(0.0001, now + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.04, now + i * 0.12 + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.12);
        osc.stop(now + 1.15);
      });
    } else if (kind === "slam") {
      const bass = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bass.type = "sine";
      bass.frequency.setValueAtTime(140, now);
      bass.frequency.exponentialRampToValueAtTime(38, now + 0.45);
      bassGain.gain.setValueAtTime(0.18, now);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      bass.connect(bassGain);
      bassGain.connect(ctx.destination);
      bass.start(now);
      bass.stop(now + 0.55);

      const ping = ctx.createOscillator();
      const pingGain = ctx.createGain();
      ping.type = "triangle";
      ping.frequency.value = 987.77;
      pingGain.gain.setValueAtTime(0.06, now);
      pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      ping.connect(pingGain);
      pingGain.connect(ctx.destination);
      ping.start(now);
      ping.stop(now + 0.5);
    } else if (kind === "lift") {
      [392.0, 493.88, 587.33, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const start = now + i * 0.05;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.05, start + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.85);
      });
    }
    setTimeout(() => void ctx.close(), 1500);
  } catch {
    // Audio is a progressive enhancement.
  }
}

export function PreloaderIntro({ onComplete }: PreloaderIntroProps) {
  const shouldReduceMotion = useReducedMotion();
  const { isArabic } = useLanguage();
  const [phase, setPhase] = useState<Phase>("enter");
  const [stage, setStage] = useState<Stage>("void");

  const finish = () => {
    setPhase("done");
  };

  const enter = () => {
    playEnterCue();
    if (shouldReduceMotion) {
      finish();
      return;
    }
    setStage("void");
    setPhase("playing");
  };

  useEffect(() => {
    if (phase !== "playing") return;
    const timers = TIMELINE.map(({ at, stage: next }) =>
      setTimeout(() => {
        setStage(next);
        if (next === "slit" || next === "unfold" || next === "slam" || next === "lift") {
          playStageSound(next);
        }
      }, at)
    );
    timers.push(setTimeout(finish, COMPLETE_AT));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        finish();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const chromeWord = (
    <div className="pointer-events-none absolute inset-x-0 top-[42.5%] z-10 flex justify-center overflow-hidden px-2">
      <span className="chrome-shimmer select-none whitespace-nowrap text-center font-display text-[7.5vw] leading-[0.88] font-black tracking-[0.03em] uppercase sm:text-[6.2vw] lg:text-[8.2rem] lg:scale-x-[1.13] lg:scale-y-[1.18]">
        {isArabic ? portfolioDataAr.displayName : portfolioData.displayName}
      </span>
    </div>
  );

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {phase !== "done" && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            filter: "blur(6px)",
            transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 overflow-hidden bg-[#050706] select-none"
          aria-hidden={phase === "playing"}
        >
          <AmbientBackground />
          {phase === "enter" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { scale: [1, 1.18, 1], opacity: [0.22, 0.4, 0.22] }
                  }
                  transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                  className="h-[360px] w-[360px] rounded-full bg-emerald-500/25 blur-[130px]"
                />
              </div>

              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.92 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="relative z-10 flex flex-col items-center"
              >
                {/* Orbiting HUD rings + sonar pulse around ENTER */}
                <div className="relative flex items-center justify-center">
                  {!shouldReduceMotion && (
                    <>
                      <motion.span
                        animate={{ scale: [1, 1.45], opacity: [0.45, 0] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                        className="pointer-events-none absolute h-[24vh] max-h-[190px] w-[24vh] max-w-[190px] rounded-full border border-emerald-400/50"
                      />
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                        className="pointer-events-none absolute h-[28vh] max-h-[225px] w-[28vh] max-w-[225px] rounded-full border border-dashed border-emerald-400/35"
                      />
                      <motion.span
                        animate={{ rotate: -360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="pointer-events-none absolute h-[32vh] max-h-[260px] w-[32vh] max-w-[260px] rounded-full border border-white/10 border-t-emerald-400/60"
                      />
                    </>
                  )}

                  <motion.button
                    type="button"
                    onClick={enter}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.09 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.93 }}
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : {
                            boxShadow: [
                              "0 0 40px rgba(52,211,153,0.45)",
                              "0 0 70px rgba(52,211,153,0.85)",
                              "0 0 40px rgba(52,211,153,0.45)",
                            ],
                          }
                    }
                    transition={{
                      boxShadow: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
                      scale: { type: "spring", stiffness: 420, damping: 20 },
                    }}
                    className="relative z-10 flex h-[23vh] max-h-[180px] w-[23vh] max-w-[180px] cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-emerald-300 via-emerald-400 to-teal-400 font-display text-[clamp(12px,1.9vh,17px)] font-black tracking-[0.32em] text-black transition-colors hover:from-emerald-200 hover:to-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
                  >
                    {isArabic ? "دخول" : "ENTER"}
                  </motion.button>
                </div>

                <div className="mt-[7vh] flex flex-col items-center gap-3 text-center">
                  <motion.p
                    animate={shouldReduceMotion ? undefined : { opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="font-display text-[clamp(16px,2.4vh,22px)] font-extrabold tracking-wide text-white"
                  >
                    {isArabic ? portfolioDataAr.brand : portfolioData.brand}
                  </motion.p>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-[clamp(10px,1.4vh,12px)] tracking-wider text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>
                      {isArabic
                        ? "ارفع الصوت • اضغط دخول"
                        : "Turn up your volume • Tap ENTER"}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {phase === "playing" && (
            <>
              {/* Ambient steel glow behind the metallic reveal */}
              <motion.div
                animate={{
                  opacity:
                    stage === "void" || stage === "spark" || stage === "snap"
                      ? 0
                      : stage === "slit"
                        ? 0.3
                        : 0.65,
                  scale: stage === "slam" ? 1.3 : 1,
                }}
                transition={{ duration: 0.6 }}
                className="pointer-events-none absolute top-[50%] left-1/2 h-[220px] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-300/15 blur-[120px]"
              />

              {/* 1) Tiny center steel spark (reference +0.15s to +1.4s) */}
              <AnimatePresence>
                {stage === "spark" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: [0.8, 1.15, 0.9, 1] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.25, times: [0, 0.3, 0.7, 1] }}
                    className="absolute top-[48.6%] left-[49.4%] h-4 w-3 rounded-[2px] bg-gradient-to-b from-slate-100 via-white to-slate-400 shadow-[0_0_22px_6px_rgba(226,232,240,0.7)]"
                  />
                )}
              </AnimatePresence>

              {/* 2) Vertical metallic blade sweeping up and down (+1.4s to +2.9s) */}
              <AnimatePresence>
                {stage === "slit" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0"
                  >
                    <motion.div
                      initial={{ y: "14vh", scaleY: 1.5 }}
                      animate={{
                        y: ["14vh", "-21vh", "2vh", "-14vh", "-5vh", "2vh"],
                        scaleY: [1.5, 0.9, 1.2, 1, 1.3, 1.1],
                      }}
                      transition={{
                        duration: 1.5,
                        ease: "easeInOut",
                        times: [0, 0.18, 0.36, 0.55, 0.75, 1],
                      }}
                      className="absolute top-[calc(50%-17vh)] left-[50%] flex h-[34vh] w-[5vw] items-center justify-center rounded-full bg-gradient-to-b from-transparent via-slate-300/35 to-transparent shadow-[0_0_26px_6px_rgba(203,213,225,0.4)]"
                    >
                      <span className="absolute h-[2px] w-full bg-gradient-to-r from-transparent via-white/90 to-transparent" />
                      <span className="absolute h-[60%] w-[3px] rounded-full bg-white/80 shadow-[0_0_16px_4px_rgba(226,232,240,0.65)]" />
                      <span className="absolute -left-2 h-1.5 w-1.5 rotate-45 bg-emerald-300 shadow-[0_0_14px_4px_rgba(52,211,153,0.85)]" />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 3) Chrome word unfolds rightward then outward from the center (+2.9s to +5.2s) */}
              {stage === "unfold" && (
                <motion.div
                  initial={{
                    clipPath: "inset(0% 50% 0% 50%)",
                    opacity: 0.2,
                  }}
                  animate={{
                    clipPath: [
                      "inset(0% 50% 0% 50%)",
                      "inset(0% 22% 0% 50%)",
                      "inset(0% 25% 0% 31%)",
                      "inset(0% 19% 0% 24%)",
                    ],
                    scaleY: [1.5, 1.45, 1.35, 1],
                    opacity: [0.2, 1, 1, 1],
                  }}
                  transition={{
                    duration: 2.1,
                    ease: "linear",
                    times: [0, 0.25, 0.6, 1],
                  }}
                  className="pointer-events-none absolute inset-0"
                >
                  {chromeWord}
                </motion.div>
              )}

              {/* 4) Instant black cut leaving only the left half of the word */}
              {stage === "snap" && (
                <>
                  <div className="pointer-events-none absolute inset-0 [clip-path:inset(0%_50%_0%_0%)]">
                    {chromeWord}
                  </div>
                  <motion.div
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="absolute inset-0 z-20 bg-black"
                  />
                </>
              )}

              {/* 5) Full chrome word slams in from the left with a light sweep */}
              {stage === "slam" && (
                <>
                  <motion.div
                    initial={{ x: "-25vw", opacity: 0.7 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none absolute inset-0"
                  >
                    {chromeWord}
                  </motion.div>
                  <motion.div
                    initial={{ x: "-60vw", opacity: 0 }}
                    animate={{ x: "60vw", opacity: [0, 0.65, 0] }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="pointer-events-none absolute top-[50%] z-20 h-[140px] w-[22vw] -translate-y-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent blur-2xl"
                  />
                </>
              )}

              {/* 6) Smooth morph from SEIF EL-ISLAM to AI ENGINEER before Hero handoff */}
              {stage === "lift" && (
                <div className="pointer-events-none absolute inset-0">
                  <motion.div
                    initial={{ y: 0, opacity: 1, scale: 1, filter: "blur(0px)" }}
                    animate={{
                      y: "-8vh",
                      opacity: 0,
                      scale: 0.94,
                      filter: "blur(8px)",
                    }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    {chromeWord}
                  </motion.div>

                  <motion.div
                    initial={{ y: "2vh", opacity: 0, scale: 1.06, filter: "blur(8px)" }}
                    animate={{
                      y: "-8.5vh",
                      opacity: 1,
                      scale: 1,
                      filter: "blur(0px)",
                    }}
                    transition={{
                      duration: 0.65,
                      delay: 0.3,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="pointer-events-none absolute inset-x-0 top-[42.5%] z-10 flex justify-center overflow-hidden px-2"
                  >
                    <span className="intro-chrome-text select-none whitespace-nowrap text-center font-display text-[7.5vw] leading-[0.88] font-black tracking-[0.03em] uppercase sm:text-[6.2vw] lg:text-[8.2rem] lg:scale-x-[1.32] lg:scale-y-[1.18]">
                      {isArabic
                        ? portfolioDataAr.roleBigTitle
                        : portfolioData.roleBigTitle}
                    </span>
                  </motion.div>
                </div>
              )}
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
