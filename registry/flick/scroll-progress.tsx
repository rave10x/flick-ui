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
        "fixed inset-x-0 z-50 h-0.5 origin-left bg-gradient-to-r from-indigo-600 via-blue-500 to-sky-400 after:absolute after:right-0 after:top-0 after:h-full after:w-8 after:rounded-full after:bg-sky-300 after:shadow-[0_0_8px_#38bdf8]",
        position === "top" ? "top-0" : "bottom-0",
        className
      )}
      style={{ scaleX }}
    />
  );
};
