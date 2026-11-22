"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface KeyCapProps {
  className?: string;
  /** What the key shows, e.g. "⌘" or "K". */
  label: ReactNode;
  /** KeyboardEvent.key that presses this cap, e.g. "k" or "Meta". */
  keyName?: string;
  onPress?: () => void;
  /** Cap width multiplier, e.g. 2 for a wide key. */
  span?: number;
}

const DEPTH = 7;
const SPRING = { damping: 28, stiffness: 700, type: "spring" } as const;

/** A 3D keyboard key that presses down for real, on click or on its actual key. */
export const KeyCap = ({
  className,
  keyName,
  label,
  onPress,
  span = 1,
}: KeyCapProps) => {
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!keyName) {
      return;
    }
    const matches = (event: KeyboardEvent) =>
      event.key.toLowerCase() === keyName.toLowerCase();
    const down = (event: KeyboardEvent) => {
      if (matches(event) && !event.repeat) {
        setPressed(true);
        onPress?.();
      }
    };
    const up = (event: KeyboardEvent) => {
      if (matches(event)) {
        setPressed(false);
      }
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [keyName, onPress]);

  return (
    <button
      aria-keyshortcuts={keyName}
      aria-pressed={pressed}
      className={cn(
        "relative h-14 cursor-pointer rounded-xl bg-zinc-300 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:bg-zinc-950",
        className
      )}
      onPointerCancel={() => setPressed(false)}
      onPointerDown={() => {
        setPressed(true);
        onPress?.();
      }}
      onPointerLeave={() => setPressed(false)}
      onPointerUp={() => setPressed(false)}
      style={{ marginTop: DEPTH, width: 56 * span }}
      type="button"
    >
      <motion.span
        animate={{ y: pressed ? 0 : -DEPTH }}
        className="absolute inset-0 flex items-center justify-center rounded-xl border-t border-white/80 bg-gradient-to-b from-white to-zinc-100 font-mono text-sm font-medium text-zinc-700 shadow-[0_1px_2px_rgb(0_0_0/0.15)] dark:border-white/10 dark:from-zinc-700 dark:to-zinc-800 dark:text-zinc-100"
        initial={false}
        transition={SPRING}
      >
        {label}
      </motion.span>
    </button>
  );
};
