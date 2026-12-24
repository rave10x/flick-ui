"use client";

import { ArrowRightIcon } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import type { ReactNode } from "react";

interface EditorialHeroProps {
  /** Background photo. Falls back to a gradient when omitted. */
  image?: string;
  lines?: string[];
  primary?: string;
  secondary?: string;
  text?: string;
}

const Magnet = ({ children }: { children: ReactNode }) => {
  const reduceMotion = useReducedMotion();
  const x = useSpring(useMotionValue(0), { damping: 16, mass: 0.4, stiffness: 200 });
  const y = useSpring(useMotionValue(0), { damping: 16, mass: 0.4, stiffness: 200 });

  return (
    <motion.div
      className="inline-block p-3 -m-3"
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      onPointerMove={(event) => {
        if (reduceMotion) {
          return;
        }
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - (rect.left + rect.width / 2)) * 0.25);
        y.set((event.clientY - (rect.top + rect.height / 2)) * 0.25);
      }}
      style={{ x, y }}
    >
      {children}
    </motion.div>
  );
};

const Line = ({ delay, text }: { delay: number; text: string }) => {
  const reduceMotion = useReducedMotion();
  let count = 0;
  return (
    <span className="-mb-[0.14em] block pb-[0.14em]">
      {text.split(" ").map((word, wordIndex, words) => (
        <span className="inline" key={`${word}-${wordIndex}`}>
          {/* Each word is one unbreakable box, so lines only wrap at spaces. */}
          <span className="inline-block overflow-hidden whitespace-nowrap align-bottom pb-[0.14em] -mb-[0.14em]">
            {Array.from(word).map((char) => {
              const index = count;
              count += 1;
              return (
                <motion.span
                  animate={{ y: "0%" }}
                  className="inline-block"
                  initial={reduceMotion ? false : { y: "110%" }}
                  key={index}
                  transition={{ delay: delay + index * 0.03, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
          {wordIndex < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
};

export default function EditorialHero({
  image,
  lines = ["Roasted slowly,", "poured carefully."],
  primary = "Shop coffee",
  secondary = "Our story",
  text = "Small-batch coffee from three family farms, roasted every week and shipped fresh.",
}: EditorialHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ offset: ["start start", "end start"], target: ref });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  return (
    <section
      className="relative isolate flex min-h-[max(36rem,88svh)] items-center overflow-hidden bg-[#1c1715] text-white"
      ref={ref}
    >
      <motion.div className="absolute inset-x-0 -inset-y-[10%] -z-20" style={{ y }}>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt="" className="size-full object-cover" fetchPriority="high" src={image} />
        ) : (
          <div className="size-full bg-[radial-gradient(60%_50%_at_75%_30%,#1d4ed8,transparent),radial-gradient(50%_60%_at_15%_85%,#0e7490,transparent)]" />
        )}
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-slate-950/20" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-slate-950 to-transparent" />

      <div className="mx-auto w-full max-w-[88rem] px-6 py-24 md:px-10">
        <h1 className="max-w-5xl text-[clamp(2.75rem,1rem+6.5vw,7.5rem)] leading-[0.95] font-bold tracking-[-0.052em] text-balance">
          {lines.map((line, index) => (
            <Line delay={0.15 + index * 0.35} key={line} text={line} />
          ))}
        </h1>
        <p className="mt-6 max-w-md text-lg text-white/80">{text}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Magnet>
            <a
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-slate-950 motion-safe:transition-colors hover:bg-sky-100"
              href="#shop"
            >
              {primary}
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Magnet>
          <Magnet>
            <a
              className="inline-flex h-12 items-center rounded-full border border-white/40 px-7 text-sm font-semibold motion-safe:transition-colors hover:bg-white/10"
              href="#story"
            >
              {secondary}
            </a>
          </Magnet>
        </div>
      </div>
    </section>
  );
}
