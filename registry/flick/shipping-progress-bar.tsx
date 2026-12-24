"use client";

import { CheckIcon, PackageCheckIcon, TruckIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

export interface ShippingProgressBarProps {
  className?: string;
  currency?: string;
  milestones?: { label: string; amount: number }[];
  subtotal: number;
  threshold?: number;
}

/**
 * Animated parcel-route shipping bar with milestone ticks,
 * a live riding courier marker, and an unlocked destination seal.
 */
export const ShippingProgressBar = ({
  className,
  currency = "$",
  milestones,
  subtotal,
  threshold = 150,
}: ShippingProgressBarProps) => {
  const reduceMotion = useReducedMotion();
  const pct = Math.min(100, Math.max(0, Math.round((subtotal / threshold) * 100)));
  const remaining = Math.max(0, threshold - subtotal);
  const unlocked = remaining === 0;

  const stops = milestones ?? [
    { amount: Math.round(threshold * 0.5), label: "Gift Wrap" },
    { amount: threshold, label: "Free Express" },
  ];

  return (
    <div className={cn("bg-card w-full max-w-md rounded-2xl border p-5 shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]", className)}>
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="flex items-center gap-2 font-medium">
          {unlocked ? (
            <PackageCheckIcon className="size-4 text-emerald-500" />
          ) : (
            <TruckIcon className="text-muted-foreground size-4" />
          )}
          {unlocked ? (
            <span className="text-emerald-600 dark:text-emerald-400">
              Complimentary express shipping unlocked
            </span>
          ) : (
            <span>
              Add{" "}
              <span className="font-mono font-semibold tabular-nums">
                {currency}
                {remaining}
              </span>{" "}
              for free express shipping
            </span>
          )}
        </span>
        <span className="text-muted-foreground font-mono tabular-nums">{pct}%</span>
      </div>

      {/* Parcel Track + Milestone Nodes */}
      <div className="relative mt-4 mb-5">
        <div className="bg-muted shadow-[inset_0_2px_5px_rgb(15_23_42/0.12),0_1px_0_rgb(255_255_255/0.25)] relative h-2.5 overflow-hidden rounded-full">
          <motion.div
            animate={{ width: `${pct}%` }}
            className={cn(
              "h-full rounded-full transition-colors duration-300",
              unlocked
                ? "bg-emerald-500"
                : "bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-400"
            )}
            initial={false}
            transition={
              reduceMotion
                ? { duration: 0.05 }
                : { damping: 26, stiffness: 260, type: "spring" }
            }
          />
        </div>

        {/* Milestone ticks */}
        {stops.map((stop) => {
          const leftPct = Math.min(100, Math.round((stop.amount / threshold) * 100));
          const reached = subtotal >= stop.amount;
          return (
            <div
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
              key={stop.label}
              style={{ left: `${leftPct}%` }}
            >
              <span
                className={cn(
                  "grid size-4 place-items-center rounded-full border-2 transition-colors",
                  reached
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : "border-border bg-background text-muted-foreground"
                )}
              >
                {reached && <CheckIcon className="size-2.5 stroke-[3]" />}
              </span>
              <span
                className={cn(
                  "text-muted-foreground absolute top-5 whitespace-nowrap font-mono text-[9px]",
                  leftPct >= 90
                    ? "right-0 translate-x-0"
                    : leftPct <= 10
                      ? "left-0 translate-x-0"
                      : "left-1/2 -translate-x-1/2"
                )}
              >
                {stop.label}
              </span>
            </div>
          );
        })}

        {/* Riding courier marker */}
        {!unlocked && pct > 3 && pct < 96 && (
          <motion.span
            animate={{ left: `${pct}%` }}
            aria-hidden="true"
            className="bg-background absolute top-1/2 grid size-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
            initial={false}
            transition={
              reduceMotion
                ? { duration: 0.05 }
                : { damping: 26, stiffness: 260, type: "spring" }
            }
          >
            <TruckIcon className="size-2.5 text-blue-600 dark:text-blue-400" />
          </motion.span>
        )}
      </div>
    </div>
  );
};
