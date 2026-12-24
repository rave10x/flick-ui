"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const FORTUNES = [
  "You will find a parking spot on the first try. Do not tell anyone.",
  "The bug is in the file you were sure was fine.",
  "A stranger will compliment your shoes. Accept it.",
  "Your next meeting could have been a haiku.",
  "Someone is thinking of you. It is your landlord.",
  "Today you will remember the password on the third attempt.",
  "Great things come to those who clear their cache.",
  "You are the main character. The side quests are laundry.",
];

const Half = ({ open, side }: { open: boolean; side: "l" | "r" }) => (
  <motion.div
    animate={open ? { rotate: side === "l" ? -16 : 16, x: side === "l" ? -34 : 34, y: 8 } : { rotate: 0, x: 0, y: 0 }}
    className="absolute inset-0"
    style={{ transformOrigin: side === "l" ? "50% 100%" : "50% 100%" }}
    transition={{ damping: 12, stiffness: 160, type: "spring" }}
  >
    <svg className="size-full overflow-visible" viewBox="0 0 200 140">
      <path d={side === "l" ? "M100 20 C 50 8, 8 40, 12 84 C 16 118, 60 128, 100 120 Z" : "M100 20 C 150 8, 192 40, 188 84 C 184 118, 140 128, 100 120 Z"} fill={side === "l" ? "#e8a94e" : "#dc9a3e"} stroke="#9a5f17" strokeWidth="3" />
      <path d={side === "l" ? "M30 60 C 50 50, 70 56, 90 70" : "M170 60 C 150 50, 130 56, 110 70"} fill="none" stroke="#b9772a" strokeLinecap="round" strokeWidth="3" />
    </svg>
  </motion.div>
);

/** Crack open a fortune cookie. The shell splits, a paper slip slides out with a very specific prophecy, and you can crack another. */
export default function FortuneCookie() {
  const [open, setOpen] = useState(false);
  const [n, setN] = useState(0);
  const [wiggle, setWiggle] = useState(0);

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#ffad3b6e,transparent_70%)] bg-[#b3261e] px-4 py-14 text-[#fff1d6] sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[640px] text-center">
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase opacity-80">Lucky Garden · Table 7</p>
        <h2 className="mt-2 font-serif text-[clamp(2.25rem,1.4rem_+_4vw,4rem)] leading-none italic">Crack it open.</h2>

        <div className="relative mx-auto mt-10 mb-6 h-72 w-72 sm:w-96">
          <AnimatePresence mode="wait">
            {open && (
              <motion.div
                animate={{ opacity: 1, rotate: -3, y: -50 }}
                className="absolute top-12 left-1/2 z-0 w-64 -translate-x-1/2 bg-white px-5 py-4 text-left text-stone-900 shadow-[0_14px_20px_-10px_rgb(0_0_0/0.5)]"
                exit={{ opacity: 0, y: 20 }}
                initial={{ opacity: 0, rotate: 0, y: 30 }}
                key={n}
                transition={{ damping: 14, delay: 0.15, stiffness: 120, type: "spring" }}
              >
                <p className="font-mono text-[9px] tracking-[0.2em] text-red-700 uppercase">Your fortune</p>
                <p className="mt-1 font-serif text-[17px] leading-snug italic">{FORTUNES[n % FORTUNES.length]}</p>
                <p className="mt-2 font-mono text-[10px] text-stone-500">Lucky numbers: 4 · 18 · 27 · 31</p>
              </motion.div>
            )}
          </AnimatePresence>
          <motion.button
            aria-label={open ? "Fortune cookie, open" : "Crack the fortune cookie"}
            className="absolute inset-x-0 bottom-6 z-10 h-44 cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-white/70"
            key={wiggle}
            onClick={() => (open ? undefined : setOpen(true))}
            transition={{ duration: 0.5 }}
            type="button"
            whileHover={open ? undefined : { rotate: [0, -3, 3, -2, 0], transition: { duration: 0.5 } }}
          >
            <Half open={open} side="l" />
            <Half open={open} side="r" />
          </motion.button>
        </div>

        <button
          className="mt-8 cursor-pointer rounded-full bg-[#fff1d6] px-6 py-3 text-sm font-semibold text-[#7a1712] transition-transform active:scale-95"
          onClick={() => {
            if (open) {
              setOpen(false);
              setWiggle((v) => v + 1);
              setTimeout(() => setN((v) => v + 1), 250);
            } else {
              setOpen(true);
            }
          }}
          type="button"
        >
          {open ? "Another cookie" : "Crack it"}
        </button>
      </div>
    </section>
  );
}
