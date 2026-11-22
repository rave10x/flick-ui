"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Reveal } from "./fx";
import { PEOPLE } from "./photos";

const QUOTES = [
  { q: "Within a quarter our cost per acquisition fell by almost half, and for the first time I understood exactly where every dollar went.", name: "Maya Okafor", role: "Head of Growth, Kiln Coffee", img: PEOPLE.maya },
  { q: "They behave like an in-house team that happens to be faster. Weekly reports I actually read, and creative that keeps beating its own control.", name: "Jon Reyes", role: "CMO, Marlow Resorts", img: PEOPLE.jon },
  { q: "Tidemark rebuilt our funnel end to end. Conversion doubled and our repeat rate finally followed. Easiest agency decision we have made.", name: "Priya Nair", role: "Founder, Hearth & Form", img: PEOPLE.priya },
];

export function Proof() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (n: number) => { setDir(n > i ? 1 : -1); setI(n); };
  const next = () => go((i + 1) % QUOTES.length);
  const prev = () => go((i - 1 + QUOTES.length) % QUOTES.length);
  const q = QUOTES[i];
  return (
    <section className="bg-signal text-signal-ink">
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[0.35fr_1fr]">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.18em] opacity-70">Client reviews</p>
              <div className="mt-6 flex gap-2">
                <button type="button" onClick={prev} aria-label="Previous" className="grid size-12 place-items-center rounded-full border border-signal-ink/30 transition-all hover:bg-signal-ink hover:text-signal active:scale-90">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
                </button>
                <button type="button" onClick={next} aria-label="Next" className="grid size-12 place-items-center rounded-full border border-signal-ink/30 transition-all hover:bg-signal-ink hover:text-signal active:scale-90">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
              </div>
              <div className="mt-6 flex gap-1.5" aria-hidden>
                {QUOTES.map((_, n) => (
                  <span key={n} className={`h-1.5 rounded-full bg-signal-ink transition-all duration-300 ${n === i ? "w-8" : "w-1.5 opacity-30"}`} />
                ))}
              </div>
            </div>
            <div className="relative min-h-[300px] overflow-hidden">
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.figure
                  key={i}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -60 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={(_, info) => (info.offset.x < -80 ? next() : info.offset.x > 80 ? prev() : null)}
                  className="cursor-grab active:cursor-grabbing"
                >
                  <blockquote className="tm-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.12] tracking-tight">“{q.q}”</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={q.img} alt="" className="size-14 rounded-full object-cover ring-2 ring-signal-ink/20" />
                    <span>
                      <b className="block text-lg">{q.name}</b>
                      <span className="opacity-70">{q.role}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
