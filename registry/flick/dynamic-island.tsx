"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface IslandView {
  /** Content rendered inside the pill. */
  content: ReactNode;
  height: number;
  width: number;
}

export interface DynamicIslandProps {
  className?: string;
  /** Key of the view to show. */
  value: string;
  views: Record<string, IslandView>;
}

const SPRING = { damping: 30, mass: 0.9, stiffness: 340, type: "spring" } as const;

/** A pill that morphs its size and content between states. */
export const DynamicIsland = ({
  className,
  value,
  views,
}: DynamicIslandProps) => {
  const view = views[value];
  if (!view) {
    return null;
  }

  return (
    <motion.div
      animate={{ height: view.height, width: view.width }}
      className={cn(
        "relative mx-auto overflow-hidden bg-gradient-to-b from-zinc-800 to-zinc-950 ring-1 ring-black/60 text-white shadow-[inset_0_1px_1px_#fff4,0_20px_40px_-12px_rgb(0_0_0/0.5)] ring-1 ring-white/10",
        className
      )}
      initial={false}
      style={{ borderRadius: Math.min(view.height / 2, 32) }}
      transition={SPRING}
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div
          animate={{ filter: "blur(0px)", opacity: 1, scale: 1 }}
          className="absolute inset-0 flex items-center"
          exit={{ filter: "blur(10px)", opacity: 0, scale: 0.92 }}
          initial={{ filter: "blur(10px)", opacity: 0, scale: 0.92 }}
          key={value}
          transition={{ duration: 0.28 }}
        >
          {view.content}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};
