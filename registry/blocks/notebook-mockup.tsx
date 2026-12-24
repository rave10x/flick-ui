"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";

const W = 320;
const H = 420;

const Lines = ({ children }: { children?: ReactNode }) => (
  <div className="relative size-full overflow-hidden rounded-b-md bg-[#fffdf5] pt-10" style={{ backgroundImage: "repeating-linear-gradient(to bottom, transparent 0 27px, rgb(96 165 250 / 0.35) 27px 28px)", backgroundPosition: "0 40px" }}>
    <span aria-hidden className="absolute inset-y-0 left-10 w-px bg-rose-300/70" />
    <div className="relative px-14">{children}</div>
  </div>
);

/** Handwriting drawn stroke by stroke. Each path is revealed with its own delay. */
const Ink = ({ d, delay = 0, width = 2.2 }: { d: string; delay?: number; width?: number }) => (
  <motion.path animate={{ pathLength: 1 }} d={d} fill="none" initial={{ pathLength: 0 }} stroke="#1e3a8a" strokeLinecap="round" strokeLinejoin="round" strokeWidth={width} transition={{ delay, duration: 0.9, ease: "easeOut" }} />
);

const Page = ({ index, visible }: { index: number; visible: boolean }) => {
  const pages = [
    <svg className="w-full" fill="none" key="a" viewBox="0 0 220 240">
      {visible && <>
        <Ink d="M4 30 C 20 6, 36 50, 50 24 S 74 40, 84 22 C 94 8, 100 40, 112 24 S 140 10, 160 28" delay={0.2} />
        <Ink d="M4 76 C 30 60, 50 92, 74 70 S 112 84, 130 66 C 150 54, 170 84, 200 68" delay={0.5} />
        <Ink d="M4 120 C 24 104, 46 136, 70 114 S 104 128, 120 112" delay={0.8} />
        <Ink d="M170 170 l8 -22 l8 22 l-21 -14 h26 z" delay={1.1} width={2.4} />
      </>}
    </svg>,
    <svg className="w-full" fill="none" key="b" viewBox="0 0 220 240">
      {visible && <>
        <Ink d="M6 24 H150" delay={0.2} />
        <Ink d="M6 52 C 30 40, 52 66, 80 50 S 128 60, 160 48" delay={0.5} />
        <Ink d="M10 100 h12 M10 128 h12 M10 156 h12" delay={0.9} width={3} />
        <Ink d="M34 100 H150 M34 128 H130 M34 156 H160" delay={1.1} />
        <Ink d="M156 196 c-14 -16 -34 -2 -22 16 c8 12 22 18 22 18 s14 -6 22 -18 c12 -18 -8 -32 -22 -16z" delay={1.5} width={2.4} />
      </>}
    </svg>,
    <svg className="w-full" fill="none" key="c" viewBox="0 0 220 240">
      {visible && <>
        <Ink d="M6 26 C 36 8, 60 44, 92 22 S 150 30, 174 20" delay={0.2} />
        <Ink d="M10 90 C 50 70, 70 130, 110 100 S 160 90, 200 120" delay={0.6} width={2.6} />
        <Ink d="M30 170 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0 M52 140 v-12 M52 212 v12 M22 170 h-12 M82 170 h12" delay={1} />
      </>}
    </svg>,
  ];
  return pages[index % pages.length];
};

const LEAVES = 3;

/** A spiral notebook. Click to flip each sheet up and over the rings, and the next page is written out in ink as it appears. */
export default function NotebookMockup() {
  const reduceMotion = useReducedMotion();
  const [page, setPage] = useState(0);
  const go = (by: number) => setPage((current) => Math.min(LEAVES, Math.max(0, current + by)));

  return (
    <section className="[background-image:linear-gradient(#34312b17_1px,transparent_1px),linear-gradient(90deg,#34312b17_1px,transparent_1px)] [background-size:22px_22px] overflow-hidden bg-[#dfe8e3] px-4 py-16 text-slate-800 sm:py-24">
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-emerald-800 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Flip the page</h2>
        <p className="mt-2 text-sm text-slate-600">Click the notebook to turn the next sheet.</p>
      </div>

      <div className="mx-auto" style={{ maxWidth: W, perspective: 2000 }}>
        <div className="relative cursor-pointer" onClick={() => go(page === LEAVES ? -LEAVES : 1)} style={{ height: H + 50, width: "100%" }}>
          <div className="absolute inset-x-0 bottom-0 rounded-md bg-slate-700 shadow-[0_40px_60px_-30px_rgb(15_23_42/0.7)]" style={{ height: H + 10 }} />
          {Array.from({ length: LEAVES + 1 }, (_, index) => {
            const flipped = index < page;
            return (
              <motion.div
                animate={{ opacity: flipped ? 0 : 1, rotateX: flipped ? 180 : 0, zIndex: flipped ? index : LEAVES + 1 - index }}
                className="absolute inset-x-0 bottom-0"
                key={index}
                style={{ height: H, transformOrigin: "top center", transformStyle: "preserve-3d" }}
                transition={{ opacity: flipped ? { delay: 0.7, duration: 0.2 } : { duration: 0 }, rotateX: { duration: reduceMotion ? 0 : 0.85, ease: [0.645, 0.045, 0.355, 1] }, zIndex: { delay: 0.42, duration: 0 } }}
              >
                <div className="absolute inset-0 [backface-visibility:hidden]">
                  <Lines>{index === 0 ? <div className="pt-24 text-center"><p className="font-serif text-3xl italic text-blue-900">Field notes</p><p className="mt-2 font-serif text-sm text-blue-900/70">Spring, vol. 2</p></div> : <Page index={index - 1} visible={page === index} />}</Lines>
                </div>
                <div className="absolute inset-0 [backface-visibility:hidden]" style={{ transform: "rotateX(180deg)" }}>
                  <Lines><Page index={index} visible={page === index + 1} /></Lines>
                </div>
              </motion.div>
            );
          })}
          <div aria-hidden className="absolute inset-x-0 top-6 z-[50] flex justify-around px-4">
            {Array.from({ length: 11 }, (_, ring) => (
              <svg className="h-9 w-4" fill="none" key={ring} viewBox="0 0 16 36"><rect fill="#0f172a" height="8" opacity="0.5" rx="4" width="8" x="4" y="14" /><path d="M8 2 C 1 2, 1 22, 8 22 C 15 22, 15 2, 8 2z" stroke="#cbd5e1" strokeWidth="2.6" /></svg>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
