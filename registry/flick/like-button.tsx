"use client";

import { AnimatePresence, motion } from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

const PARTICLES = Array.from({ length: 8 }, (_, index) => {
  const angle = (index / 8) * Math.PI * 2;
  return { x: Math.cos(angle) * 26, y: Math.sin(angle) * 26 };
});

export interface LikeButtonProps {
  className?: string;
  defaultLiked?: boolean;
  onLikedChange?: (liked: boolean) => void;
}

export const LikeButton = ({
  className,
  defaultLiked = false,
  onLikedChange,
}: LikeButtonProps) => {
  const [liked, setLiked] = React.useState(defaultLiked);

  const toggle = () => {
    const next = !liked;
    setLiked(next);
    onLikedChange?.(next);
  };

  return (
    <motion.button
      aria-label={liked ? "Unlike" : "Like"}
      aria-pressed={liked}
      className={cn(
        "relative flex size-12 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
      onClick={toggle}
      type="button"
      whileTap={{ scale: 0.8 }}
    >
      <motion.svg
        animate={liked ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        className={cn(
          "size-6 transition-colors duration-200",
          liked ? "fill-rose-500 stroke-rose-500" : "fill-transparent stroke-current"
        )}
        key={String(liked)}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        transition={{ duration: 0.4 }}
        viewBox="0 0 24 24"
      >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </motion.svg>
      <AnimatePresence>
        {liked &&
          PARTICLES.map((particle, index) => (
            <motion.span
              animate={{ opacity: 0, scale: 0, x: particle.x, y: particle.y }}
              aria-hidden="true"
              className="pointer-events-none absolute size-1.5 rounded-full bg-rose-500"
              initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              key={index}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          ))}
      </AnimatePresence>
    </motion.button>
  );
};
