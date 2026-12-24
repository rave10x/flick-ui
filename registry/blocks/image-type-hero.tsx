"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface ImageTypeHeroProps {
  captions?: string[];
  images?: string[];
  word?: string;
}

const TONES = ["linear-gradient(135deg,#f97316,#be123c)", "linear-gradient(135deg,#0ea5e9,#1e3a8a)", "linear-gradient(135deg,#84cc16,#166534)", "linear-gradient(135deg,#f59e0b,#b45309)", "linear-gradient(135deg,#ec4899,#6d28d9)", "linear-gradient(135deg,#14b8a6,#0f766e)"];

const Letter = ({ caption, glyph, image, index, mx, my, onHover }: { caption: string; glyph: string; image?: string; index: number; mx: MotionValue<number>; my: MotionValue<number>; onHover: (text: string | null) => void }) => {
  const reduceMotion = useReducedMotion();
  const [shift, setShift] = useState(0);
  const px = useTransform(mx, (value) => 50 + value * (14 + index * 2));
  const py = useTransform(my, (value) => 50 + value * 10);
  const position = useMotionTemplate`${px}% ${py}%`;
  const fill = image ? `url(${image})` : TONES[(index + shift) % TONES.length];

  return (
    <motion.button
      aria-label={`${glyph}: ${caption}`}
      className="relative cursor-pointer leading-[0.8] outline-none"
      initial={{ opacity: 0, y: 80 }}
      onBlur={() => onHover(null)}
      onClick={() => setShift((value) => value + 1)}
      onFocus={() => onHover(caption)}
      onPointerEnter={() => onHover(caption)}
      onPointerLeave={() => onHover(null)}
      transition={{ damping: 18, delay: reduceMotion ? 0 : index * 0.08, stiffness: 140, type: "spring" }}
      type="button"
      viewport={{ once: true }}
      whileHover={{ rotate: index % 2 ? 2.5 : -2.5, scale: 1.04, y: -18 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.97 }}
    >
      <motion.span
        className="block bg-cover bg-clip-text px-[0.02em] text-transparent"
        key={shift}
        style={{ backgroundImage: fill, backgroundPosition: position, backgroundSize: "260% auto", WebkitTextFillColor: "transparent" }}
      >
        {glyph}
      </motion.span>
      <span aria-hidden className="pointer-events-none absolute inset-0 text-transparent [-webkit-text-stroke:2px_#1c1917]">{glyph}</span>
    </motion.button>
  );
};

/** A poster headline where every letter is a window onto a different photo. Photos drift with the pointer, a letter lifts when you hover it, and a click swaps its picture. */
export default function ImageTypeHero({ captions = ["Dune light", "Salt flat", "Harbour at six", "Terracotta", "Pine smoke", "Open road"], images = [], word = "SUMMER" }: ImageTypeHeroProps) {
  const stage = useRef<HTMLDivElement>(null);
  const [caption, setCaption] = useState<string | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { damping: 30, stiffness: 90 });
  const my = useSpring(rawY, { damping: 30, stiffness: 90 });

  useEffect(() => {
    // With no pointer around, the photos still drift slowly.
    let frame = 0;
    const tick = (now: number) => {
      if (!document.hasFocus() || stage.current?.matches(":hover")) {
        frame = requestAnimationFrame(tick);
        return;
      }
      rawX.set(Math.sin(now / 2600));
      rawY.set(Math.cos(now / 3400) * 0.6);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [rawX, rawY]);

  const letters = word.split("");
  return (
    <section
      className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:32px_32px] relative overflow-hidden bg-[#f1ece2] px-5 pt-6 pb-12 text-stone-900 sm:px-8"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        rawX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
        rawY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
      }}
      ref={stage}
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="flex items-center justify-between border-b border-stone-900/30 pb-3 font-mono text-[11px] tracking-[0.2em] uppercase">
          <span>Postcards from the long season</span>
          <span className="hidden sm:inline">Vol. 3 · Photographs</span>
          <span>N° 21</span>
        </div>

        <h2 aria-label={word} className="mt-8 flex justify-between font-black tracking-[-0.052em]" style={{ fontSize: `min(24rem, calc(90vw / ${letters.length * 0.84}))` }}>
          {letters.map((glyph, index) => (
            <Letter caption={captions[index % captions.length]} glyph={glyph} image={images[index % Math.max(images.length, 1)]} index={index} key={index} mx={mx} my={my} onHover={setCaption} />
          ))}
        </h2>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-stone-900/30 pt-3">
          <p className="max-w-xs font-serif text-lg leading-snug italic">Six letters, six places. Point at one, or click to trade its picture.</p>
          <div className="h-8 min-w-[12rem] text-right font-mono text-xs tracking-[0.2em] uppercase">
            <motion.span animate={{ opacity: 1, y: 0 }} className="inline-block" initial={{ opacity: 0, y: 8 }} key={caption ?? "idle"}>
              {caption ? `Fig. — ${caption}` : "Hover the letters ↑"}
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}
