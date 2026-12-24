"use client";

import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useState } from "react";

const SIZES = [
  { fill: 0.55, id: "S", label: "Small", price: 3.2 },
  { fill: 0.75, id: "M", label: "Medium", price: 3.8 },
  { fill: 0.95, id: "L", label: "Large", price: 4.4 },
];
const MILKS = [
  { color: "#4a2c17", id: "black", label: "Black", price: 0 },
  { color: "#9a6b43", id: "oat", label: "Oat", price: 0.5 },
  { color: "#c79a6b", id: "whole", label: "Whole", price: 0.4 },
];

/** A cup you build. Pick a size and the coffee level rises with a wave, pick a milk and the colour blends, add shots and the price rolls. */
export default function CoffeeCupMockup({ bare = false }: { bare?: boolean }) {
  const reduceMotion = useReducedMotion();
  const [size, setSize] = useState(1);
  const [milk, setMilk] = useState(0);
  const [shots, setShots] = useState(1);
  const [added, setAdded] = useState(false);

  const total = SIZES[size].price + MILKS[milk].price + (shots - 1) * 0.6;
  const price = useSpring(total, { damping: 26, stiffness: 160 });
  price.set(total);
  const shown = useTransform(price, (value) => `$${value.toFixed(2)}`);
  const top = 190 - SIZES[size].fill * 120;

  return (
    <section className={bare ? "" : "[background-image:radial-gradient(ellipse_at_50%_40%,#b766332e,transparent_70%)] overflow-hidden bg-[#f6efe6] px-4 py-16 text-[#3b2417] sm:py-24"}>
      {!bare && (
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="font-mono text-xs tracking-[0.18em] text-amber-800 uppercase">Interactive mock-up</p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,1.3rem+4vw,4rem)] leading-[1.05]">Build your cup</h2>
        </div>
      )}
      <div className="mx-auto w-full max-w-sm">
        <div className="relative mx-auto h-64 w-64">
          <svg aria-hidden className="absolute -top-2 left-1/2 h-16 w-28 -translate-x-1/2 text-[#3b2417]/30" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" viewBox="0 0 112 64">
            {[28, 56, 84].map((x, index) => (
              <motion.path animate={reduceMotion ? undefined : { opacity: [0, 0.9, 0], y: [8, -6, -18] }} d={`M${x} 58 C ${x - 12} 44, ${x + 12} 32, ${x} 18`} key={x} transition={{ delay: index * 0.5, duration: 2.6, ease: "easeOut", repeat: Number.POSITIVE_INFINITY }} />
            ))}
          </svg>
          <svg className="absolute inset-0 size-full" viewBox="0 0 260 260">
            <defs>
              <clipPath id="cup-clip">
                <path d="M50 70 H190 L178 214 Q176 232 158 232 H82 Q64 232 62 214Z" />
              </clipPath>
            </defs>
            <ellipse cx="120" cy="244" fill="rgb(59 36 23 / 0.15)" rx="92" ry="8" />
            <path d="M190 100 h18 a24 24 0 0 1 0 54 h-24" fill="none" stroke="#fff" strokeWidth="10" />
            <path d="M50 70 H190 L178 214 Q176 232 158 232 H82 Q64 232 62 214Z" fill="#fff" stroke="#e7ddd0" strokeWidth="2" />
            <g clipPath="url(#cup-clip)">
              <motion.rect animate={{ fill: MILKS[milk].color, y: top }} height="200" transition={{ damping: 16, stiffness: 90, type: "spring" }} width="200" x="30" />
              <motion.g animate={{ y: top - 190 }} transition={{ damping: 16, stiffness: 90, type: "spring" }}>
                <motion.path animate={reduceMotion ? undefined : { x: [0, -40, 0] }} d="M-20 190 q 15 -8 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 V 260 H -20Z" fill="rgb(255 255 255 / 0.22)" transition={{ duration: 3.2, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }} />
              </motion.g>
            </g>
            <path d="M50 70 H190 L178 214 Q176 232 158 232 H82 Q64 232 62 214Z" fill="none" stroke="#e7ddd0" strokeWidth="2" />
            <ellipse cx="120" cy="70" fill="none" rx="70" ry="9" stroke="#e7ddd0" strokeWidth="2" />
          </svg>
        </div>

        <div className="mt-4 space-y-4 rounded-3xl bg-white/80 p-5 shadow-[0_24px_40px_-24px_rgb(59_36_23/0.5)] ring-1 ring-[#3b2417]/10 backdrop-blur">
          <div className="grid grid-cols-3 gap-1 rounded-full bg-[#3b2417]/8 p-1">
            {SIZES.map((item, index) => (
              <button aria-pressed={size === index} className={`relative cursor-pointer rounded-full py-2 text-sm font-medium ${size === index ? "text-white" : "text-[#3b2417]/70"}`} key={item.id} onClick={() => setSize(index)} type="button">
                {size === index && <motion.span className="absolute inset-0 rounded-full bg-[#3b2417]" layoutId="cup-size" transition={{ damping: 28, stiffness: 400, type: "spring" }} />}
                <span className="relative">{item.label}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {MILKS.map((item, index) => (
              <motion.button aria-pressed={milk === index} className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border py-2 text-sm" key={item.id} onClick={() => setMilk(index)} style={{ borderColor: milk === index ? "#3b2417" : "#e7ddd0" }} type="button" whileTap={{ scale: 0.95 }}>
                <span className="size-3 rounded-full" style={{ background: item.color }} />
                {item.label}
              </motion.button>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm">
              <span>Shots</span>
              <div className="flex items-center gap-2 rounded-full border px-1">
                <button aria-label="Fewer shots" className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 grid size-7 cursor-pointer place-items-center text-lg disabled:opacity-30" disabled={shots === 1} onClick={() => setShots((value) => value - 1)} type="button">−</button>
                <motion.span animate={{ scale: [1.3, 1] }} className="w-3 text-center tabular-nums" key={shots}>{shots}</motion.span>
                <button aria-label="More shots" className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 grid size-7 cursor-pointer place-items-center text-lg disabled:opacity-30" disabled={shots === 4} onClick={() => setShots((value) => value + 1)} type="button">+</button>
              </div>
            </div>
            <motion.span className="font-serif text-3xl tabular-nums">{shown}</motion.span>
          </div>
          <motion.button animate={{ backgroundColor: added ? "#15803d" : "#3b2417" }} className="h-12 w-full cursor-pointer rounded-full text-sm font-semibold text-white" onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 1600); }} type="button" whileTap={{ scale: 0.97 }}>
            {added ? "Added to your order ✓" : "Add to order"}
          </motion.button>
        </div>
      </div>
    </section>
  );
}
