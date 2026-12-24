"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const COLORS = ["#ff5d73", "#ffd23f", "#3ec1d3", "#8f7bff", "#7bd389", "#ff9f1c", "#ff6bd6", "#4d8bff"];
const WORDS = ["POP!", "BOOM", "YAY", "WHEE", "POW", "SPLAT"];
const rand = (s: number) => {
  const v = Math.sin(s * 91.7) * 10000;
  return v - Math.floor(v);
};

const Balloon = ({ color, i, onPop }: { color: string; i: number; onPop: () => void }) => {
  const [popped, setPopped] = useState(false);
  const left = 4 + (i / COLORS.length) * 88;
  const duration = 9 + Math.round(rand(i + 3) * 7);
  return (
    <div className="absolute" style={{ left: `${left}%`, top: 0, bottom: 0 }}>
      <motion.div
        animate={{ y: ["0%", "-130%"] }}
        className="absolute bottom-[-90px]"
        initial={{ y: "0%" }}
        key={popped ? "gone" : "up"}
        transition={{ delay: popped ? 0 : rand(i) * 4, duration, ease: "linear", repeat: Number.POSITIVE_INFINITY }}
      >
        <AnimatePresence>
          {!popped ? (
            <motion.button
              animate={{ scale: 1 }}
              aria-label="Pop the balloon"
              className="relative block cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-white"
              exit={{ opacity: 0, scale: 1.7, transition: { duration: 0.12 } }}
              initial={{ scale: 0.9 }}
              onClick={() => {
                setPopped(true);
                onPop();
                setTimeout(() => setPopped(false), 2200);
              }}
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.span animate={{ rotate: [-4, 4, -4] }} className="relative block origin-bottom" transition={{ duration: 3 + rand(i) * 2, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}>
                <span className="block h-[92px] w-[76px] rounded-[50%_50%_48%_48%/58%_58%_42%_42%] shadow-[inset_-9px_-9px_0_rgb(0_0_0/0.12)]" style={{ background: color }} />
                <span className="absolute top-3 left-4 h-5 w-3 -rotate-[30deg] rounded-full bg-white/60" />
                <span className="mx-auto block h-0 w-0 border-x-[6px] border-b-[9px] border-x-transparent" style={{ borderBottomColor: color }} />
                <span className="mx-auto block h-24 w-px bg-white/50" />
              </motion.span>
            </motion.button>
          ) : (
            <motion.span animate={{ opacity: [1, 0], scale: [0.6, 1.4], y: -30 }} className="block w-[76px] text-center font-black text-white" initial={{ opacity: 1 }} transition={{ duration: 0.8 }}>
              {WORDS[i % WORDS.length]}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

/** A sky of rising balloons. Pop them for a burst of words; pop ten and the party starts. */
export default function BalloonPop() {
  const [score, setScore] = useState(0);
  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#ffffff8a,transparent_70%),linear-gradient(#7cc6ff,#d8f1ff)] relative h-[34rem] overflow-hidden  text-white sm:h-[38rem]">
      <div aria-hidden className="absolute bottom-10 left-[12%] h-16 w-48 rounded-full bg-white/80 blur-[1px]" />
      <div aria-hidden className="absolute top-16 right-[10%] h-14 w-40 rounded-full bg-white/70" />
      <div className="pointer-events-none absolute inset-x-0 top-8 z-10 text-center">
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase">Balloons popped</p>
        <motion.p animate={{ scale: [1.3, 1] }} className="font-black tracking-[-0.052em] drop-shadow-[0_4px_0_rgb(0_0_0/0.15)]" key={score} style={{ fontSize: "clamp(3.5rem,10vw,7rem)" }}>{score}</motion.p>
        <p className="font-serif text-xl italic drop-shadow">{score >= 10 ? "Party unlocked. Keep going." : "Pop ten to start the party."}</p>
      </div>
      {score >= 10 && (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0 opacity-30" style={{ background: "repeating-conic-gradient(from 0deg at 50% 100%, #fff 0 6deg, transparent 6deg 12deg)" }} />
      )}
      {COLORS.map((color, i) => (
        <Balloon color={color} i={i} key={i} onPop={() => setScore((v) => v + 1)} />
      ))}
    </section>
  );
}
