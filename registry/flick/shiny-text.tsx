"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

export interface ShinyTextProps {
  /** Base text colour. Defaults to the muted foreground token. */
  baseColor?: string;
  className?: string;
  disabled?: boolean;
  pauseOnHover?: boolean;
  /** The colour of the sweeping shine. Defaults to the foreground token. */
  shineColor?: string;
  /** Seconds for one sweep. */
  speed?: number;
  text: string;
}

/** Text with a bright shine that sweeps across it. */
export const ShinyText = ({
  baseColor = "var(--muted-foreground)",
  className,
  disabled = false,
  pauseOnHover = false,
  shineColor = "var(--foreground)",
  speed = 2.5,
  text,
}: ShinyTextProps) => {
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const still = disabled || reduceMotion || (pauseOnHover && paused);

  return (
    <motion.span
      animate={still ? undefined : { backgroundPosition: ["150% 0", "-50% 0"] }}
      className={`inline-block bg-clip-text text-transparent ${className ?? ""}`}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      style={{
        backgroundImage: `linear-gradient(112deg, ${baseColor} 32%, ${shineColor} 44%, ${baseColor} 49%, ${shineColor} 52%, ${baseColor} 64%)`,
        backgroundPosition: "150% 0",
        backgroundSize: "250% 100%",
      }}
      transition={{ duration: speed, ease: "linear", repeat: Infinity }}
    >
      {text}
    </motion.span>
  );
};
