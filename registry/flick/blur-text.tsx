"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

export interface BlurTextProps {
  /** Animate by "word" or by "char". */
  by?: "char" | "word";
  className?: string;
  /** Milliseconds between units. */
  delay?: number;
  /** Words fall in from the top or rise from the bottom. */
  direction?: "bottom" | "top";
  text: string;
}

/** Words come into focus: blurred and faded at first, then sharp, one after another. */
export const BlurText = ({
  by = "word",
  className,
  delay = 85,
  direction = "top",
  text,
}: BlurTextProps) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px", once: true });
  const reduceMotion = useReducedMotion();
  const offset = direction === "top" ? -18 : 18;
  const units = by === "word" ? text.split(" ") : Array.from(text);

  if (reduceMotion) return <p className={className}>{text}</p>;

  return (
    <p aria-label={text} className={className} ref={ref} style={{ display: "flex", flexWrap: "wrap" }}>
      {units.map((unit, index) => (
        <motion.span
          animate={
            inView
              ? {
                  filter: ["blur(8px)", "blur(2px)", "blur(0px)"],
                  opacity: [0, 0.5, 1],
                  y: [offset, -offset / 8, 0],
                }
              : { filter: "blur(8px)", opacity: 0, y: offset }
          }
          aria-hidden="true"
          className="inline-block will-change-[transform,filter,opacity]"
          key={index}
          transition={{ delay: (index * delay) / 1000, duration: 0.48, times: [0, 0.42, 1], ease: "easeOut" }}
        >
          {unit === " " ? " " : unit}
          {by === "word" && index < units.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </p>
  );
};
