"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";

import { cn } from "@/lib/utils";

export interface PullCordProps {
  className?: string;
  /** Resting length of the cord in pixels. */
  length?: number;
  onPull?: () => void;
}

const MAX_PULL = 48;
const PULL_THRESHOLD = 28;
const BOUNCE = { damping: 7, stiffness: 460, type: "spring" } as const;

/** A hanging cord with a bead. Yank it down and it snaps back with a wobble. */
export const PullCord = ({ className, length = 64, onPull }: PullCordProps) => {
  const y = useMotionValue(0);
  const cordHeight = useTransform(y, (value) => length + value);

  const release = () => {
    if (y.get() > PULL_THRESHOLD) {
      onPull?.();
    }
    animate(y, 0, BOUNCE);
  };

  return (
    <div
      className={cn("relative w-10", className)}
      style={{ height: length + MAX_PULL + 28 }}
    >
      <span className="absolute top-0 left-1/2 h-2 w-7 -translate-x-1/2 rounded-full bg-zinc-500" />
      <motion.span
        aria-hidden="true"
        className="absolute top-1 left-1/2 w-[3px] -translate-x-1/2 bg-[repeating-linear-gradient(45deg,#787d88_0_2px,#bcc1ca_2px_4px)]"
        style={{ height: cordHeight }}
      />
      <motion.button
        aria-label="Pull cord"
        className="absolute left-1/2 size-7 -translate-x-1/2 cursor-grab touch-none rounded-full bg-gradient-to-b from-amber-200 via-orange-400 to-orange-600 shadow-[0_3px_6px_rgb(0_0_0/0.3)] outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:cursor-grabbing dark:from-zinc-300 dark:to-zinc-500"
        drag="y"
        dragConstraints={{ bottom: MAX_PULL, top: 0 }}
        dragElastic={0.12}
        dragMomentum={false}
        onDragEnd={release}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onPull?.();
            animate(y, [0, 34, 0], { duration: 0.5 });
          }
        }}
        style={{ top: length, y }}
        type="button"
      />
    </div>
  );
};
