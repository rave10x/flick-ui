"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useRef } from "react";

export interface ScrollRevealProps {
  children: string;
  className?: string;
}

const Word = ({
  count,
  index,
  progress,
  word,
}: {
  count: number;
  index: number;
  progress: MotionValue<number>;
  word: string;
}) => {
  const start = index / count;
  const end = (index + 1) / count;
  const opacity = useTransform(progress, [start, end], [0.32, 1]);
  const filter = useTransform(progress, [start, end], ["blur(3px)", "blur(0px)"]);

  return (
    <motion.span className="inline-block" style={{ filter, opacity }}>
      {word}
    </motion.span>
  );
};

/** A paragraph that sharpens word by word as you scroll through it. */
export const ScrollReveal = ({ children, className }: ScrollRevealProps) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ offset: ["start 85%", "end 50%"], target: ref });
  const reduce = useReducedMotion();
  const words = children.split(" ");

  return (
    <p aria-label={children} className={className} ref={ref}>
      {reduce ? children : words.map((word, index) => (
        <span key={index}>
          <Word count={words.length} index={index} progress={scrollYProgress} word={word} />
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
};
