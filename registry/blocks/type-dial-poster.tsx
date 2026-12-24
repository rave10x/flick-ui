"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useRef } from "react";

const WORD = "ELASTIC";

const Glyph = ({ char, index, t }: { char: string; index: number; t: MotionValue<number> }) => {
  const y = useTransform(t, (value) => Math.sin(index * 0.95 + value * 7) * value * 46);
  const scaleY = useTransform(t, (value) => 1 + value * (0.5 + Math.cos(index * 1.3) * 0.35));
  const rotate = useTransform(t, (value) => Math.sin(index * 1.7) * value * 14);
  const skew = useTransform(t, (value) => value * -12);
  return (
    <motion.span className="inline-block origin-bottom" style={{ rotate, scaleY, skewX: skew, y }}>{char}</motion.span>
  );
};

/** A giant word on a dial. Turn the knob (drag round it, or use the arrow keys) and the letters stretch, wave and tip over while the colour warms up. */
export default function TypeDialPoster() {
  const knob = useRef<HTMLDivElement>(null);
  const raw = useMotionValue(0.15);
  const t = useSpring(raw, { damping: 18, stiffness: 120 });
  const angle = useTransform(t, (value) => -135 + value * 270);
  const spacing = useTransform(t, (value) => `${-0.06 + value * 0.1}em`);
  const bg = useTransform(t, [0, 0.5, 1], ["#e7e1d3", "#ffd23f", "#ff5a36"]);
  const ink = useTransform(t, [0, 1], ["#1c1917", "#1a0f0a"]);
  const label = useTransform(t, (value): string => (value < 0.2 ? "Calm" : value < 0.55 ? "Loose" : value < 0.85 ? "Wobbly" : "Unhinged"));

  const turn = (clientX: number, clientY: number) => {
    const rect = knob.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }
    const a = (Math.atan2(clientY - (rect.top + rect.height / 2), clientX - (rect.left + rect.width / 2)) * 180) / Math.PI + 90;
    const wrapped = a > 180 ? a - 360 : a;
    raw.set(Math.min(1, Math.max(0, (Math.max(-135, Math.min(135, wrapped)) + 135) / 270)));
  };

  return (
    <motion.section className="overflow-hidden [background-image:linear-gradient(90deg,#1111_1px,transparent_1px)] [background-size:8.333%_100%] px-4 py-14 sm:px-8 sm:py-20" style={{ backgroundColor: bg, color: ink }}>
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase">Specimen N° 12 — variable behaviour</p>
            <motion.p className="mt-2 font-serif text-3xl italic">{label}</motion.p>
          </div>

          <div
            aria-label="Elasticity"
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={Math.round(raw.get() * 100)}
            className="relative size-28 shrink-0 cursor-grab touch-none rounded-full bg-[#1c1917] shadow-[0_18px_24px_-12px_rgb(0_0_0/0.6),inset_0_2px_0_rgb(255_255_255/0.2)] outline-none focus-visible:ring-4 focus-visible:ring-white/70 active:cursor-grabbing sm:size-32"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowUp") {
                raw.set(Math.min(1, raw.get() + 0.08));
              } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
                raw.set(Math.max(0, raw.get() - 0.08));
              }
            }}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              turn(event.clientX, event.clientY);
            }}
            onPointerMove={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                turn(event.clientX, event.clientY);
              }
            }}
            ref={knob}
            role="slider"
            tabIndex={0}
          >
            <motion.div className="absolute inset-2 rounded-full bg-gradient-to-b from-stone-600 to-stone-800" style={{ rotate: angle }}>
              <span className="absolute top-2 left-1/2 h-8 w-1.5 -translate-x-1/2 rounded-full bg-[#ffd23f]" />
            </motion.div>
          </div>
        </div>

        <motion.h2 aria-label={WORD} className="mt-10 font-black leading-[0.9] uppercase select-none" style={{ fontSize: "clamp(3.5rem, 15.5vw, 14rem)", letterSpacing: spacing }}>
          {WORD.split("").map((char, index) => (
            <Glyph char={char} index={index} key={index} t={t} />
          ))}
        </motion.h2>

        <p className="font-mono text-[11px] tracking-[0.2em] uppercase">Drag round the dial →</p>
      </div>
    </motion.section>
  );
}
