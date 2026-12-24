"use client";

import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const LINES = ["MAKE", "SOME", "NOISE"];
const COLORS = ["#ef4444", "#2563eb", "#f59e0b", "#16a34a", "#111827", "#db2777"];

const rand = (seed: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
};

interface LetterProps {
  boardRef: React.RefObject<HTMLDivElement | null>;
  char: string;
  color: string;
  index: number;
  lined: boolean;
  size: number;
  target: { x: number; y: number };
  scatter: { x: number; y: number };
  tilt: number;
  z: number;
  onGrab: (id: number) => void;
}

const Letter = ({ boardRef, char, color, index, lined, onGrab, scatter, size, target, tilt, z }: LetterProps) => {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(scatter.x);
  const y = useMotionValue(scatter.y);
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const goal = lined ? target : scatter;
    const options = reduceMotion ? { duration: 0 } : { damping: 16, delay: index * 0.035, stiffness: 120, type: "spring" as const };
    const a = animate(x, goal.x, options);
    const b = animate(y, goal.y, options);
    return () => {
      a.stop();
      b.stop();
    };
  }, [index, lined, reduceMotion, scatter, target, x, y]);

  return (
    <motion.button
      animate={{ rotate: lifted ? 0 : lined ? 0 : tilt, scale: lifted ? 1.18 : 1 }}
      aria-label={char}
      className="absolute top-0 left-0 grid cursor-grab place-items-center rounded-[10px] font-black text-white shadow-[0_6px_0_rgb(0_0_0/0.28),0_14px_20px_-8px_rgb(0_0_0/0.4)] outline-none select-none focus-visible:ring-4 focus-visible:ring-white active:cursor-grabbing"
      drag
      dragConstraints={boardRef}
      dragElastic={0.15}
      dragMomentum={false}
      onDragEnd={() => setLifted(false)}
      onDragStart={() => {
        setLifted(true);
        onGrab(index);
      }}
      onPointerDown={() => onGrab(index)}
      style={{ background: color, fontSize: size * 0.62, height: size, width: size, x, y, zIndex: z }}
      transition={{ damping: 14, stiffness: 300, type: "spring" }}
      type="button"
    >
      {char}
    </motion.button>
  );
};

/** Fridge-magnet letters on a board. Drag them anywhere, shake them loose, or line them up into the sentence. */
export default function MagneticLetters() {
  const board = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [lined, setLined] = useState(false);
  const [order, setOrder] = useState<number[]>([]);

  useEffect(() => {
    const node = board.current;
    if (!node) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const size = width < 560 ? 46 : 74;
  const height = width < 560 ? 420 : 460;
  const chars = LINES.flatMap((line, l) => line.split("").map((char, c) => ({ c, char, l, line })));

  const targets = chars.map(({ c, l, line }) => ({
    x: Math.round(width / 2 - (line.length * (size + 8)) / 2 + c * (size + 8)),
    y: Math.round(height / 2 - (LINES.length * (size + 14)) / 2 + l * (size + 14)),
  }));
  const scatters = chars.map((_, index) => ({
    x: Math.round(rand(index + 1) * Math.max(0, width - size)),
    y: Math.round(rand(index + 40) * (height - size)),
  }));

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:14px_14px] bg-[#e9e4d8] px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase">Magnet board</p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,1.2rem+3vw,3.5rem)] leading-none italic">Say it with letters.</h2>
          </div>
          <div className="flex gap-2">
            <button className="cursor-pointer rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition-transform active:scale-95" onClick={() => setLined(true)} type="button">Line them up</button>
            <button className="cursor-pointer rounded-full border border-stone-900/30 px-5 py-2.5 text-sm font-medium transition-transform active:scale-95" onClick={() => setLined(false)} type="button">Shake loose</button>
          </div>
        </div>

        <div
          className="relative overflow-hidden rounded-[22px] bg-[#f7f5ef] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08),0_30px_50px_-30px_rgb(0_0_0/0.35)]"
          ref={board}
          style={{ backgroundImage: "radial-gradient(rgb(0 0 0/0.07) 1px, transparent 1px)", backgroundSize: "22px 22px", height }}
        >
          {width > 0 &&
            chars.map((item, index) => (
              <Letter
                boardRef={board}
                char={item.char}
                color={COLORS[index % COLORS.length]}
                index={index}
                key={index}
                lined={lined}
                onGrab={(id) => setOrder((previous) => [...previous.filter((value) => value !== id), id])}
                scatter={scatters[index]}
                size={size}
                target={targets[index]}
                tilt={Math.round((rand(index + 90) - 0.5) * 36)}
                z={order.indexOf(index) + 1}
              />
            ))}
          <p className="pointer-events-none absolute right-4 bottom-3 font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">Drag any letter</p>
        </div>
      </div>
    </section>
  );
}
