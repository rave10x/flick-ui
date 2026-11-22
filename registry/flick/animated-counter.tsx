"use client";

import {
  motion,
  useInView,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import * as React from "react";

export interface AnimatedCounterProps {
  className?: string;
  /** Intl.NumberFormat options, e.g. { style: "currency", currency: "USD" }. */
  format?: Intl.NumberFormatOptions;
  value: number;
}

export const AnimatedCounter = ({
  className,
  format,
  value,
}: AnimatedCounterProps) => {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const spring = useSpring(0, { damping: 28, stiffness: 90 });
  const display = useTransform(spring, (current) =>
    new Intl.NumberFormat("en-US", format).format(current)
  );

  React.useEffect(() => {
    if (!inView) {
      return;
    }
    if (reduceMotion) {
      spring.jump(value);
      return;
    }
    spring.set(value);
  }, [inView, reduceMotion, spring, value]);

  return (
    <motion.span
      aria-label={new Intl.NumberFormat("en-US", format).format(value)}
      className={className}
      ref={ref}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {display}
    </motion.span>
  );
};
