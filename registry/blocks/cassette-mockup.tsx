"use client";

import { AnimatePresence, motion, useAnimationFrame, useMotionValue, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useRef, useState } from "react";

type Mode = "stop" | "play" | "ff" | "rew";

const TAPES = [
  { color: "#e11d48", name: "Summer 94", side: "Side A" },
  { color: "#0ea5e9", name: "Road Trip Mix", side: "Side B" },
  { color: "#f59e0b", name: "Late Night", side: "Side A" },
];

const SPEED: Record<Mode, number> = { ff: 5, play: 1, rew: -5, stop: 0 };

const Reel = ({ rotation, size }: { rotation: MotionValue<number>; size: MotionValue<number> }) => (
  <div className="relative grid place-items-center" style={{ height: 92, width: 92 }}>
    <motion.div className="absolute rounded-full bg-[#2b1d14]" style={{ height: size, width: size }} />
    <motion.svg className="relative size-[54px]" style={{ rotate: rotation }} viewBox="0 0 54 54">
      <circle cx="27" cy="27" fill="#f5f5f4" r="26" />
      <circle cx="27" cy="27" fill="#1c1917" r="9" />
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <rect fill="#f5f5f4" height="9" key={angle} rx="1" transform={`rotate(${angle} 27 27)`} width="5" x="24.5" y="14" />
      ))}
    </motion.svg>
  </div>
);

/** A cassette deck with real keys. Play, fast-forward and rewind change how the reels turn and how the tape moves from one spool to the other. */
export default function CassetteMockup() {
  const [mode, setMode] = useState<Mode>("stop");
  const [tape, setTape] = useState(0);
  const [ejecting, setEjecting] = useState(false);
  const rotation = useMotionValue(0);
  const position = useMotionValue(0.3);
  const rate = useRef(0);
  const left = useTransform(position, (value) => 38 + (1 - value) * 32);
  const right = useTransform(position, (value) => 38 + value * 32);
  const counter = useTransform(position, (value) => String(Math.round(value * 999)).padStart(3, "0"));

  useAnimationFrame((_, delta) => {
    rate.current += (SPEED[mode] - rate.current) * 0.06;
    rotation.set(rotation.get() + rate.current * 0.28 * delta);
    const next = Math.min(1, Math.max(0, position.get() + rate.current * 0.000012 * delta));
    position.set(next);
    if ((next >= 1 && mode !== "rew") || (next <= 0 && mode === "rew")) {
      setMode("stop");
    }
  });

  const eject = () => {
    setMode("stop");
    setEjecting(true);
    setTimeout(() => {
      setTape((value) => (value + 1) % TAPES.length);
      position.set(0.15);
      setEjecting(false);
    }, 650);
  };
  const current = TAPES[tape];
  const keys: { icon: string; label: string; mode: Mode }[] = [
    { icon: "◀◀", label: "Rewind", mode: "rew" },
    { icon: "▶", label: "Play", mode: "play" },
    { icon: "▶▶", label: "Fast forward", mode: "ff" },
  ];

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#19a49344,transparent_70%)] overflow-hidden bg-[#1f2a2e] px-4 py-16 text-stone-100 sm:py-24">
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-amber-300 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Press play on a mixtape</h2>
      </div>

      <div className="mx-auto w-full max-w-[420px] rounded-[28px] bg-gradient-to-b from-[#3a4449] to-[#262f33] p-5 shadow-[0_40px_70px_-30px_rgb(0_0_0/0.9)]">
        <div className="relative h-[230px] overflow-hidden rounded-xl bg-black/50 shadow-inner">
          <AnimatePresence mode="popLayout">
            {!ejecting && (
              <motion.div animate={{ opacity: 1, rotate: 0, y: 0 }} className="absolute inset-3 rounded-lg bg-[#d6ccb8] p-3 shadow-xl" exit={{ opacity: 0, rotate: -6, y: -80 }} initial={{ opacity: 0, y: 90 }} key={tape} transition={{ damping: 20, stiffness: 160, type: "spring" }} whileHover={{ rotate: -0.8 }}>
                <div className="rounded bg-[#f3ecda] px-3 py-2">
                  <div className="h-1.5 rounded-full" style={{ background: current.color }} />
                  <p className="mt-1.5 font-serif text-lg italic text-stone-800">{current.name}</p>
                  <p className="font-mono text-[10px] tracking-widest text-stone-500 uppercase">{current.side} · C60</p>
                </div>
                <div className="relative mt-2 flex h-[94px] items-center justify-between rounded-[40px] bg-[#1c1410] px-3">
                  <Reel rotation={rotation} size={left} />
                  <div className="h-8 flex-1 rounded bg-[#3a2a1c]/70" />
                  <Reel rotation={rotation} size={right} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-2">
            {keys.map((key) => {
              const down = mode === key.mode;
              return (
                <motion.button aria-label={key.label} aria-pressed={down} className="h-12 w-14 cursor-pointer rounded-md bg-gradient-to-b from-stone-200 to-stone-400 text-sm font-bold text-stone-700 outline-none focus-visible:ring-2 focus-visible:ring-amber-300" key={key.label} onClick={() => setMode(down ? "stop" : key.mode)} style={{ boxShadow: down ? "0 1px 0 #57534e" : "0 5px 0 #57534e, 0 9px 10px -3px rgb(0 0 0 / 0.5)" }} animate={{ y: down ? 4 : 0 }} type="button" whileTap={{ y: 4 }}>
                  {key.icon}
                </motion.button>
              );
            })}
            <motion.button aria-label="Stop" className="h-12 w-14 cursor-pointer rounded-md bg-gradient-to-b from-stone-200 to-stone-400 text-sm font-bold text-stone-700 outline-none focus-visible:ring-2 focus-visible:ring-amber-300" onClick={() => setMode("stop")} style={{ boxShadow: "0 5px 0 #57534e, 0 9px 10px -3px rgb(0 0 0 / 0.5)" }} type="button" whileTap={{ boxShadow: "0 1px 0 #57534e", y: 4 }}>■</motion.button>
            <motion.button aria-label="Eject" className="h-12 w-14 cursor-pointer rounded-md bg-gradient-to-b from-amber-300 to-amber-500 text-sm font-bold text-stone-800 outline-none focus-visible:ring-2 focus-visible:ring-amber-200" onClick={eject} style={{ boxShadow: "0 5px 0 #92400e, 0 9px 10px -3px rgb(0 0 0 / 0.5)" }} type="button" whileTap={{ boxShadow: "0 1px 0 #92400e", y: 4 }}>⏏</motion.button>
          </div>
          <div className="rounded bg-black px-2.5 py-1.5 font-mono text-lg tracking-widest text-red-500 tabular-nums"><motion.span>{counter}</motion.span></div>
        </div>
      </div>
    </section>
  );
}
