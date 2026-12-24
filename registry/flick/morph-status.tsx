"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export interface MorphStatusProps {
  className?: string;
  /** Switch to the finished state. The cycle stops and the check mark draws itself. */
  done?: boolean;
  doneText?: string;
  /** Milliseconds each phrase stays on screen. */
  interval?: number;
  /** Plain-language steps, shown one after another. */
  phrases: string[];
}

const SPRING = { damping: 22, mass: 0.7, stiffness: 240, type: "spring" } as const;

/**
 * Key every character by what it is and how many times it has appeared so far. When the phrase
 * changes, React keeps the letters both phrases share, so they glide to their new places.
 */
const letters = (text: string) => {
  const seen: Record<string, number> = {};
  return [...text].map((char) => {
    seen[char] = (seen[char] ?? -1) + 1;
    return { char, key: `${char}-${seen[char]}` };
  });
};

/**
 * A status line for work that takes a while. Instead of a spinner it tells people what is happening,
 * and the letters shared between one step and the next slide into place while the others dissolve.
 */
export const MorphStatus = ({ className, done = false, doneText = "All done", interval = 2400, phrases }: MorphStatusProps) => {
  const reduce = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const count = phrases.length;

  useEffect(() => {
    if (done || count < 2) {
      return;
    }
    const timer = setInterval(() => setIndex((current) => (current + 1) % count), interval);
    return () => clearInterval(timer);
  }, [done, count, interval]);

  const text = done ? doneText : (phrases[index % count] ?? "");

  return (
    <div className={`inline-flex flex-col items-center gap-5 ${className ?? ""}`} role="status">
      <span className="sr-only">{text}</span>

      <div aria-hidden className="relative flex items-center gap-3">
        <span className="relative flex h-[1.5em] items-center text-2xl font-semibold tracking-[-0.04em] whitespace-pre sm:text-3xl">
          <AnimatePresence initial={false} mode="popLayout">
            {letters(text).map(({ char, key }, position) => (
              <motion.span
                animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                className="inline-block"
                exit={{ filter: "blur(6px)", opacity: 0, y: -14 }}
                initial={reduce ? false : { filter: "blur(6px)", opacity: 0, y: 14 }}
                key={key}
                layout={reduce ? false : "position"}
                transition={reduce ? { duration: 0 } : SPRING}
              >
                {/* a slow wave of light passes through the held text */}
                <motion.span
                  animate={reduce || done ? {} : { opacity: [1, 0.42, 1] }}
                  className="inline-block"
                  transition={{ delay: position * 0.07, duration: 1.8, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY, repeatDelay: 0.6 }}
                >
                  {char}
                </motion.span>
              </motion.span>
            ))}
          </AnimatePresence>
        </span>

        {done && (
          <motion.svg
            animate={{ opacity: 1, scale: 1 }}
            className="text-primary size-7 shrink-0"
            fill="none"
            initial={reduce ? false : { opacity: 0, scale: 0.6 }}
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.4"
            transition={{ damping: 14, delay: 0.25, stiffness: 260, type: "spring" }}
            viewBox="0 0 24 24"
          >
            <motion.path animate={{ pathLength: 1 }} d="M4.5 12.5l5 5 10-11" initial={{ pathLength: reduce ? 1 : 0 }} transition={{ delay: 0.3, duration: 0.45, ease: "easeOut" }} />
          </motion.svg>
        )}
      </div>

      {/* a thin timer for the current step, and a dot for every step */}
      <div aria-hidden className="flex flex-col items-center gap-3">
        <div className="bg-foreground/10 relative h-1 w-40 overflow-hidden rounded-full">
          {!done && (
            <motion.span
              animate={{ scaleX: 1 }}
              className="bg-primary absolute inset-0 origin-left"
              initial={{ scaleX: 0 }}
              key={index}
              transition={{ duration: interval / 1000, ease: "linear" }}
            />
          )}
          {done && <span className="bg-primary absolute inset-0" />}
        </div>
        <div className="flex gap-1.5">
          {phrases.map((phrase, dot) => (
            <span
              className={`size-2 rounded-full transition-colors duration-300 ${done || dot <= index ? "bg-primary" : "bg-foreground/15"}`}
              key={phrase}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
