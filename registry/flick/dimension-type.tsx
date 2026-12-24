"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface DimensionTypeProps {
  children: ReactNode;
  className?: string;
  /** Optional custom callout label (defaults to live pixel width). */
  label?: string;
}

/**
 * Architectural dimension typography.
 * Reveals live width callout lines and corner registration ticks on hover.
 */
export const DimensionType = ({ children, className, label }: DimensionTypeProps) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [widthPx, setWidthPx] = useState<number>(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setWidthPx(Math.round(el.getBoundingClientRect().width));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <span
      className={cn("relative inline-block px-1.5 py-0.5", className)}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      ref={ref}
    >
      {/* Top dimension callout */}
      <motion.span
        animate={{ opacity: active ? 1 : 0, y: active ? 0 : 4 }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-5 inset-x-0 flex items-center gap-1.5 font-mono text-[10px] text-blue-500"
        initial={false}
        transition={{ duration: reduceMotion ? 0.01 : 0.18 }}
      >
        <span className="h-2 w-0.5 bg-blue-500" />
        <span className="h-px flex-1 bg-blue-500/60" />
        <span className="shrink-0 rounded bg-blue-600 px-1.5 py-0.5 text-white">{label ?? `${widthPx}px`}</span>
        <span className="h-px flex-1 bg-blue-500/60" />
        <span className="h-2 w-0.5 bg-blue-500" />
      </motion.span>

      {/* Baseline hairline */}
      <motion.span
        animate={{ opacity: active ? 1 : 0, scaleX: active ? 1 : 0.85 }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-center bg-blue-500/75"
        initial={false}
        transition={{ duration: reduceMotion ? 0.01 : 0.2 }}
      />

      <span className="relative">{children}</span>
    </span>
  );
};
