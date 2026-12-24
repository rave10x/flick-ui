"use client";

import { motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useTransform } from "motion/react";
import { useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react";

export interface CompareSliderProps {
  after?: string;
  alt?: string;
  /** CSS filter applied to the "before" side, e.g. "grayscale(1) contrast(0.85)". */
  beforeFilter?: string;
  before?: string;
}

/** Drag the divider to compare two versions of a photo. With one image, the "before" side is filtered. */
export default function CompareSlider({
  after,
  alt = "Comparison",
  before,
  beforeFilter = "grayscale(1) contrast(0.8) brightness(0.9)",
}: CompareSliderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const position = useMotionValue(50);
  const clip = useMotionTemplate`inset(0 ${useTransform(position, (value) => `${100 - value}%`)} 0 0)`;
  const left = useMotionTemplate`${position}%`;
  const first = before ?? after;
  const [value, setValue] = useState(50);

  useMotionValueEvent(position, "change", (latest) => setValue(Math.round(latest)));

  const move = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    position.set(Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100)));
  };

  const nudge = (event: ReactKeyboardEvent) => {
    const step = event.shiftKey ? 10 : 2;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      position.set(Math.max(0, position.get() - step));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      position.set(Math.min(100, position.get() + step));
    }
  };

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-20">
      <h2 className="mb-8 text-[clamp(2.25rem,1.2rem+4vw,4.5rem)] leading-none font-bold tracking-[-0.05em]">
        See the edit
      </h2>
      <div
        aria-label="Before and after. Use the left and right arrow keys."
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={value}
        className="bg-muted relative aspect-[16/9] cursor-ew-resize touch-none overflow-hidden rounded-[1.75rem] border outline-none select-none focus-visible:ring-2 focus-visible:ring-blue-500"
        onKeyDown={nudge}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          const rect = event.currentTarget.getBoundingClientRect();
          position.set(Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100)));
        }}
        onPointerMove={move}
        ref={ref}
        role="slider"
        tabIndex={0}
      >
        {after ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt={alt} className="absolute inset-0 size-full object-cover" draggable={false} src={after} />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-sky-800" />
        )}
        <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
          {first ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              alt=""
              className="size-full object-cover"
              draggable={false}
              src={first}
              style={{ filter: before ? undefined : beforeFilter }}
            />
          ) : (
            <div className="size-full bg-gradient-to-br from-slate-500 to-slate-800" />
          )}
        </motion.div>
        <span className="pointer-events-none absolute top-4 left-4 rounded-md font-mono bg-black/65 ring-1 ring-white/25 px-3 py-1 text-xs font-medium text-white backdrop-blur">Before</span>
        <span className="pointer-events-none absolute top-4 right-4 rounded-md font-mono bg-black/65 ring-1 ring-white/25 px-3 py-1 text-xs font-medium text-white backdrop-blur">After</span>
        <motion.div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgb(0_0_0/0.4)]" style={{ left }}>
          <span className="absolute top-1/2 left-1/2 flex size-12 ring-4 ring-black/15 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-900 shadow-lg">
            ⇆
          </span>
        </motion.div>
      </div>
    </section>
  );
}
