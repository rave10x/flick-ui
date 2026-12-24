"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

export interface SplitTextProps {
  /** Split into "char" or "word" units. */
  by?: "char" | "word";
  className?: string;
  /** Milliseconds between units. */
  delay?: number;
  duration?: number;
  /** Start on "load" or when scrolled into "view". */
  trigger?: "load" | "view";
  text: string;
}

/** Text that rises into place one character or word at a time. */
export const SplitText = ({
  by = "char",
  className,
  delay = 24,
  duration = 0.5,
  text,
  trigger = "load",
}: SplitTextProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px", once: true });
  const reduceMotion = useReducedMotion();
  const start = trigger === "load" || inView;
  let count = 0;

  return (
    <span aria-label={text} className={className} ref={ref}>
      {text.split(" ").map((word, wordIndex, words) => (
        <span className="inline-block whitespace-nowrap" key={`${word}-${wordIndex}`}>
          {(by === "char" ? Array.from(word) : [word]).map((unit) => {
            const index = count;
            count += 1;
            return (
              <motion.span
                animate={start || reduceMotion ? { opacity: 1, y: 0, rotate: 0 } : undefined}
                aria-hidden="true"
                className="inline-block origin-bottom-left"
                initial={reduceMotion ? false : { opacity: 0, y: "0.55em", rotate: -5 }}
                key={index}
                transition={{ delay: (index * delay) / 1000, duration, ease: [0.22, 1, 0.36, 1] }}
              >
                {unit}
              </motion.span>
            );
          })}
          {wordIndex < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
};
