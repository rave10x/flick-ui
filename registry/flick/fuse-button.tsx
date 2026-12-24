"use client";

import { CheckIcon, FlameIcon, XIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export interface FuseButtonProps extends Omit<ComponentProps<"button">, "onClick"> {
  /** Label shown while the fuse is burning (click again to cancel). */
  armedLabel?: string;
  /** Label shown briefly after the fuse completes. */
  confirmedLabel?: string;
  /** Duration in ms before the action fires. */
  durationMs?: number;
  /** Fired if the fuse completes without being cancelled. */
  onConfirm?: () => void;
  /** Fired if the user cancels while the fuse is burning. */
  onCancel?: () => void;
}

type Phase = "idle" | "burning" | "confirmed";

/**
 * Undo-window action button.
 * Clicking lights a fuse; clicking again before it burns out cancels the action.
 */
export const FuseButton = ({
  armedLabel = "Tap to cancel",
  children = "Delete workspace",
  className,
  confirmedLabel = "Done",
  disabled,
  durationMs = 2200,
  onCancel,
  onConfirm,
  ...props
}: FuseButtonProps) => {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const timerRef = useRef<number | null>(null);
  const resetRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (resetRef.current !== null) {
      window.clearTimeout(resetRef.current);
      resetRef.current = null;
    }
  };

  useEffect(() => clearTimers, []);

  const handleClick = () => {
    if (disabled) return;

    if (phase === "burning") {
      clearTimers();
      setPhase("idle");
      onCancel?.();
      return;
    }

    if (phase === "confirmed") return;

    setPhase("burning");
    timerRef.current = window.setTimeout(() => {
      setPhase("confirmed");
      onConfirm?.();
      resetRef.current = window.setTimeout(() => {
        setPhase("idle");
      }, 1500);
    }, durationMs);
  };

  return (
    <button
      aria-live="polite"
      className={cn(
        "relative inline-flex h-11 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full border px-5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
        phase === "idle" && "border-border bg-card shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_3px_rgb(0_0_0/0.06),0_2px_3px_rgb(15_23_42/0.09)] text-foreground hover:bg-accent",
        phase === "burning" && "border-amber-500/60 bg-amber-500/10 text-amber-600 dark:text-amber-300",
        phase === "confirmed" && "border-emerald-500/60 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
        className
      )}
      disabled={disabled}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Escape" && phase === "burning") {
          e.preventDefault();
          clearTimers();
          setPhase("idle");
          onCancel?.();
        }
      }}
      type="button"
      {...props}
    >
      {phase === "burning" && (
        <motion.span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 bg-amber-500/20"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: reduceMotion ? 0.01 : durationMs / 1000, ease: "linear" }}
        />
      )}

      <span className="relative z-10 inline-flex items-center gap-2">
        <AnimatePresence mode="wait" initial={false}>
          {phase === "idle" && (
            <motion.span
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2"
              exit={{ opacity: 0, y: -6 }}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              key="idle"
              transition={{ duration: 0.16 }}
            >
              <FlameIcon className="size-4 text-amber-500" />
              <span>{children}</span>
            </motion.span>
          )}
          {phase === "burning" && (
            <motion.span
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2"
              exit={{ opacity: 0, y: -6 }}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              key="burning"
              transition={{ duration: 0.16 }}
            >
              <XIcon className="size-4" />
              <span>{armedLabel}</span>
            </motion.span>
          )}
          {phase === "confirmed" && (
            <motion.span
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2"
              exit={{ opacity: 0, scale: 0.95 }}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
              key="confirmed"
              transition={{ duration: 0.18 }}
            >
              <CheckIcon className="size-4" />
              <span>{confirmedLabel}</span>
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
};
