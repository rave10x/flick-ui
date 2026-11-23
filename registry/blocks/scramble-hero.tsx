"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const WORDS = ["Design", "Build", "Ship"];
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=";

/** Letters resolve left to right out of random glyphs. */
const useScramble = (target: string, enabled: boolean) => {
  const [text, setText] = useState(target);
  const frame = useRef(0);
  useEffect(() => {
    if (!enabled) {
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 750);
      const resolved = Math.floor(progress * target.length);
      setText(target.split("").map((letter, index) => (index < resolved ? letter : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(""));
      if (progress < 1) {
        frame.current = requestAnimationFrame(tick);
      }
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [target, enabled]);
  return enabled ? text : target;
};

/** A headline whose key word scrambles into place every few seconds, with a photo wiping in behind it. */
export default function ScrambleHero({ images = [] }: { images?: string[] }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const word = useScramble(WORDS[index], !reduceMotion);

  useEffect(() => {
    if (paused || reduceMotion) {
      return;
    }
    const timer = setInterval(() => setIndex((current) => (current + 1) % WORDS.length), 2800);
    return () => clearInterval(timer);
  }, [paused, reduceMotion]);

  return (
    <section className="overflow-hidden bg-slate-950 px-6 py-20 text-white sm:py-28" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="font-mono text-xs tracking-[0.18em] text-sky-300 uppercase">Studio · est. 2019</p>
          <h2 className="mt-4 text-[clamp(3rem,1.5rem+7vw,7rem)] leading-[0.95] font-semibold tracking-[-0.05em]">
            <span aria-hidden className="block font-mono text-sky-300 tabular-nums">{word}</span>
            <span className="sr-only">{WORDS[index]}</span>
            <span className="block text-white/90">with care.</span>
          </h2>
          <div className="mt-6 flex gap-2">
            {WORDS.map((item, position) => (
              <button aria-label={item} className="h-1.5 w-10 cursor-pointer overflow-hidden rounded-full bg-white/20" key={item} onClick={() => setIndex(position)} type="button">
                {position === index && (
                  <motion.span animate={{ width: "100%" }} className="block h-full bg-sky-300" initial={{ width: "0%" }} key={`${index}-${paused}`} transition={{ duration: paused ? 0 : 2.8, ease: "linear" }} />
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-3xl">
          <AnimatePresence initial={false}>
            <motion.div
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              className="absolute inset-0"
              initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
              key={index}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            >
              {images[index] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="size-full object-cover" draggable={false} src={images[index]} />
              ) : (
                <div className={`size-full bg-gradient-to-br ${["from-sky-500 to-indigo-800", "from-emerald-500 to-teal-800", "from-amber-500 to-rose-700"][index]}`} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
