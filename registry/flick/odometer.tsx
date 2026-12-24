"use client";

import { motion } from "motion/react";

import { cn } from "@/lib/utils";

export interface OdometerProps {
  className?: string;
  /** Intl.NumberFormat options, e.g. { style: "currency", currency: "USD" }. */
  format?: Intl.NumberFormatOptions;
  value: number;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const SPRING = { damping: 26, mass: 0.75, stiffness: 225, type: "spring" } as const;

const Digit = ({ digit }: { digit: number }) => (
  <span className="relative inline-block h-[1em] w-[0.62em] overflow-hidden leading-none [mask-image:linear-gradient(transparent,black_10%,black_90%,transparent)]">
    <motion.span
      animate={{ y: `${-digit * 10}%` }}
      className="flex flex-col"
      initial={false}
      transition={SPRING}
    >
      {DIGITS.map((n) => (
        <span className="flex h-[1em] items-center justify-center" key={n}>
          {n}
        </span>
      ))}
    </motion.span>
  </span>
);

/** Digits that roll like a mechanical counter. */
export const Odometer = ({ className, format, value }: OdometerProps) => {
  const text = new Intl.NumberFormat("en-US", format).format(value);
  const chars = Array.from(text);

  return (
    <span
      aria-label={text}
      className={cn("inline-flex items-center leading-none tabular-nums", className)}
      role="img"
    >
      {chars.map((char, index) => {
        const fromRight = chars.length - index;
        return /\d/.test(char) ? (
          <Digit digit={Number(char)} key={`d-${fromRight}`} />
        ) : (
          <span aria-hidden="true" className="inline-block" key={`s-${fromRight}`}>
            {char}
          </span>
        );
      })}
    </span>
  );
};
