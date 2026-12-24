"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const SCREENS = ["rings", "heart", "face"] as const;
type Screen = (typeof SCREENS)[number];

const RINGS = [
  { color: "#fb2d55", label: "Move", progress: 0.82, radius: 62, value: "492/600" },
  { color: "#9dff00", label: "Exercise", progress: 0.64, radius: 48, value: "19/30" },
  { color: "#00e0ff", label: "Stand", progress: 0.92, radius: 34, value: "11/12" },
];

const circumference = (radius: number) => 2 * Math.PI * radius;

/** A smartwatch you can use. Turn the crown or tap the screen to move between activity rings, a live heart rate and a photo face. */
export default function WatchMockup({ face }: { face?: string }) {
  const [index, setIndex] = useState(0);
  const screen: Screen = SCREENS[index];
  const step = (by: number) => setIndex((current) => (current + by + SCREENS.length) % SCREENS.length);

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#64748b40,transparent_70%)] bg-neutral-100 px-4 py-16 text-neutral-900 sm:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-rose-600 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Turn the crown</h2>
      </div>

      <div className="relative mx-auto w-fit">
        <div className="absolute top-1/2 -left-14 h-24 w-14 -translate-y-1/2 rounded-l-3xl bg-neutral-800" />
        <div className="absolute top-1/2 -right-14 h-24 w-14 -translate-y-1/2 rounded-r-3xl bg-neutral-800" />
        <div className="relative size-64 rounded-[56px] border-[6px] border-neutral-300 bg-neutral-900 p-2 shadow-[0_40px_70px_-30px_rgb(0_0_0/0.6)]">
          <button aria-label="Next screen" className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 relative block size-full cursor-pointer overflow-hidden rounded-[44px] bg-black text-white" onClick={() => step(1)} type="button">
            <AnimatePresence initial={false} mode="wait">
              {screen === "rings" && (
                <motion.div animate={{ opacity: 1, scale: 1 }} className="absolute inset-0 grid place-items-center" exit={{ opacity: 0, scale: 0.92 }} initial={{ opacity: 0, scale: 0.92 }} key="rings">
                  <svg className="size-48 -rotate-90" viewBox="0 0 160 160">
                    {RINGS.map((ring, ringIndex) => (
                      <g key={ring.label}>
                        <circle cx="80" cy="80" fill="none" r={ring.radius} stroke={ring.color} strokeOpacity="0.2" strokeWidth="11" />
                        <motion.circle
                          animate={{ strokeDashoffset: circumference(ring.radius) * (1 - ring.progress) }}
                          cx="80"
                          cy="80"
                          fill="none"
                          initial={{ strokeDashoffset: circumference(ring.radius) }}
                          r={ring.radius}
                          stroke={ring.color}
                          strokeDasharray={circumference(ring.radius)}
                          strokeLinecap="round"
                          strokeWidth="11"
                          transition={{ delay: 0.15 + ringIndex * 0.15, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </g>
                    ))}
                  </svg>
                </motion.div>
              )}
              {screen === "heart" && (
                <motion.div animate={{ opacity: 1 }} className="absolute inset-0 flex flex-col items-center justify-center gap-1" exit={{ opacity: 0 }} initial={{ opacity: 0 }} key="heart">
                  <motion.svg animate={{ scale: [1, 1.18, 1] }} className="size-8 text-rose-500" fill="currentColor" transition={{ duration: 0.85, repeat: Number.POSITIVE_INFINITY }} viewBox="0 0 24 24">
                    <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 5 6 5c2 0 3.2 1.1 4 2.4C10.8 6.1 12 5 14 5c3.3 0 5.1 3.4 3.6 6.8C19.5 16.4 12 21 12 21z" />
                  </motion.svg>
                  <p className="text-5xl font-semibold tabular-nums">72</p>
                  <p className="text-xs tracking-widest text-white/50 uppercase">BPM</p>
                  <svg className="mt-2 h-10 w-40" fill="none" viewBox="0 0 160 40">
                    <motion.path animate={{ pathLength: 1 }} d="M0 22 H40 L48 22 L54 6 L62 36 L69 14 L74 22 H100 L108 22 L114 8 L122 34 L128 16 L132 22 H160" initial={{ pathLength: 0 }} stroke="#fb2d55" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" transition={{ duration: 1.4, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY, repeatDelay: 0.4 }} />
                  </svg>
                </motion.div>
              )}
              {screen === "face" && (
                <motion.div animate={{ opacity: 1 }} className="absolute inset-0" exit={{ opacity: 0 }} initial={{ opacity: 0 }} key="face">
                  {face ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt="" className="size-full object-cover" draggable={false} src={face} />
                  ) : (
                    <div className="size-full bg-gradient-to-br from-sky-500 to-indigo-900" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
                  <p className="absolute top-5 right-6 text-xs font-medium tracking-wide">TUE 15</p>
                  <p className="absolute bottom-6 left-6 text-6xl font-light tracking-tight tabular-nums">10:09</p>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
          <button aria-label="Crown" className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 absolute top-12 -right-5 h-10 w-3.5 cursor-pointer rounded-r-md bg-neutral-400" onClick={() => step(-1)} type="button" />
        </div>
      </div>

      <div className="mt-10 flex justify-center gap-2">
        {SCREENS.map((item, position) => (
          <button aria-label={item} className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 size-2 cursor-pointer rounded-full transition-colors" key={item} onClick={() => setIndex(position)} style={{ background: position === index ? "#171717" : "#d4d4d4" }} type="button" />
        ))}
      </div>
      <div className="mx-auto mt-4 flex justify-center gap-6 text-sm text-neutral-500">
        {RINGS.map((ring) => (
          <span className="flex items-center gap-1.5" key={ring.label}>
            <span className="size-2 rounded-full" style={{ background: ring.color }} />
            {ring.label} {ring.value}
          </span>
        ))}
      </div>
    </section>
  );
}
