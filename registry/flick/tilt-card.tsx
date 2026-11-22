"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

export interface TiltCardProps extends React.ComponentProps<"div"> {
  /** Max tilt in degrees. */
  maxTilt?: number;
}

const SPRING = { damping: 20, mass: 0.5, stiffness: 220 };

export const TiltCard = ({
  className,
  children,
  maxTilt = 10,
  ...props
}: TiltCardProps) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), SPRING);
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), SPRING);
  const glareX = useTransform(px, (value) => `${value * 100}%`);
  const glareY = useTransform(py, (value) => `${value * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.28), transparent 55%)`;
  const glareOpacity = useMotionValue(0);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || reduceMotion) {
      return;
    }
    const rect = node.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
    glareOpacity.set(1);
  };

  const reset = () => {
    px.set(0.5);
    py.set(0.5);
    glareOpacity.set(0);
  };

  return (
    <div className="[perspective:900px]" {...props}>
      <motion.div
        className={cn(
          "bg-card text-card-foreground relative overflow-hidden rounded-3xl border p-6 shadow-sm will-change-transform",
          className
        )}
        onPointerLeave={reset}
        onPointerMove={handleMove}
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {children}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ background: glare, opacity: glareOpacity }}
        />
      </motion.div>
    </div>
  );
};
