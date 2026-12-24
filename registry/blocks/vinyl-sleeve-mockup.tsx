"use client";

import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import { useRef, useState } from "react";

/** A record sleeve. Click it and the record slides out and starts spinning, and the label shows what is playing. */
export default function VinylSleeveMockup({ cover, label }: { cover?: string; label?: string }) {
  const [out, setOut] = useState(false);
  const spin = useMotionValue(0);
  const speed = useRef(0);

  useAnimationFrame((_, delta) => {
    speed.current += ((out ? 1 : 0) - speed.current) * 0.03;
    spin.set(spin.get() + speed.current * 0.22 * delta);
  });

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#ef5f2440,transparent_70%)] overflow-hidden bg-[#1c1917] px-4 py-16 text-stone-100 sm:py-24">
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-orange-300 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Slide it out</h2>
        <p className="mt-2 text-sm text-stone-400">Click the sleeve to take the record out.</p>
      </div>

      <div className="mx-auto flex justify-center">
        <button aria-label={out ? "Put the record back" : "Take the record out"} className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 relative block h-[280px] w-[min(440px,100%)] cursor-pointer outline-none sm:h-[300px]" onClick={() => setOut((value) => !value)} type="button">
          <motion.div animate={{ x: out ? "58%" : "6%" }} className="absolute top-1.5 left-0 size-[270px] sm:size-[290px]" transition={{ damping: 20, stiffness: 70, type: "spring" }}>
            <motion.div className="relative size-full rounded-full bg-neutral-950 shadow-[0_20px_40px_-10px_rgb(0_0_0/0.8)]" style={{ rotate: spin }}>
              <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 100 100">
                {[46, 42, 38, 34, 30, 26, 22].map((radius) => (
                  <circle cx="50" cy="50" fill="none" key={radius} r={radius} stroke="rgb(255 255 255 / 0.07)" strokeWidth="1" />
                ))}
                <path d="M50 4 A46 46 0 0 1 92 36" fill="none" stroke="rgb(255 255 255 / 0.16)" strokeLinecap="round" strokeWidth="4" />
              </svg>
              <div className="absolute inset-[32%] overflow-hidden rounded-full bg-orange-500">
                {label ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt="" className="size-full object-cover" draggable={false} src={label} />
                ) : (
                  <div className="grid size-full place-items-center bg-gradient-to-br from-orange-400 to-rose-600" />
                )}
                <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-950" />
              </div>
            </motion.div>
          </motion.div>

          <motion.div animate={{ rotate: out ? -3 : 0, x: out ? -10 : 0 }} className="absolute top-0 left-0 z-10 size-[270px] overflow-hidden rounded-sm bg-stone-800 shadow-[0_24px_40px_-14px_rgb(0_0_0/0.85)] sm:size-[290px]" transition={{ damping: 18, stiffness: 120, type: "spring" }}>
            {cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" className="size-full object-cover" draggable={false} src={cover} />
            ) : (
              <div className="size-full bg-gradient-to-br from-amber-500 via-orange-600 to-rose-800" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
            <div className="absolute right-4 bottom-4 left-4">
              <p className="font-serif text-3xl leading-none tracking-tight">Low Tide</p>
              <p className="mt-1 text-xs tracking-[0.25em] uppercase text-white/70">Marlow · 2026</p>
            </div>
            <span className="absolute top-3 right-3 rounded-full border border-white/50 px-2 py-0.5 font-mono text-[10px] text-white/80">33 ⅓</span>
          </motion.div>
        </button>
      </div>
    </section>
  );
}
