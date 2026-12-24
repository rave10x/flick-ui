"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export interface SplitFlapProps {
  className?: string;
  /** Number of cells. Defaults to the length of value. */
  length?: number;
  value: string;
}

const CHARSET = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-:.";
const STEP_MS = 55;

const Cell = ({ target }: { target: string }) => {
  const [char, setChar] = useState(target);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (char === target) {
      return;
    }
    const timer = setTimeout(
      () =>
        setChar((current) =>
          reduceMotion
            ? target
            : CHARSET[(CHARSET.indexOf(current) + 1) % CHARSET.length]
        ),
      STEP_MS
    );
    return () => clearTimeout(timer);
  }, [char, reduceMotion, target]);

  return (
    <span className="relative inline-flex h-16 w-11 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-b from-zinc-800 via-zinc-950 to-zinc-800 font-mono text-4xl font-medium text-zinc-50 shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_2px_0_#08090a,0_5px_9px_-2px_rgb(0_0_0/0.4)]">
      <motion.span
        animate={{ opacity: 1, rotateX: 0 }}
        initial={reduceMotion ? false : { opacity: 0.3, rotateX: -80 }}
        key={char}
        style={{ transformOrigin: "50% 0%", transformPerspective: 400 }}
        transition={{ duration: 0.08 }}
      >
        {char === " " ? " " : char}
      </motion.span>
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] bg-black/90 before:absolute before:-top-1 before:h-2.5 before:w-[3px] before:bg-zinc-500 after:absolute after:right-0 after:-top-1 after:h-2.5 after:w-[3px] after:bg-zinc-500" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.07] to-transparent" />
    </span>
  );
};

/** An airport-board display. Characters flip through the alphabet to reach the new text. */
export const SplitFlap = ({ className, length, value }: SplitFlapProps) => {
  const text = value.toUpperCase().padEnd(length ?? value.length, " ");
  const chars = Array.from(text).map((char) => (CHARSET.includes(char) ? char : " "));

  return (
    <div aria-label={value} className={cn("inline-flex gap-1", className)} role="img">
      {chars.map((char, index) => (
        <Cell key={index} target={char} />
      ))}
    </div>
  );
};
