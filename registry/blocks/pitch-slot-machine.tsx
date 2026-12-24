"use client";

import { animate, motion, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

const REELS = [
  ["Uber for", "Tinder for", "Airbnb for", "Spotify for", "Duolingo for", "Slack for"],
  ["dogs", "houseplants", "grandmas", "left socks", "wizards", "sourdough"],
  ["powered by vibes", "but on the blockchain", "with a tiny AI", "that sends push notifications", "in dark mode", "made by one very tired person"],
];
const ROW = 76;

const Reel = ({ items, locked, spinKey, onDone, index }: { index: number; items: string[]; locked: boolean; onDone: (word: string) => void; spinKey: number }) => {
  const n = items.length;
  const y = useMotionValue(-n * ROW);
  const pick = useRef(0);
  const lockedRef = useRef(locked);
  useEffect(() => {
    lockedRef.current = locked;
  }, [locked]);

  useEffect(() => {
    if (spinKey === 0 || lockedRef.current) {
      return;
    }
    const target = (pick.current + 1 + Math.floor(Math.random() * (n - 1))) % n;
    const steps = ((target - pick.current + n) % n) + n * (3 + index);
    const from = pick.current + n;
    const controls = animate(y, -(from + steps) * ROW, {
      duration: 1.1 + index * 0.45,
      ease: [0.2, 0.7, 0.2, 1],
      onComplete: () => {
        pick.current = target;
        y.set(-(target + n) * ROW);
        onDone(items[target]);
      },
    });
    y.set(-from * ROW);
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spinKey]);

  const strip = Array.from({ length: 9 }, () => items).flat();
  return (
    <div className={`relative h-[76px] overflow-hidden rounded-xl border-4 bg-white text-stone-900 ${locked ? "border-amber-400" : "border-stone-800"}`}>
      <motion.div style={{ y }}>
        {strip.map((word, i) => (
          <div className="grid h-[76px] place-items-center px-3 text-center text-lg leading-tight font-black sm:text-2xl" key={i}>{word}</div>
        ))}
      </motion.div>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/25" />
    </div>
  );
};

/** A slot machine that pitches your next startup. Pull the lever, lock the reels you like, spin the rest. */
export default function PitchSlotMachine() {
  const [spinKey, setSpinKey] = useState(0);
  const [locks, setLocks] = useState([false, false, false]);
  const [words, setWords] = useState(["Uber for", "dogs", "powered by vibes"]);
  const [pulled, setPulled] = useState(false);

  const spin = () => {
    setPulled(true);
    setTimeout(() => setPulled(false), 350);
    setSpinKey((v) => v + 1);
  };

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#ae21865c,transparent_70%)] bg-[#1b1340] px-4 py-14 text-white sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[760px]">
        <div className="mb-8 text-center">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#ffcf4a] uppercase">Idea machine · 1 coin</p>
          <h2 className="mt-2 font-black tracking-[-0.052em]" style={{ fontSize: "clamp(2.25rem,1.3rem + 4vw,4.25rem)" }}>Pitch me something.</h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="grid flex-1 gap-3 rounded-[28px] bg-gradient-to-b from-[#e63946] to-[#a4161a] p-4 shadow-[0_30px_50px_-20px_rgb(0_0_0/0.7),inset_0_3px_0_rgb(255_255_255/0.3)] sm:p-6">
            {REELS.map((items, i) => (
              <div className="flex items-center gap-3" key={i}>
                <div className="min-w-0 flex-1">
                  <Reel index={i} items={items} locked={locks[i]} onDone={(w) => setWords((old) => old.map((o, j) => (j === i ? w : o)))} spinKey={spinKey} />
                </div>
                <button
                  aria-label={`${locks[i] ? "Unlock" : "Lock"} reel ${i + 1}`}
                  aria-pressed={locks[i]}
                  className={`grid size-12 shrink-0 cursor-pointer place-items-center rounded-full text-xs font-bold transition-colors ${locks[i] ? "bg-[#ffcf4a] text-stone-900" : "bg-black/30 text-white"}`}
                  onClick={() => setLocks((old) => old.map((o, j) => (j === i ? !o : o)))}
                  type="button"
                >
                  {locks[i] ? "HELD" : "HOLD"}
                </button>
              </div>
            ))}
          </div>

          <button aria-label="Pull the lever" className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 relative h-40 w-12 shrink-0 cursor-pointer outline-none" onClick={spin} type="button">
            <span className="absolute top-0 left-1/2 h-32 w-2 -translate-x-1/2 rounded-full bg-stone-300" />
            <motion.span animate={{ y: pulled ? 96 : 0 }} className="absolute top-0 left-1/2 size-12 -translate-x-1/2 rounded-full bg-[#ffcf4a] shadow-[inset_-5px_-5px_0_rgb(0_0_0/0.18),0_8px_0_rgb(0_0_0/0.3)]" transition={{ damping: 10, stiffness: 300, type: "spring" }} />
          </button>
        </div>

        <p className="mt-8 text-center font-serif text-[clamp(1.4rem,1rem_+_1.6vw,2.25rem)] leading-tight italic">
          “{words[0]} {words[1]}, {words[2]}.”
        </p>
        <p className="mt-2 text-center font-mono text-[11px] tracking-[0.2em] text-white/60 uppercase">Pull the lever · hold what you like</p>
      </div>
    </section>
  );
}
