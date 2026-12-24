"use client";

import { MinusIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export interface CartQuantityStepperProps {
  className?: string;
  max?: number;
  min?: number;
  onChange?: (value: number) => void;
  onRemove?: () => void;
  value?: number;
}

/**
 * Mechanical quantity stepper with proportional tension fill,
 * directional digit flip, bounds-rebound shake, and long-press rapid step.
 */
export const CartQuantityStepper = ({
  className,
  max = 10,
  min = 1,
  onChange,
  onRemove,
  value: controlledValue,
}: CartQuantityStepperProps) => {
  const reduceMotion = useReducedMotion();
  const [internal, setInternal] = useState(controlledValue ?? 1);
  const [dir, setDir] = useState<1 | -1>(1);
  const [bump, setBump] = useState(false);
  const holdInterval = useRef<number | null>(null);

  const count = controlledValue ?? internal;
  const fillPct = Math.round(((count - min) / Math.max(1, max - min)) * 100);

  const triggerBump = () => {
    setBump(true);
    window.setTimeout(() => setBump(false), 260);
  };

  const step = (delta: 1 | -1) => {
    const next = count + delta;
    if (next < min) {
      if (onRemove) {
        onRemove();
      } else {
        triggerBump();
      }
      return;
    }
    if (next > max) {
      triggerBump();
      return;
    }
    if (next === min || next === max) setHolding(null);
    setDir(delta);
    setInternal(next);
    onChange?.(next);
  };

  const repeated = useRef(false);
  const [holding, setHolding] = useState<1 | -1 | null>(null);
  const latestStep = useRef(step);

  useEffect(() => {
    latestStep.current = step;
  });

  useEffect(() => {
    if (!holding) return;
    const repeat = () => {
      repeated.current = true;
      latestStep.current(holding);
    };
    const timer = window.setTimeout(() => {
      repeat();
      holdInterval.current = window.setInterval(repeat, 110);
    }, 360);
    return () => {
      window.clearTimeout(timer);
      if (holdInterval.current !== null) window.clearInterval(holdInterval.current);
    };
  }, [holding]);

  const stopHold = () => setHolding(null);
  const startHold = (delta: 1 | -1) => {
    repeated.current = false;
    if (delta > 0 || count > min) setHolding(delta);
  };

  const showTrash = Boolean(onRemove) && count <= min;

  return (
    <motion.div
      animate={
        bump && !reduceMotion ? { x: [0, -4, 4, -2, 0] } : { x: 0 }
      }
      className={cn(
        "bg-card relative inline-flex h-10 items-center overflow-hidden rounded-full border p-1 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_3px_rgb(0_0_0/0.06),0_2px_3px_rgb(15_23_42/0.09)] select-none",
        className
      )}
      transition={{ duration: 0.24 }}
    >
      {/* Proportional tension fill along bottom edge */}
      <motion.span
        animate={{ width: `${fillPct}%` }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-blue-500/70"
        initial={false}
        transition={{ damping: 24, stiffness: 320, type: "spring" }}
      />

      <motion.button
        aria-label={showTrash ? "Remove item" : "Decrease quantity"}
        className={cn(
          "relative z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
          showTrash
            ? "text-red-500 hover:bg-red-500/10"
            : "text-foreground hover:bg-accent"
        )}
        onClick={event => { if (!event.detail || !repeated.current) step(-1); }}
        onPointerCancel={stopHold}
        onPointerDown={() => startHold(-1)}
        onPointerLeave={stopHold}
        onPointerUp={stopHold}
        type="button"
        whileTap={reduceMotion ? undefined : { scale: 0.86 }}
      >
        {showTrash ? <Trash2Icon className="size-3.5" /> : <MinusIcon className="size-3.5" />}
      </motion.button>

      <div className="relative z-10 flex h-6 w-10 items-center justify-center overflow-hidden font-mono text-base font-semibold tabular-nums">
        <AnimatePresence custom={dir} initial={false} mode="popLayout">
          <motion.span
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            exit={{ filter: "blur(2px)", opacity: 0, y: dir * -12 }}
            initial={
              reduceMotion
                ? false
                : { filter: "blur(2px)", opacity: 0, y: dir * 12 }
            }
            key={count}
            transition={{ damping: 24, stiffness: 380, type: "spring" }}
          >
            {count}
          </motion.span>
        </AnimatePresence>
      </div>

      <motion.button
        aria-label="Increase quantity"
        className="hover:bg-accent relative z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-35"
        disabled={count >= max}
        onClick={event => { if (!event.detail || !repeated.current) step(1); }}
        onPointerCancel={stopHold}
        onPointerDown={() => startHold(1)}
        onPointerLeave={stopHold}
        onPointerUp={stopHold}
        type="button"
        whileTap={reduceMotion ? undefined : { scale: 0.86 }}
      >
        <PlusIcon className="size-3.5" />
      </motion.button>
    </motion.div>
  );
};
