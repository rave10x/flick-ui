"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export interface KnobProps {
  arcClassName?: string;
  className?: string;
  defaultValue?: number;
  label?: string;
  max?: number;
  min?: number;
  onValueChange?: (value: number) => void;
  pipClassName?: string;
  step?: number;
}

const SWEEP = 270;
const START = -135;
const PIXELS_PER_RANGE = 180;
const RADIUS = 44;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** A rotary control. Drag up or down, scroll, or use the arrow keys. */
export const Knob = ({
  arcClassName = "stroke-blue-500",
  className,
  defaultValue = 40,
  label = "Volume",
  max = 100,
  min = 0,
  onValueChange,
  pipClassName = "bg-blue-500",
  step = 1,
}: KnobProps) => {
  const [value, setValue] = useState(defaultValue);
  const ratio = useMotionValue((defaultValue - min) / (max - min));
  const smooth = useSpring(ratio, { damping: 24, stiffness: 300 });
  const rotate = useTransform(smooth, (r) => START + r * SWEEP);
  const dash = useTransform(
    smooth,
    (r) => `${(SWEEP / 360) * r * CIRCUMFERENCE} ${CIRCUMFERENCE}`
  );
  const drag = useRef<{ startRatio: number; startY: number } | null>(null);

  const commit = useCallback(
    (next: number) => {
      const clamped = Math.min(max, Math.max(min, Math.round(next / step) * step));
      setValue(clamped);
      ratio.set((clamped - min) / (max - min));
      onValueChange?.(clamped);
    },
    [max, min, onValueChange, ratio, step]
  );

  const dial = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = dial.current;
    if (!node) return;
    const adjust = (event: WheelEvent) => {
      if (document.activeElement !== node || event.ctrlKey || !event.deltaY) return;
      event.preventDefault();
      commit(min + ratio.get() * (max - min) - Math.sign(event.deltaY) * step);
    };
    node.addEventListener("wheel", adjust, { passive: false });
    return () => node.removeEventListener("wheel", adjust);
  }, [commit, max, min, ratio, step]);

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div
        aria-label={label}
        aria-valuemax={max}
        aria-valuemin={min}
        aria-valuenow={value}
        className="relative size-32 cursor-ns-resize touch-none rounded-full outline-none select-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        onKeyDown={(event) => {
          const big = (max - min) / 10;
          const moves: Record<string, number> = {
            ArrowDown: -step,
            ArrowLeft: -step,
            ArrowRight: step,
            ArrowUp: step,
            PageDown: -big,
            PageUp: big,
          };
          if (event.key === "Home") {
            event.preventDefault();
            commit(min);
          } else if (event.key === "End") {
            event.preventDefault();
            commit(max);
          } else if (event.key in moves) {
            event.preventDefault();
            commit(value + moves[event.key]);
          }
        }}
        ref={dial}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { startRatio: ratio.get(), startY: event.clientY };
        }}
        onPointerMove={(event) => {
          if (!drag.current) {
            return;
          }
          const delta = (drag.current.startY - event.clientY) / PIXELS_PER_RANGE;
          const next = Math.min(1, Math.max(0, drag.current.startRatio + delta));
          commit(min + next * (max - min));
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
        role="slider"
        tabIndex={0}
      >
        <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 100 100">
          {Array.from({ length: 41 }, (_, i) => (
            <path
              key={i}
              d={i % 5 ? "M50 0v2" : "M50 0v4"}
              transform={`rotate(${i * SWEEP / 40 + START} 50 50)`}
              stroke="currentColor"
              opacity={i % 5 ? 0.25 : 0.7}
            />
          ))}
        </svg>
        <svg className="absolute inset-0 size-full -rotate-[225deg]" viewBox="0 0 100 100">
          <circle
            className="stroke-border"
            cx="50"
            cy="50"
            fill="none"
            r={RADIUS}
            strokeDasharray={`${(SWEEP / 360) * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
            strokeLinecap="round"
            strokeWidth="2.5"
          />
          <motion.circle
            className={arcClassName}
            cx="50"
            cy="50"
            fill="none"
            r={RADIUS}
            strokeLinecap="round"
            strokeWidth="2.5"
            style={{ strokeDasharray: dash }}
          />
        </svg>
        <motion.div
          className="absolute inset-[17px] rounded-full bg-[repeating-conic-gradient(#d4d7dc_0deg_1deg,#858995_1deg_2deg,#e3e5e9_2deg_3deg)] shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_6px_14px_-4px_rgb(0_0_0/0.35)] dark:brightness-75 dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_6px_14px_-4px_rgb(0_0_0/0.7)]"
          style={{ rotate }}
        >
          <span aria-hidden className="absolute inset-1 rounded-full border border-white/70 bg-[conic-gradient(from_25deg,#aaaeb7,#f9fafb,#b7bbc3,#fcfcfe,#9da1aa,#ebedf1,#aaaeb7)] shadow-inner dark:invert" />
          <span className={cn("absolute top-1.5 left-1/2 h-4 w-1.5 -translate-x-1/2 rounded-full ring-1 ring-black/20", pipClassName)} />
        </motion.div>
      </div>
      <div className="text-center">
        <p className="mb-1 rounded-md bg-zinc-950 px-3 py-0.5 font-mono text-sm font-semibold tabular-nums text-sky-300 shadow-inner">{value}</p>
        <p className="text-muted-foreground text-xs">{label}</p>
      </div>
    </div>
  );
};
