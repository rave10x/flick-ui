"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export interface HotspotItem {
  detail: string;
  id: string;
  label: string;
  meta?: string;
  /** Horizontal position in percent (0-100). */
  x: number;
  /** Vertical position in percent (0-100). */
  y: number;
}

export interface HotspotImageProps {
  alt: string;
  className?: string;
  defaultActive?: string;
  markerClassName?: string;
  spots: HotspotItem[];
  src: string;
}

const SPRING = { damping: 24, stiffness: 320, type: "spring" } as const;

/** An interactive product image with numbered hardware pins that reveal technical callouts. */
export const HotspotImage = ({
  alt,
  className,
  defaultActive,
  markerClassName = "bg-blue-600 text-white",
  spots,
  src,
}: HotspotImageProps) => {
  const [activeId, setActiveId] = useState<string>(defaultActive ?? spots[0]?.id ?? "");
  const reduceMotion = useReducedMotion() ?? false;
  const active = spots.find((spot) => spot.id === activeId) ?? spots[0];

  return (
    <div className={cn("bg-card relative overflow-hidden rounded-2xl border shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]", className)}>
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={alt} className="block size-full object-cover select-none" draggable={false} src={src} />

        {spots.map((spot, index) => {
          const isActive = spot.id === active?.id;
          return (
            <button
              aria-label={`Inspect ${spot.label}`}
              aria-pressed={isActive}
              className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer outline-none"
              key={spot.id}
              onClick={() => setActiveId(spot.id)}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              type="button"
            >
              {isActive && !reduceMotion && (
                <motion.span
                  aria-hidden="true"
                  className={cn("absolute -inset-1.5 rounded-full opacity-35", markerClassName)}
                  layoutId="hotspot-pulse"
                  transition={SPRING}
                />
              )}
              <span
                className={cn(
                  "relative grid size-7 place-items-center rounded-full ring-4 ring-black/15 border border-white/90 font-mono text-xs font-semibold shadow-md transition-transform duration-200 group-hover:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-ring sm:size-8",
                  isActive ? markerClassName : "bg-background/90 text-foreground backdrop-blur-sm"
                )}
              >
                {index + 1}
              </span>
            </button>
          );
        })}
      </div>

      {active && (
        <div className="bg-card/95 border-t px-4 py-3.5 sm:px-5 sm:py-4">
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              key={active.id}
              transition={{ duration: 0.18 }}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={cn("inline-flex size-5 items-center justify-center rounded-full font-mono text-[11px] font-semibold", markerClassName)}>
                    {spots.findIndex((s) => s.id === active.id) + 1}
                  </span>
                  <p className="font-semibold tracking-tight">{active.label}</p>
                  {active.meta && (
                    <span className="text-muted-foreground font-mono text-xs">{active.meta}</span>
                  )}
                </div>
                <p className="text-muted-foreground mt-1 text-sm text-pretty">{active.detail}</p>
              </div>
              <div className="mt-2 flex shrink-0 items-center gap-1 sm:mt-0">
                {spots.map((spot, idx) => (
                  <button
                    aria-label={`Select pin ${idx + 1}: ${spot.label}`}
                    className={cn(
                      "h-1.5 cursor-pointer rounded-full transition-all",
                      spot.id === active.id ? cn("w-5", markerClassName) : "bg-border hover:bg-muted-foreground/50 w-2"
                    )}
                    key={spot.id}
                    onClick={() => setActiveId(spot.id)}
                    type="button"
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
