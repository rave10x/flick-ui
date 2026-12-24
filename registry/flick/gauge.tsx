"use client";

import { motion, useSpring, useTransform } from "motion/react";

import { cn } from "@/lib/utils";

export interface GaugeProps {
  className?: string;
  label?: string;
  max?: number;
  min?: number;
  unit?: string;
  value: number;
  /** Switch the arc to red above this value. */
  warnAt?: number;
}

const CX = 70;
const CY = 70;
const R = 56;
const TICKS = Array.from({ length: 11 }, (_, i) => {
  const angle = Math.PI + (i / 10) * Math.PI;
  const inner = i % 5 === 0 ? 42 : 46;
  // Rounded so server and browser render identical attributes.
  const round = (value: number) => Math.round(value * 100) / 100;
  return {
    x1: round(CX + Math.cos(angle) * inner),
    x2: round(CX + Math.cos(angle) * 50),
    y1: round(CY + Math.sin(angle) * inner),
    y2: round(CY + Math.sin(angle) * 50),
  };
});

/** A half-circle gauge with a sprung needle. */
export const Gauge = ({
  className,
  label = "Load",
  max = 100,
  min = 0,
  unit = "%",
  value,
  warnAt = 85,
}: GaugeProps) => {
  const ratio = Math.min(1, Math.max(0, (value - min) / (max - min)));
  const spring = useSpring(ratio, { damping: 18, mass: 0.9, stiffness: 120 });
  const angle = useTransform(spring, (r) => r * 180 - 90);
  const warn = value >= warnAt;

  return (
    <div
      aria-label={`${label}: ${value}${unit}`}
      className={cn("relative w-56", className)}
      role="img"
    >
      <svg className="w-full" viewBox="0 0 140 84">
        <path
          className="stroke-border"
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
          fill="none"
          strokeLinecap="round"
          strokeWidth="11"
        />
        <motion.path
          className={cn("transition-colors duration-300", warn ? "stroke-red-500" : "stroke-blue-500")}
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
          fill="none"
          strokeLinecap="round"
          strokeWidth="11"
          style={{ pathLength: spring }}
        />
        {TICKS.map((tick, index) => (
          <line
            className="stroke-muted-foreground/70"
            key={index}
            strokeLinecap="round"
            strokeWidth={index % 5 === 0 ? 2.5 : 1}
            {...tick}
          />
        ))}
        <motion.g style={{ originX: 0.5, originY: 1, rotate: angle }}>
          <line
            className="stroke-foreground drop-shadow-xs"
            strokeLinecap="round"
            strokeWidth="2.5"
            x1={CX}
            x2={CX}
            y1={CY}
            y2={CY - 40}
          />
        </motion.g>
        <circle className="fill-foreground drop-shadow-md" cx={CX} cy={CY} r="5" />
        <circle className="fill-background" cx={CX} cy={CY} r="2" />
      </svg>
      <div className="-mt-1 text-center">
        <p className="font-mono text-3xl font-medium tabular-nums">
          {Math.round(value)}
          <span className="text-muted-foreground ml-0.5 text-base font-normal">{unit}</span>
        </p>
        <p className="text-muted-foreground text-xs">{label}</p>
      </div>
    </div>
  );
};
