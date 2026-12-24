"use client";

import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
} from "motion/react";
import { useRef, useState } from "react";

import { cn } from "@/lib/utils";

export interface HourglassProps {
  className?: string;
  /** Seconds for the sand to run out. */
  duration?: number;
  onComplete?: () => void;
}

const NECK = 80;
const TOP = 16;
const BOTTOM = 144;
const CHAMBER = NECK - TOP;
const OUTLINE = "M24 16 H76 L54 80 L76 144 H24 L46 80 Z";

/** An hourglass. Click to flip it and the sand starts running. */
export const Hourglass = ({
  className,
  duration = 20,
  onComplete,
}: HourglassProps) => {
  const top = useMotionValue(1);
  const rotate = useMotionValue(0);
  const running = useRef(false);
  const [seconds, setSeconds] = useState(duration);
  const topY = useTransform(top, (p) => NECK - CHAMBER * p);
  const topHeight = useTransform(top, (p) => CHAMBER * p);
  const bottomHeight = useTransform(top, (p) => CHAMBER * (1 - p));
  const bottomY = useTransform(top, (p) => BOTTOM - CHAMBER * (1 - p));
  const stream = useTransform(top, (p) => (p > 0.01 && p < 0.99 ? 1 : 0));

  useMotionValueEvent(top, "change", (p) => setSeconds(Math.ceil(p * duration)));

  const flip = async () => {
    if (running.current) {
      return;
    }
    running.current = true;
    if (top.get() < 1) {
      await animate(rotate, 180, { damping: 18, stiffness: 120, type: "spring" });
      rotate.set(0);
      top.set(1);
    }
    await animate(top, 0, { duration, ease: "linear" });
    running.current = false;
    onComplete?.();
  };

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <button
        aria-label="Flip the hourglass"
        className="cursor-pointer rounded-xl p-2 outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        onClick={flip}
        type="button"
      >
        <motion.svg className="h-40 w-28 drop-shadow-[0_5px_4px_#0002]" style={{ rotate }} viewBox="0 0 100 160">
          <defs>
            <clipPath id="flick-hourglass-glass">
              <path d={OUTLINE} />
            </clipPath>
          </defs>
          <path className="fill-cyan-400/10" d={OUTLINE} />
          <g clipPath="url(#flick-hourglass-glass)">
            <motion.rect className="fill-amber-500" height={topHeight} width="100" x="0" y={topY} />
            <motion.rect className="fill-amber-500" height={bottomHeight} width="100" x="0" y={bottomY} />
          </g>
          <motion.line
            className="stroke-amber-500"
            strokeWidth="1.5"
            style={{ opacity: stream }}
            x1="50"
            x2="50"
            y1="78"
            y2="144"
          />
          <path
            className="stroke-foreground/70"
            d={OUTLINE}
            fill="none"
            strokeLinejoin="round"
            strokeWidth="2.5"
          />
          <rect className="fill-foreground" height="7" rx="3" width="64" x="18" y="8" />
          <rect className="fill-foreground" height="7" rx="3" width="64" x="18" y="145" />
        </motion.svg>
      </button>
      <p className="font-mono text-2xl font-medium tabular-nums">
        {String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}
      </p>
    </div>
  );
};
