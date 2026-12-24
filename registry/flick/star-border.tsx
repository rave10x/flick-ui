"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export interface StarBorderProps {
  children: ReactNode;
  className?: string;
  /** Colour of the travelling glow. */
  color?: string;
  /** Seconds for one lap. */
  speed?: number;
}

/** A pill with a glowing star that travels along its top and bottom edges. */
export const StarBorder = ({
  children,
  className,
  color = "#386BFF",
  speed = 3.8,
}: StarBorderProps) => {
  const reduceMotion = useReducedMotion();
  const glow = `radial-gradient(circle, ${color}, transparent 14%)`;

  return (
    <span className={`relative inline-block overflow-hidden shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)] rounded-full p-[2px] ${className ?? ""}`}>
      <motion.span
        animate={reduceMotion ? undefined : { x: ["0%", "-100%"] }}
        aria-hidden="true"
        className="absolute right-[-250%] bottom-[-11px] z-0 h-1/2 w-[300%] rounded-full"
        style={{ background: glow }}
        transition={{ duration: speed, ease: "linear", repeat: Infinity }}
      />
      <motion.span
        animate={reduceMotion ? undefined : { x: ["0%", "100%"] }}
        aria-hidden="true"
        className="absolute top-[-10px] left-[-250%] z-0 h-1/2 w-[300%] rounded-full"
        style={{ background: glow }}
        transition={{ duration: speed, ease: "linear", repeat: Infinity }}
      />
      <span className="bg-background text-foreground relative z-10 flex h-12 items-center justify-center rounded-full border px-7 text-sm font-semibold">
        {children}
      </span>
    </span>
  );
};
