"use client";

import { motion, useReducedMotion } from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

export const ShimmerSkeleton = ({
  className,
  ...props
}: React.ComponentProps<"div">) => {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn("bg-muted relative overflow-hidden rounded-xl", className)}
      {...props}
    >
      <motion.div
        animate={reduceMotion ? undefined : { x: ["-100%", "100%"] }}
        className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-foreground/10 to-transparent"
        transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.3 }}
      />
    </div>
  );
};
