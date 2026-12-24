"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useCallback, useRef, useState } from "react";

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

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div
        aria-label={label}
        aria-valuemax={max}
        aria-valuemin={min}
        aria-valuenow={value}
        className="relative size-28 cursor-ns-resize touch-none rounded-full outline-none select-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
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
            commit(min);
          } else if (event.key === "End") {
            commit(max);
          } else if (event.key in moves) {
            event.preventDefault();
            commit(value + moves[event.key]);
          }
        }}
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
        onPointerUp={() => {
          drag.current = null;
        }}
        role="slider"
        tabIndex={0}
      >
        <svg className="absolute inset-0 size-full -rotate-[225deg]" viewBox="0 0 100 100">
          <circle
            className="stroke-border"
            cx="50"
            cy="50"
            fill="none"
            r={RADIUS}
            strokeDasharray={`${(SWEEP / 360) * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
            strokeLinecap="round"
            strokeWidth="5"
          />
          <motion.circle
            className={arcClassName}
            cx="50"
            cy="50"
            fill="none"
            r={RADIUS}
            strokeLinecap="round"
            strokeWidth="5"
            style={{ strokeDasharray: dash }}
          />
        </svg>
        <motion.div
          className="absolute inset-[18px] rounded-full bg-gradient-to-b from-zinc-100 to-zinc-300 shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_6px_14px_-4px_rgb(0_0_0/0.35)] dark:from-zinc-700 dark:to-zinc-900 dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_6px_14px_-4px_rgb(0_0_0/0.7)]"
          style={{ rotate }}
        >
          <span className={cn("absolute top-2 left-1/2 h-3 w-1 -translate-x-1/2 rounded-full", pipClassName)} />
        </motion.div>
      </div>
      <div className="text-center">
        <p className="font-mono text-lg font-medium tabular-nums">{value}</p>
        <p className="text-muted-foreground text-xs">{label}</p>
      </div>
    </div>
  );
};
