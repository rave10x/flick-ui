"use client";

import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

export interface PeelCardProps {
  children: React.ReactNode;
  className?: string;
  /** Shown underneath when the corner peels back. */
  reveal: React.ReactNode;
  /** How far the corner peels, in pixels. */
  size?: number;
}

const SPRING = { damping: 18, mass: 0.7, stiffness: 260, type: "spring" } as const;

/** A card with a page-curl corner that peels back on hover or focus. */
export const PeelCard = ({
  children,
  className,
  reveal,
  size = 84,
}: PeelCardProps) => {
  const peel = useMotionValue(0);
  const clip = useMotionTemplate`polygon(0 0, 100% 0, 100% calc(100% - ${peel}px), calc(100% - ${peel}px) 100%, 0 100%)`;

  const open = () => animate(peel, size, SPRING);
  const close = () => animate(peel, 0, SPRING);

  return (
    <div
      className={cn(
        "relative h-52 w-full max-w-sm rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
        className
      )}
      onBlur={close}
      onFocus={open}
      onPointerEnter={open}
      onPointerLeave={close}
      tabIndex={0}
    >
      <div className="absolute inset-0 flex items-end justify-end overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-sky-700 p-5 text-white">
        {reveal}
      </div>
      <motion.div
        className="bg-card text-card-foreground absolute inset-0 overflow-hidden rounded-2xl border p-5 shadow-sm"
        style={{ clipPath: clip }}
      >
        {children}
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 bg-gradient-to-br from-zinc-50 via-zinc-200 to-zinc-300 drop-shadow-[-4px_-4px_8px_rgb(0_0_0/0.25)] dark:from-zinc-500 dark:via-zinc-600 dark:to-zinc-700"
        style={{
          clipPath: "polygon(0 0, 100% 0, 0 100%)",
          height: peel,
          width: peel,
        }}
      />
    </div>
  );
};
