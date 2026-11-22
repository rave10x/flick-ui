"use client";

import { motion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useRef } from "react";

export interface ScrollFloatProps {
  children: string;
  className?: string;
}

const Char = ({
  char,
  count,
  index,
  progress,
}: {
  char: string;
  count: number;
  index: number;
  progress: MotionValue<number>;
}) => {
  const start = (index / count) * 0.55;
  const end = start + 0.45;
  const y = useTransform(progress, [start, end], ["120%", "0%"]);
  const scaleY = useTransform(progress, [start, end], [2.3, 1]);
  const opacity = useTransform(progress, [start, start + 0.15], [0, 1]);

  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span className="inline-block origin-[50%_0%]" style={{ opacity, scaleY, y }}>
        {char === " " ? " " : char}
      </motion.span>
    </span>
  );
};

/** Characters float up from below and un-stretch as the heading scrolls into view. */
export const ScrollFloat = ({ children, className }: ScrollFloatProps) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ offset: ["start 95%", "end 45%"], target: ref });
  const chars = Array.from(children);

  return (
    <h2 aria-label={children} className={className} ref={ref}>
      {chars.map((char, index) => (
        <Char char={char} count={chars.length} index={index} key={index} progress={scrollYProgress} />
      ))}
    </h2>
  );
};
