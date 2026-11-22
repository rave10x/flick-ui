"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

export interface SpotlightCardProps extends React.ComponentProps<"div"> {
  /** Spotlight radius in pixels. */
  radius?: number;
}

export const SpotlightCard = ({
  className,
  children,
  radius = 220,
  ...props
}: SpotlightCardProps) => {
  const x = useMotionValue(-radius);
  const y = useMotionValue(-radius);
  const glow = useMotionTemplate`radial-gradient(${radius}px circle at ${x}px ${y}px, color-mix(in oklab, var(--foreground) 12%, transparent), transparent 80%)`;
  const edge = useMotionTemplate`radial-gradient(${radius}px circle at ${x}px ${y}px, color-mix(in oklab, var(--foreground) 55%, transparent), transparent 80%)`;

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  };

  const handleLeave = () => {
    x.set(-radius);
    y.set(-radius);
  };

  return (
    <div
      className={cn(
        "bg-card text-card-foreground group relative overflow-hidden rounded-3xl border p-6",
        className
      )}
      onPointerLeave={handleLeave}
      onPointerMove={handleMove}
      {...props}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glow }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl border opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          borderColor: "transparent",
          background: edge,
          mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
          padding: 1,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
};
