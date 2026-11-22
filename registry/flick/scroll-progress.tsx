"use client";

import { motion, useScroll, useSpring } from "motion/react";

import { cn } from "@/lib/utils";

export interface ScrollProgressProps {
  className?: string;
  position?: "top" | "bottom";
}

/** A thin bar that fills as the page scrolls. Mount once in app/layout.tsx. */
export const ScrollProgress = ({
  className,
  position = "top",
}: ScrollProgressProps) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    damping: 30,
    restDelta: 0.001,
    stiffness: 140,
  });

  return (
    <motion.div
      aria-hidden="true"
      className={cn(
        "bg-primary fixed inset-x-0 z-50 h-0.5 origin-left",
        position === "top" ? "top-0" : "bottom-0",
        className
      )}
      style={{ scaleX }}
    />
  );
};
