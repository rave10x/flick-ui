"use client";

import { motion } from "motion/react";
import { useState } from "react";
import type { ReactNode } from "react";

export interface GlareHoverProps {
  children: ReactNode;
  className?: string;
  /** Glare colour with alpha, e.g. "rgba(255,255,255,0.55)". */
  color?: string;
  /** Seconds the glare takes to cross. */
  duration?: number;
}

/** Wrap anything. A diagonal band of light sweeps across it on hover. */
export const GlareHover = ({
  children,
  className,
  color = "rgba(255,255,255,0.55)",
  duration = 0.52,
}: GlareHoverProps) => {
  const [hover, setHover] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${className ?? ""}`}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      {children}
      <motion.span
        animate={{ backgroundPosition: hover ? "120% 120%" : "-100% -100%" }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        initial={false}
        style={{
          backgroundImage: `linear-gradient(-45deg, transparent 54%, ${color} 68%, transparent 72%, ${color} 75%, transparent 93%)`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "250% 250%",
        }}
        transition={{ duration: hover ? duration : 0, ease: "easeOut" }}
      />
    </div>
  );
};
