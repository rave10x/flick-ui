"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface ScrollVelocityTextProps {
  /** Resting speed in percent per second. Negative moves left. */
  baseVelocity?: number;
  children: ReactNode;
  className?: string;
}

const COPIES = 4;
const wrap = (min: number, max: number, value: number) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

/** A text ticker that speeds up, reverses and skews with scroll velocity. */
export const ScrollVelocityText = ({
  baseVelocity = -4,
  children,
  className,
}: ScrollVelocityTextProps) => {
  const reduceMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const skewX = useTransform(smooth, [-1500, 0, 1500], [-10, 0, 10]);
  const x = useTransform(baseX, (value) => `${wrap(-100 / COPIES, 0, value)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduceMotion) {
      return;
    }
    let move = direction.current * baseVelocity * (delta / 1000);
    if (factor.get() < 0) {
      direction.current = -1;
    } else if (factor.get() > 0) {
      direction.current = 1;
    }
    move += direction.current * move * factor.get();
    baseX.set(baseX.get() + move);
  });

  return (
    <div className={cn("flex overflow-hidden whitespace-nowrap [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]", className)}>
      <motion.div className="flex shrink-0" style={{ skewX, x }}>
        {Array.from({ length: COPIES }, (_, index) => (
          <span
            aria-hidden={index > 0}
            className="mr-10 block shrink-0"
            key={index}
          >
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  );
};
