"use client";

import { useRef, useState } from "react";
import type { PointerEvent } from "react";

import { cn } from "@/lib/utils";

export interface VernierScrubberProps {
  /** Initial value when uncontrolled. */
  defaultValue?: number;
  /** Label shown above the scrubber. */
  label?: string;
  max?: number;
  min?: number;
  /** Fired whenever the scrubbed value changes. */
  onValueChange?: (value: number) => void;
  /** Unit suffix (e.g. "mm", "px", "Hz"). */
  unit?: string;
  className?: string;
}

type Gear = 1 | 0.1 | 0.01;

/**
 * Vernier caliper precision scrubber.
 * Drag horizontally to scrub; drag vertically away from the track to shift into 0.1x or 0.01x precision.
 */
export const VernierScrubber = ({
  className,
  defaultValue = 24.5,
  label = "Aperture offset",
  max = 100,
  min = 0,
  onValueChange,
  unit = "mm",
}: VernierScrubberProps) => {
  const [value, setValue] = useState(defaultValue);
  const [gear, setGear] = useState<Gear>(1);
  const [dragging, setDragging] = useState(false);

  const dragRef = useRef<{
    anchorX: number;
    anchorY: number;
    anchorVal: number;
    gear: Gear;
  } | null>(null);

  const clamp = (v: number) => Math.min(max, Math.max(min, Number(v.toFixed(2))));

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragRef.current = {
      anchorVal: value,
      anchorX: e.clientX,
      anchorY: e.clientY,
      gear: 1,
    };
    setGear(1);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dy = Math.abs(e.clientY - dragRef.current.anchorY);
    const nextGear: Gear = dy > 80 ? 0.01 : dy > 36 ? 0.1 : 1;

    if (nextGear !== dragRef.current.gear) {
      // Re-anchor smoothly on gear shift so the value never jumps
      dragRef.current.anchorVal = value;
      dragRef.current.anchorX = e.clientX;
      dragRef.current.gear = nextGear;
      setGear(nextGear);
    }

    const dx = e.clientX - dragRef.current.anchorX;
    const stepPerPx = ((max - min) / 220) * nextGear;
    const next = clamp(dragRef.current.anchorVal + dx * stepPerPx);
    setValue(next);
    onValueChange?.(next);
  };

  const handlePointerUp = () => {
    dragRef.current = null;
    setDragging(false);
    setGear(1);
  };

  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div
      className={cn(
        "bg-card w-full max-w-sm select-none rounded-2xl border p-5 shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]",
        className
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-muted-foreground font-mono text-[11px] uppercase tracking-wider">
          {label}
        </span>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-md border px-1.5 py-0.5 font-mono text-[10px] transition-colors",
              gear === 0.01
                ? "border-blue-500/60 bg-blue-500/15 text-blue-400"
                : gear === 0.1
                  ? "border-amber-500/60 bg-amber-500/15 text-amber-400"
                  : "text-muted-foreground"
            )}
          >
            {gear}× gear
          </span>
          <span className="text-foreground font-mono text-sm font-semibold tabular-nums">
            {value.toFixed(2)} {unit}
          </span>
        </div>
      </div>

      {/* Scrubbing track */}
      <div
        aria-label={label}
        aria-valuemax={max}
        aria-valuemin={min}
        aria-valuenow={value}
        className={cn(
          "bg-muted shadow-[inset_0_2px_5px_rgb(15_23_42/0.12),0_1px_0_rgb(255_255_255/0.25)] relative h-12 cursor-ew-resize overflow-hidden rounded-xl border transition-colors",
          dragging && "border-blue-500/60"
        )}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 0.1 : 1;
          if (e.key === "ArrowRight") {
            const next = clamp(value + step);
            setValue(next);
            onValueChange?.(next);
          } else if (e.key === "ArrowLeft") {
            const next = clamp(value - step);
            setValue(next);
            onValueChange?.(next);
          }
        }}
        onPointerCancel={handlePointerUp}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        role="slider"
        tabIndex={0}
      >
        {/* Active fill */}
        <div
          className="absolute inset-y-0 left-0 bg-blue-600/15"
          style={{ width: `${pct}%` }}
        />

        {/* Caliper tick marks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 bottom-0 flex h-5 items-end justify-between"
        >
          {Array.from({ length: 25 }).map((_, i) => (
            <span
              className={cn(
                "w-px bg-foreground/25",
                i % 6 === 0 ? "h-4 bg-foreground/45" : i % 2 === 0 ? "h-2.5" : "h-1.5"
              )}
              key={i}
            />
          ))}
        </div>

        {/* Needle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.8)]"
          style={{ left: `${pct}%` }}
        />
      </div>

      <p className="text-muted-foreground mt-2 font-mono text-[10px]">
        Drag horizontally · Pull down while dragging for 0.1× / 0.01× precision
      </p>
    </div>
  );
};
