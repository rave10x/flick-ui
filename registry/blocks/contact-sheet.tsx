"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface Props {
  images?: string[];
}

const TONES = ["#c2410c", "#0f766e", "#7c3aed", "#b45309", "#be123c", "#1d4ed8", "#4d7c0f", "#a21caf"];
const LOUPE = 120;

const Frame = ({ index, image, picked, onPick }: { image?: string; index: number; onPick: () => void; picked: boolean }) => {
  const [lens, setLens] = useState<{ x: number; y: number; px: number; py: number } | null>(null);
  const label = `${Math.floor(index / 4) * 4 + (index % 4) + 1}${index % 2 ? "A" : ""}`;
  return (
    <button
      aria-pressed={picked}
      className="group relative block aspect-[3/2] cursor-none outline-none focus-visible:ring-4 focus-visible:ring-[#ff4d2e]"
      onClick={onPick}
      onPointerLeave={() => setLens(null)}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setLens({ px: (event.clientX - rect.left) / rect.width, py: (event.clientY - rect.top) / rect.height, x: event.clientX - rect.left, y: event.clientY - rect.top });
      }}
      type="button"
    >
      <span className="absolute inset-0 overflow-hidden bg-neutral-700" style={{ background: image ? undefined : `linear-gradient(135deg, ${TONES[index % TONES.length]}, #111)` }}>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt="" className="size-full object-cover grayscale-[0.25] transition-[filter] duration-300 group-hover:grayscale-0" draggable={false} src={image} />
        ) : null}
      </span>
      <span className="absolute -bottom-5 left-0 font-mono text-[10px] tracking-widest text-[#ff9a3c]">▸ {label}</span>
      <AnimatePresence>
        {picked && (
          <motion.svg aria-hidden className="pointer-events-none absolute -inset-[8%] size-[116%] overflow-visible" viewBox="0 0 100 70">
            <motion.path animate={{ pathLength: 1 }} d="M52 6 C 20 2, 3 20, 6 38 C 9 58, 40 66, 66 62 C 92 58, 98 34, 90 18 C 84 6, 60 2, 34 8" exit={{ opacity: 0 }} fill="none" initial={{ pathLength: 0 }} stroke="#ff2d2d" strokeLinecap="round" strokeWidth="2.6" style={{ filter: "drop-shadow(0 0 1px rgb(255 45 45/0.6))" }} transition={{ duration: 0.45, ease: "easeOut" }} />
          </motion.svg>
        )}
      </AnimatePresence>
      {lens && (
        <span
          aria-hidden
          className="pointer-events-none absolute z-20 rounded-full border-[3px] border-white shadow-[0_10px_20px_rgb(0_0_0/0.5)]"
          style={{
            background: image ? `url(${image}) ${lens.px * 100}% ${lens.py * 100}% / 320% no-repeat` : TONES[index % TONES.length],
            height: LOUPE,
            left: lens.x - LOUPE / 2,
            top: lens.y - LOUPE / 2 - 40,
            width: LOUPE,
          }}
        />
      )}
    </button>
  );
};

const Strip = ({ children }: { children: React.ReactNode }) => (
  <div className="relative bg-[#0e0e0e] px-3 pt-6 pb-9 sm:px-5">
    <div aria-hidden className="absolute inset-x-0 top-1.5 h-2.5" style={{ background: "repeating-linear-gradient(90deg, #e9e5da 0 10px, transparent 10px 24px)", maskImage: "linear-gradient(#000,#000)", opacity: 0.9 }} />
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">{children}</div>
    <div aria-hidden className="absolute inset-x-0 bottom-1.5 h-2.5" style={{ background: "repeating-linear-gradient(90deg, #e9e5da 0 10px, transparent 10px 24px)", opacity: 0.9 }} />
  </div>
);

/** A contact sheet from a film shoot. Hover a frame and a loupe magnifies it; click to circle it with a red grease pencil, and the count of picks keeps score. */
export default function ContactSheet({ images = [] }: Props) {
  const [picks, setPicks] = useState<number[]>([2]);
  const toggle = (i: number) => setPicks((old) => (old.includes(i) ? old.filter((n) => n !== i) : [...old, i]));
  const frames = Array.from({ length: 8 }, (_, i) => i);
  return (
    <section className="[background-image:linear-gradient(#34312b17_1px,transparent_1px),linear-gradient(90deg,#34312b17_1px,transparent_1px)] [background-size:24px_24px] bg-[#e9e5da] px-4 py-14 text-[#1a1a1a] sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1000px]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] tracking-[0.25em] uppercase">Roll 14 · Kodak 400 · 8 exposures</p>
            <h2 className="mt-2 font-black tracking-[-0.052em] uppercase" style={{ fontSize: "clamp(2.25rem, 1.2rem + 4vw, 4.5rem)", lineHeight: 0.9 }}>Pick the keepers.</h2>
          </div>
          <div className="text-right font-mono text-xs tracking-widest uppercase">
            <motion.p animate={{ scale: 1 }} className="text-4xl font-black text-[#ff2d2d]" initial={{ scale: 1.4 }} key={picks.length}>{picks.length}</motion.p>
            circled
          </div>
        </div>
        <div className="flex flex-col gap-5 shadow-[0_30px_40px_-24px_rgb(0_0_0/0.6)]">
          <Strip>{frames.slice(0, 4).map((i) => <Frame image={images[i % Math.max(images.length, 1)]} index={i} key={i} onPick={() => toggle(i)} picked={picks.includes(i)} />)}</Strip>
          <Strip>{frames.slice(4).map((i) => <Frame image={images[i % Math.max(images.length, 1)]} index={i} key={i} onPick={() => toggle(i)} picked={picks.includes(i)} />)}</Strip>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
          <span>Hover to magnify · click to circle</span>
          <button className="cursor-pointer rounded-full border border-black/40 px-4 py-2 transition-transform active:scale-95" onClick={() => setPicks([])} type="button">Wipe the marks</button>
        </div>
      </div>
    </section>
  );
}
