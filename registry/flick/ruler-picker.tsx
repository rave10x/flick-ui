"use client";

import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
} from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export interface RulerPickerProps {
  className?: string;
  defaultValue?: number;
  max?: number;
  min?: number;
  onValueChange?: (value: number) => void;
  unit?: string;
}

const GAP = 12;

/** A ruler you drag. It snaps to whole values and reads out the number. */
export const RulerPicker = ({
  className,
  defaultValue = 50,
  max = 100,
  min = 0,
  onValueChange,
  unit = "kg",
}: RulerPickerProps) => {
  const count = max - min;
  const x = useMotionValue(-(defaultValue - min) * GAP);
  const [value, setValue] = useState(defaultValue);

  useMotionValueEvent(x, "change", (latest) => {
    const next = Math.min(max, Math.max(min, min + Math.round(-latest / GAP)));
    if (next !== value) {
      setValue(next);
      onValueChange?.(next);
    }
  });

  const goTo = (next: number) =>
    animate(x, -(Math.min(max, Math.max(min, next)) - min) * GAP, {
      damping: 26,
      stiffness: 320,
      type: "spring",
    });

  return (
    <div className={cn("flex w-full max-w-sm flex-col items-center gap-4", className)}>
      <p className="font-mono text-4xl font-medium tabular-nums">
        {value}
        <span className="text-muted-foreground ml-1.5 text-base font-normal">
          {unit}
        </span>
      </p>
      <div
        aria-label="Ruler"
        aria-valuemax={max}
        aria-valuemin={min}
        aria-valuenow={value}
        className="bg-card shadow-[inset_0_2px_5px_rgb(15_23_42/0.12),0_1px_0_rgb(255_255_255/0.25)] relative h-20 w-full overflow-hidden rounded-2xl border outline-none [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)] focus-visible:ring-2 focus-visible:ring-blue-500"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowUp") {
            event.preventDefault();
            goTo(value + 1);
          } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
            event.preventDefault();
            goTo(value - 1);
          }
        }}
        role="slider"
        tabIndex={0}
      >
        <motion.div
          className="absolute top-0 left-1/2 h-full cursor-grab touch-none active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: -count * GAP, right: 0 }}
          dragElastic={0.08}
          dragTransition={{
            modifyTarget: (target) => Math.round(target / GAP) * GAP,
            power: 0.35,
            timeConstant: 180,
          }}
          style={{ width: count * GAP, x }}
        >
          {Array.from({ length: count + 1 }, (_, index) => {
            const major = (min + index) % 10 === 0;
            const mid = (min + index) % 5 === 0;
            return (
              <span
                className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
                key={index}
                style={{ left: index * GAP }}
              >
                <span
                  className={cn(
                    "bg-muted-foreground/50 mt-3 w-px",
                    major ? "h-8 bg-foreground/85" : mid ? "h-5" : "h-3"
                  )}
                />
                {major && (
                  <span className="text-muted-foreground mt-1 font-mono text-[10px]">
                    {min + index}
                  </span>
                )}
              </span>
            );
          })}
        </motion.div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-12 w-0.5 -translate-x-1/2 rounded-full bg-orange-600 before:absolute before:-left-1 before:size-2.5 before:rotate-45 before:bg-orange-600"
        />
      </div>
    </div>
  );
};
