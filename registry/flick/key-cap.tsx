"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface KeyCapProps {
  className?: string;
  /** What the key shows, e.g. "⌘" or "K". */
  label: ReactNode;
  /** Optional status LED colour on the top-right corner of the cap. */
  led?: "off" | "blue" | "emerald" | "amber";
  /** KeyboardEvent.key that presses this cap, e.g. "k" or "Meta". */
  keyName?: string;
  onPress?: () => void;
  /** Cap width multiplier, e.g. 2 for a wide key. */
  span?: number;
  /** Optional small sub-legend beneath the main label. */
  subLabel?: string;
}

const DEPTH = 7;
const SPRING = { damping: 28, stiffness: 700, type: "spring" } as const;

const LED_COLORS = {
  amber: "bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.9)]",
  blue: "bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.9)]",
  emerald: "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]",
  off: "bg-zinc-400/30 dark:bg-zinc-600/50",
} as const;

/** A sculpted 3D keyboard keycap that presses down with realistic travel, bevels, and status LED. */
export const KeyCap = ({
  className,
  keyName,
  label,
  led = "off",
  onPress,
  span = 1,
  subLabel,
}: KeyCapProps) => {
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!keyName) {
      return;
    }
    const matches = (event: KeyboardEvent) =>
      event.key.toLowerCase() === keyName.toLowerCase();
    const down = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLButtonElement && (event.key === "Enter" || event.key === " ")) return;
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
        "relative h-14 cursor-pointer rounded-xl bg-zinc-300 shadow-[0_2px_0_#a5a8b1,0_6px_9px_-3px_rgb(0_0_0/0.28)] outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:bg-zinc-950 dark:shadow-[0_3px_6px_rgba(0,0,0,0.45)]",
        className
      )}
      onPointerCancel={() => setPressed(false)}
      onClick={(event) => { if (event.detail === 0) onPress?.(); }}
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
        animate={{
          boxShadow: pressed
            ? "0 0px 1px rgba(0,0,0,0.18), inset 0 2px 4px rgba(0,0,0,0.06)"
            : "0 2px 4px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.8)",
          y: pressed ? 0 : -DEPTH,
        }}
        className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-zinc-200/80 bg-gradient-to-b from-white via-zinc-50 to-zinc-100 font-mono text-sm font-medium text-zinc-800 dark:border-white/10 dark:from-zinc-700 dark:via-zinc-800 dark:to-zinc-800 dark:text-zinc-100"
        initial={false}
        transition={SPRING}
      >
        {/* Sculpted concave finger dish */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5px] rounded-lg bg-gradient-to-b from-black/[0.06] to-white/70 dark:from-black/25 dark:to-white/[0.03]"
        />

        {/* Status LED */}
        {(led !== "off" || pressed) && (
          <span
            aria-hidden="true"
            className={cn(
              "absolute top-2 right-2 size-1.5 rounded-full transition-all duration-150",
              pressed && led === "off" ? LED_COLORS.blue : LED_COLORS[led]
            )}
          />
        )}

        <span className="relative leading-none">{label}</span>
        {subLabel && (
          <span className="text-muted-foreground relative mt-1 text-[9px] tracking-wider uppercase">
            {subLabel}
          </span>
        )}
      </motion.span>
    </button>
  );
};
