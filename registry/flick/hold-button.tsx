"use client";

import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface HoldButtonProps {
  children: ReactNode;
  className?: string;
  /** Milliseconds the button must be held. */
  duration?: number;
  onComplete?: () => void;
  /** Use the red status colour for destructive actions. */
  destructive?: boolean;
}

/** Press and hold to confirm. Release early and it springs back. */
export const HoldButton = ({
  children,
  className,
  destructive = false,
  duration = 1200,
  onComplete,
}: HoldButtonProps) => {
  const progress = useMotionValue(0);
  const controls = useRef<ReturnType<typeof animate> | null>(null);
  const holding = useRef(false);
  const clip = useMotionTemplate`inset(0 ${useTransform(progress, (p) => `${(1 - p) * 100}%`)} 0 0)`;

  const start = () => {
    if (holding.current) {
      return;
    }
    holding.current = true;
    controls.current = animate(progress, 1, {
      duration: duration / 1000,
      ease: "linear",
      onComplete: () => {
        holding.current = false;
        onComplete?.();
        animate(progress, 0, { delay: 0.5, duration: 0.4 });
      },
    });
  };

  const cancel = () => {
    if (!holding.current) {
      return;
    }
    holding.current = false;
    controls.current?.stop();
    animate(progress, 0, { damping: 22, stiffness: 260, type: "spring" });
  };

  const base = destructive ? "text-red-700 dark:text-red-300" : "text-blue-700 dark:text-blue-200";
  const fill = destructive ? "bg-red-600" : "bg-blue-600";

  return (
    <motion.button
      className={cn(
        "relative h-12 cursor-pointer touch-none overflow-hidden rounded-xl border px-7 text-sm font-semibold outline-none select-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
        destructive ? "border-red-500/30 bg-red-500/10" : "border-blue-500/30 bg-blue-500/10",
        base,
        className
      )}
      onKeyDown={(event) => {
        if ((event.key === " " || event.key === "Enter") && !event.repeat) {
          event.preventDefault();
          start();
        }
      }}
      onKeyUp={cancel}
      onPointerCancel={cancel}
      onPointerDown={start}
      onPointerLeave={cancel}
      onPointerUp={cancel}
      type="button"
      whileTap={{ scale: 0.97 }}
    >
      <span className="relative">{children}</span>
      <motion.span
        aria-hidden="true"
        className={cn("absolute inset-0 flex items-center justify-center text-white", fill)}
        style={{ clipPath: clip }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
};
