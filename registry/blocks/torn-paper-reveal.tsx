"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface Props {
  image?: string;
}

/** A fixed, uneven edge. The same numbers every render, so server and client agree. */
const JAG = Array.from({ length: 36 }, (_, index) => Math.sin(index * 2.7) * 1.1 + Math.cos(index * 1.3) * 0.8);

const polygon = (percent: number, inset = 0) => {
  const points = JAG.map((offset, index) => `${(percent + offset + inset).toFixed(2)}% ${((index / (JAG.length - 1)) * 100).toFixed(2)}%`);
  return `polygon(0% 0%, ${points.join(", ")}, 0% 100%)`;
};

/** A sheet of paper over a photograph. Drag the torn edge (or use the arrow keys) and the paper tears away, leaving a ragged border and a shadow along it. */
export default function TornPaperReveal({ image }: Props) {
  const reduceMotion = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(900);
  const x = useMotionValue(94);
  const clip = useTransform(x, (value) => polygon(value));
  const fibre = useTransform(x, (value) => polygon(value, 0.9));
  const handle = useTransform(x, (value) => `${value}%`);

  useEffect(() => {
    const node = stage.current;
    if (!node) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // A first pull on its own, to show what the edge does.
  useEffect(() => {
    if (reduceMotion) {
      return;
    }
    const controls = animate(x, [94, 58, 62], { delay: 0.8, duration: 2.4, ease: "easeInOut" });
    return () => controls.stop();
  }, [reduceMotion, x]);

  const drag = (clientX: number) => {
    const rect = stage.current?.getBoundingClientRect();
    if (rect) {
      x.set(Math.min(98, Math.max(2, ((clientX - rect.left) / rect.width) * 100)));
    }
  };

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:24px_24px] bg-[#d9d2c3] px-4 py-14 sm:px-6 sm:py-20">
      <div
        className="relative mx-auto h-[28rem] max-w-[1100px] touch-none overflow-hidden rounded-[20px] select-none sm:h-[32rem]"
        ref={stage}
      >
        {/* what is underneath */}
        <div className="absolute inset-0">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img alt="" className="size-full object-cover" draggable={false} src={image} />
          ) : (
            <div className="size-full bg-gradient-to-br from-amber-400 via-rose-500 to-indigo-700" />
          )}
          <div className="absolute inset-0 bg-gradient-to-l from-black/55 via-transparent to-transparent" />
          <div className="absolute right-6 bottom-6 max-w-[16rem] text-right text-white sm:right-10 sm:bottom-10">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase opacity-80">Underneath</p>
            <p className="mt-1 font-serif text-3xl leading-none italic sm:text-5xl">The good part.</p>
          </div>
        </div>

        {/* paper edge and shadow */}
        <div className="pointer-events-none absolute inset-0 [filter:drop-shadow(6px_0_10px_rgb(0_0_0/0.45))]">
          <motion.div className="absolute inset-0 bg-white" style={{ clipPath: fibre }} />
          <motion.div className="absolute inset-0 bg-[#f4efe4]" style={{ clipPath: clip }}>
            <div className="p-6 sm:p-10" style={{ width }}>
              <p className="font-mono text-[11px] tracking-[0.2em] text-stone-600 uppercase">Chapter one — the cover</p>
              <h2 className="mt-4 font-serif text-[clamp(3.25rem,11vw,9rem)] leading-[0.88] tracking-[-0.052em] text-stone-900">Tear<br />here<span className="italic text-red-600">.</span></h2>
              <p className="mt-6 max-w-[17rem] font-serif text-lg text-stone-700 italic">Some things are only worth finding if you pull.</p>
            </div>
          </motion.div>
        </div>

        {/* the handle */}
        <motion.div className="absolute inset-y-0 z-10 w-12 -translate-x-1/2" style={{ left: handle }}>
          <button
            aria-label="Tear the paper"
            aria-valuemax={98}
            aria-valuemin={2}
            aria-valuenow={Math.round(x.get())}
            className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-red-600 text-white shadow-[0_10px_24px_-8px_rgb(127_29_29/0.8)] outline-none focus-visible:ring-4 focus-visible:ring-red-300"
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") {
                x.set(Math.max(2, x.get() - 5));
              } else if (event.key === "ArrowRight") {
                x.set(Math.min(98, x.get() + 5));
              }
            }}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              drag(event.clientX);
            }}
            onPointerMove={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                drag(event.clientX);
              }
            }}
            role="slider"
            type="button"
          >
            <svg className="size-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
              <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
