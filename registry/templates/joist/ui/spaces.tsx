"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Reveal, SectionHead } from "./fx";
import { ZONES } from "./site";

export function Spaces() {
  const [active, setActive] = useState<string>("open");
  const zone = ZONES.find((z) => z.id === active) ?? ZONES[0];

  return (
    <section id="spaces" className="mx-auto max-w-[1240px] px-5 py-24 md:px-8">
      <SectionHead title={<>Find <span className="cw-mark">your spot</span></>} text="Seven zones across three floors. Hover or tap a zone on the plan to see what it is like to work there." />

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <Reveal>
          <div className="rounded-3xl border border-border bg-card p-4 shadow-[var(--shadow-soft)] sm:p-6">
            <svg viewBox="0 0 800 520" role="group" aria-label="Floor plan" className="w-full">
              <rect x="10" y="10" width="780" height="500" rx="26" className="fill-none stroke-border" strokeWidth="2" strokeDasharray="6 8" />
              {ZONES.map((z) => {
                const on = z.id === active;
                return (
                  <g
                    key={z.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${z.name}, ${z.seats}`}
                    aria-pressed={on}
                    onMouseEnter={() => setActive(z.id)}
                    onFocus={() => setActive(z.id)}
                    onClick={() => setActive(z.id)}
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActive(z.id)}
                    className="cursor-pointer outline-none"
                  >
                    <rect x={z.x} y={z.y} width={z.w} height={z.h} rx="18" className={`transition-[fill,stroke] duration-300 ${on ? "fill-pop stroke-foreground" : "fill-surface stroke-border"}`} strokeWidth={on ? 2.5 : 1.5} />
                    <text x={z.x + 18} y={z.y + 34} className={`pointer-events-none text-[19px] font-semibold ${on ? "fill-pop-ink" : "fill-foreground"}`}>{z.name}</text>
                    <text x={z.x + 18} y={z.y + 58} className={`pointer-events-none text-[14px] ${on ? "fill-pop-ink" : "fill-muted-foreground"}`}>{z.seats}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-soft)]">
            <div className="relative aspect-[16/10] overflow-hidden bg-surface">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={zone.id}
                  src={zone.img}
                  alt={`${zone.name} at Joist`}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 size-full object-cover"
                />
              </AnimatePresence>
            </div>
            <div className="p-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={zone.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="cw-display text-2xl">{zone.name}</h3>
                    <span className="rounded-full bg-surface px-3 py-1 text-sm font-medium">{zone.seats}</span>
                  </div>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{zone.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
