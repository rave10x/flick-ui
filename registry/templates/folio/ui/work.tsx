"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";
import type { MouseEvent } from "react";
import { Arrow, Reveal } from "./fx";
import { PROJECTS } from "./site";

export function Work() {
  const [hover, setHover] = useState<number | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 28, mass: 0.5 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 28, mass: 0.5 });
  const move = (e: MouseEvent) => { x.set(e.clientX + 24); y.set(e.clientY - 110); };

  return (
    <section id="work" className="mx-auto max-w-[1100px] px-5 py-24 md:px-8">
      <Reveal>
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="pf-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Selected work</p>
            <h2 className="pf-display mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.04]">Projects I&apos;m <span className="pf-mark">proud of</span></h2>
          </div>
          <p className="pf-mono hidden text-sm text-muted-foreground md:block">({PROJECTS.length.toString().padStart(2, "0")})</p>
        </div>
      </Reveal>

      <ul className="mt-14 border-t border-border" onMouseMove={move} onMouseLeave={() => setHover(null)}>
        {PROJECTS.map((p, i) => (
          <li key={p.title}>
            <a href="#contact" onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-border py-7 transition-colors md:grid-cols-[60px_1.3fr_1fr_90px_auto]">
              <span className="pf-mono text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <span className="pf-display text-3xl transition-transform duration-300 group-hover:translate-x-3 md:text-5xl">{p.title}</span>
              <span className="hidden flex-wrap gap-2 md:flex">
                {p.tags.map((t) => <span key={t} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{t}</span>)}
              </span>
              <span className="pf-mono hidden text-sm text-muted-foreground md:block">{p.year}</span>
              <span className="grid size-11 place-items-center rounded-full border border-border transition-all duration-300 group-hover:rotate-12 group-hover:border-pulse group-hover:bg-pulse group-hover:text-pulse-ink">
                <Arrow />
              </span>
            </a>
          </li>
        ))}
      </ul>

      {/* cursor-following preview (hidden on touch) */}
      <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[220px] w-[320px] overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-soft)] lg:block"
        animate={{ opacity: hover === null ? 0 : 1, scale: hover === null ? 0.9 : 1 }} transition={{ duration: 0.25 }}>
        <AnimatePresence mode="popLayout" initial={false}>
          {hover !== null && (
            <motion.div key={hover} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={PROJECTS[hover].img} alt="" className="size-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
                <p className="text-sm font-medium">{PROJECTS[hover].kind}</p>
                <p className="line-clamp-2 text-xs text-white/75">{PROJECTS[hover].blurb}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
