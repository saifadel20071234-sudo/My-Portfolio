"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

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

/** Short chime on ENTER, matching the reference intro's volume cue without an external asset. */
function playEnterCue() {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((frequency, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = frequency;
      const start = now + index * 0.09;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.08, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.6);
    });
    setTimeout(() => void ctx.close(), 1200);
  } catch {
    // Audio is a progressive enhancement; ignore blocked or unavailable contexts.
  }
}

export function PreloaderIntro({ onComplete }: PreloaderIntroProps) {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("enter");
  const [stage, setStage] = useState<Stage>("void");

  const finish = () => {
    setPhase("done");
    onComplete();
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
      setTimeout(() => setStage(next), at)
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
        {portfolioData.displayName}
      </span>
    </div>
  );

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeOut" } }}
          className="fixed inset-0 z-50 overflow-hidden bg-black select-none"
          aria-hidden={phase === "playing"}
        >
          {phase === "enter" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-[340px] w-[340px] rounded-full bg-emerald-500/20 blur-[130px]" />
              </div>

              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.94 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative z-10 flex flex-col items-center"
              >
                <motion.button
                  type="button"
                  onClick={enter}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.07 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 420, damping: 22 }}
                  className="flex h-[23vh] max-h-[180px] w-[23vh] max-w-[180px] cursor-pointer items-center justify-center rounded-full bg-emerald-400 font-display text-[clamp(11px,1.8vh,16px)] font-extrabold tracking-[0.3em] text-black shadow-[0_0_50px_rgba(52,211,153,0.65)] transition-colors hover:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
                >
                  ENTER
                </motion.button>

                <div className="mt-[6vh] text-center">
                  <p className="font-display text-[clamp(14px,2.2vh,20px)] font-bold tracking-wide text-white">
                    {portfolioData.brand}
                  </p>
                  <p className="mt-[4.5vh] text-[clamp(11px,1.7vh,15px)] text-zinc-400">
                    Turn up your volume for the best experience
                  </p>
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
                      {portfolioData.roleBigTitle}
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
