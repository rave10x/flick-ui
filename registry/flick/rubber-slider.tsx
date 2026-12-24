"use client";

import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from "motion/react";
import { useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react";

import { cn } from "@/lib/utils";

export interface RubberSliderProps {
  className?: string;
  defaultValue?: number;
  label?: string;
  max?: number;
  min?: number;
  onValueChange?: (value: number) => void;
}

const W = 300;
const MID = 34;
const PAD = 18;
const MAX_BEND = 26;
const WOBBLE = { damping: 6, stiffness: 420, type: "spring" } as const;

const rubber = (distance: number) =>
  Math.sign(distance) * MAX_BEND * (1 - Math.exp(-Math.abs(distance) / MAX_BEND));

/** A slider whose track stretches like a rubber band while you drag, then wobbles back. */
export const RubberSlider = ({
  className,
  defaultValue = 40,
  label = "Value",
  max = 100,
  min = 0,
  onValueChange,
}: RubberSliderProps) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const span = W - PAD * 2;
  const [value, setValue] = useState(defaultValue);
  const x = useMotionValue(PAD + ((defaultValue - min) / (max - min)) * span);
  const bend = useMotionValue(0);
  const handleY = useTransform(bend, (b) => MID + b);
  const mid1 = useTransform(x, (v) => (PAD + v) / 2);
  const mid2 = useTransform(x, (v) => (v + W - PAD) / 2);
  const full = useMotionTemplate`M ${PAD} ${MID} Q ${mid1} ${MID} ${x} ${handleY} Q ${mid2} ${MID} ${W - PAD} ${MID}`;
  const filled = useMotionTemplate`M ${PAD} ${MID} Q ${mid1} ${MID} ${x} ${handleY}`;

  const commit = (position: number) => {
    const clamped = Math.min(W - PAD, Math.max(PAD, position));
    x.set(clamped);
    const next = Math.round(min + ((clamped - PAD) / span) * (max - min));
    setValue(next);
    onValueChange?.(next);
  };

  const move = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const scale = W / rect.width;
    commit((event.clientX - rect.left) * scale);
    bend.set(rubber((event.clientY - rect.top) * scale - MID));
  };

  const step = (event: ReactKeyboardEvent) => {
    const unit = (event.shiftKey ? 10 : 1) * (span / (max - min));
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      commit(x.get() + unit);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      commit(x.get() - unit);
    }
  };

  return (
    <div className={cn("w-full max-w-sm rounded-2xl border bg-card px-5 pt-4 shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]", className)}>
      <div className="mb-1 flex items-baseline justify-between px-1">
        <span className="text-muted-foreground text-sm">{label}</span>
        <span className="font-mono text-lg font-medium tabular-nums">{value}</span>
      </div>
      <svg
        aria-label={label}
        aria-valuemax={max}
        aria-valuemin={min}
        aria-valuenow={value}
        className="w-full cursor-grab touch-none overflow-visible rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:cursor-grabbing"
        onKeyDown={step}
        onPointerCancel={() => animate(bend, 0, WOBBLE)}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          move(event);
        }}
        onPointerMove={move}
        onPointerUp={() => animate(bend, 0, WOBBLE)}
        ref={svgRef}
        role="slider"
        tabIndex={0}
        viewBox={`0 0 ${W} ${MID * 2}`}
      >
        <motion.path
          className="stroke-border"
          d={full}
          fill="none"
          strokeLinecap="round"
          strokeWidth="8"
        />
        <motion.path
          className="stroke-blue-500"
          d={filled}
          fill="none"
          strokeLinecap="round"
          strokeWidth="8"
        />
        <motion.circle className="fill-white stroke-blue-600 drop-shadow-md" cx={x} cy={handleY} r="13" strokeWidth="2" />
        <motion.circle className="fill-blue-600" cx={x} cy={handleY} r="4" />
      </svg>
    </div>
  );
};
