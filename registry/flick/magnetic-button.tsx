"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import type { HTMLMotionProps } from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

export interface MagneticButtonProps
  extends Omit<HTMLMotionProps<"button">, "onPointerMove" | "onPointerLeave"> {
  /** How far the button follows the cursor (0 - 1). */
  strength?: number;
}

const SPRING = { damping: 18, mass: 0.4, stiffness: 260 };

export const MagneticButton = ({
  className,
  strength = 0.35,
  children,
  ...props
}: MagneticButtonProps) => {
  const ref = React.useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  const handleMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const node = ref.current;
    if (!node || reduceMotion) {
      return;
    }
    const rect = node.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      className={cn(
        "bg-primary text-primary-foreground inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-medium shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )}
      onPointerLeave={reset}
      onPointerMove={handleMove}
      ref={ref}
      style={{ x: springX, y: springY }}
      type="button"
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};
