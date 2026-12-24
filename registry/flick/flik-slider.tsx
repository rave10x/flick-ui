"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export interface FlikSliderProps {
  /** Custom class names for the outer wrapper. */
  className?: string;
  /** Initial value when used uncontrolled. */
  defaultValue?: number;
  /** Disable pointer and keyboard interaction. */
  disabled?: boolean;
  /** Accessible and visible label shown above the track. */
  label?: string;
  /** Maximum numeric value. */
  max?: number;
  /** Minimum numeric value. */
  min?: number;
  /** Fired whenever the slider value changes. */
  onValueChange?: (value: number) => void;
  /** Show discrete tick marks along the track when step count is small. */
  showTicks?: boolean;
  /** Show the floating value badge above the thumb while dragging. */
  showTooltip?: boolean;
  /** Step increment (supports decimals such as 0.1). */
  step?: number;
  /** Optional unit suffix appended to the displayed value (e.g. "px", "x"). */
  unit?: string;
  /** Controlled numeric value. */
  value?: number;
}

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

const roundToStep = (value: number, min: number, max: number, step: number) => {
  const decimals = (step.toString().split(".")[1] ?? "").length;
  const snapped = Math.round((value - min) / step) * step + min;
  const fixed = Number(snapped.toFixed(decimals));
  return clamp(fixed, min, max);
};

const SPRING = { damping: 28, mass: 0.55, stiffness: 460 };

/**
 * Precision tactile slider with spring-damped thumb tracking, dynamic floating
 * readout, optional step detents, and keyboard support.
 */
export const FlikSlider = ({
  className,
  defaultValue,
  disabled = false,
  label,
  max = 100,
  min = 0,
  onValueChange,
  showTicks = false,
  showTooltip = true,
  step = 1,
  unit = "",
  value,
}: FlikSliderProps) => {
  const reduceMotion = useReducedMotion() ?? false;
  const labelId = useId();
  const trackRef = useRef<HTMLDivElement>(null);

  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(() =>
    roundToStep(defaultValue ?? min, min, max, step)
  );
  const currentValue = isControlled
    ? roundToStep(value, min, max, step)
    : internal;

  const [dragging, setDragging] = useState(false);
  const [hovering, setHovering] = useState(false);

  const ratio = max > min ? (currentValue - min) / (max - min) : 0;
  const targetPct = clamp(ratio * 100, 0, 100);

  const pctValue = useMotionValue(targetPct);
  const smoothPct = useSpring(pctValue, reduceMotion ? { duration: 0 } : SPRING);
  const fillWidth = useTransform(smoothPct, (p) => `${p}%`);
  const thumbLeft = useTransform(smoothPct, (p) => `${p}%`);

  // Subtle edge stretch when pointer pulls slightly past min/max
  const edgePull = useMotionValue(0);
  const smoothPull = useSpring(edgePull, { damping: 22, stiffness: 420 });
  const thumbShift = useTransform(smoothPull, (v) => `calc(-50% + ${v}px)`);

  useEffect(() => {
    pctValue.set(targetPct);
  }, [pctValue, targetPct]);

  const commit = useCallback(
    (nextRaw: number) => {
      const next = roundToStep(nextRaw, min, max, step);
      if (!isControlled) {
        setInternal(next);
      }
      if (next !== currentValue) {
        onValueChange?.(next);
      }
    },
    [currentValue, isControlled, max, min, onValueChange, step]
  );

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track) {
        return;
      }
      const rect = track.getBoundingClientRect();
      if (rect.width <= 0) {
        return;
      }
      const rawRatio = (clientX - rect.left) / rect.width;
      if (rawRatio < 0) {
        edgePull.set(Math.max(-6, rawRatio * 18));
      } else if (rawRatio > 1) {
        edgePull.set(Math.min(6, (rawRatio - 1) * 18));
      } else {
        edgePull.set(0);
      }

      const clampedRatio = clamp(rawRatio, 0, 1);
      commit(min + clampedRatio * (max - min));
    },
    [commit, edgePull, max, min]
  );

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled || event.button > 0) {
      return;
    }
    event.preventDefault();
    setDragging(true);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging || disabled) {
      return;
    }
    updateFromClientX(event.clientX);
  };

  const finishPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) {
      return;
    }
    setDragging(false);
    edgePull.set(0);
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore
    }
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (disabled) {
      return;
    }
    const mult = event.shiftKey ? 5 : 1;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      commit(currentValue + step * mult);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      commit(currentValue - step * mult);
    } else if (event.key === "Home") {
      event.preventDefault();
      commit(min);
    } else if (event.key === "End") {
      event.preventDefault();
      commit(max);
    }
  };

  const stepCount = step > 0 ? Math.round((max - min) / step) : 0;
  const ticks =
    showTicks && stepCount > 1 && stepCount <= 12
      ? Array.from({ length: stepCount + 1 }, (_, i) => (i / stepCount) * 100)
      : [];

  const formatted = `${currentValue}${unit}`;

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-2 select-none",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      {label && (
        <div className="flex items-center justify-between gap-2">
          <span
            className="text-foreground/90 text-xs font-medium tracking-tight"
            id={labelId}
          >
            {label}
          </span>
          <span
            className={cn(
              "rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums transition-colors",
              dragging
                ? "border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-400"
                : "bg-muted/70 text-muted-foreground border-border/80"
            )}
          >
            {formatted}
          </span>
        </div>
      )}

      <div
        aria-disabled={disabled}
        aria-labelledby={label ? labelId : undefined}
        aria-valuemax={max}
        aria-valuemin={min}
        aria-valuenow={currentValue}
        aria-valuetext={formatted}
        className="group relative flex h-7 w-full cursor-pointer touch-none items-center outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded-lg"
        onKeyDown={handleKeyDown}
        onPointerCancel={finishPointer}
        onPointerDown={handlePointerDown}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointer}
        ref={trackRef}
        role="slider"
        tabIndex={disabled ? -1 : 0}
      >
        {/* Recessed track rail */}
        <div className="bg-muted/90 border-border/80 relative h-2.5 w-full overflow-hidden rounded-full border shadow-[inset_0_1px_2px_rgb(0_0_0/0.12)]">
          {/* Active gradient fill */}
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-indigo-600 via-blue-500 to-sky-400"
            style={{ width: fillWidth }}
          />

          {/* Subtle top specular highlight on fill */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-px rounded-full bg-white/40"
            style={{ width: fillWidth }}
          />

          {/* Optional step ticks */}
          {ticks.length > 0 &&
            ticks.map((pos) => (
              <span
                aria-hidden="true"
                className="bg-background/50 pointer-events-none absolute top-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full"
                key={pos}
                style={{ left: `${pos}%` }}
              />
            ))}
        </div>

        {/* Precision capsule thumb */}
        <motion.div
          animate={{
            scale: dragging ? 1.16 : hovering ? 1.08 : 1,
          }}
          className={cn(
            "pointer-events-none absolute top-1/2 flex h-6 w-4 -translate-y-1/2 items-center justify-center rounded-full border bg-white shadow-[0_2px_8px_rgb(15_23_42/0.28)] transition-colors",
            dragging
              ? "border-blue-500 ring-4 ring-blue-500/20"
              : "border-black/15 group-hover:border-blue-500/70 dark:border-white/80"
          )}
          style={{
            left: thumbLeft,
            x: thumbShift,
          }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { damping: 24, stiffness: 420, type: "spring" }
          }
        >
          {/* Tactile center grip notch */}
          <span
            aria-hidden="true"
            className={cn(
              "h-2.5 w-0.5 rounded-full transition-colors",
              dragging ? "bg-blue-600" : "bg-slate-400"
            )}
          />
        </motion.div>

        {/* Floating live value tooltip during drag */}
        <AnimatePresence>
          {showTooltip && dragging && (
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-foreground text-background pointer-events-none absolute -top-8 rounded-md px-2 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap shadow-md"
              exit={
                reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 3 }
              }
              initial={
                reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 4 }
              }
              style={{
                left: thumbLeft,
                x: "-50%",
              }}
              transition={{ duration: 0.14 }}
            >
              {formatted}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
