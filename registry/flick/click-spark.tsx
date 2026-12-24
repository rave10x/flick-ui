"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";
import type { ReactNode } from "react";

export interface ClickSparkProps {
  children: ReactNode;
  className?: string;
  color?: string;
  /** Number of rays per click. */
  count?: number;
  /** Seconds the burst lasts. */
  duration?: number;
  /** How far the rays fly, in pixels. */
  radius?: number;
}

interface Spark {
  id: number;
  x: number;
  y: number;
}

/** Wrap anything. Every click throws a small burst of sparks from the pointer. */
export const ClickSpark = ({
  children,
  className,
  color = "#38bdf8",
  count = 8,
  duration = 0.5,
  radius = 26,
}: ClickSparkProps) => {
  const [sparks, setSparks] = useState<Spark[]>([]);
  const next = useRef(0);

  return (
    <div
      className={`relative ${className ?? ""}`}
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const id = next.current;
        next.current += 1;
        setSparks((current) => [
          ...current,
          { id, x: event.clientX - rect.left, y: event.clientY - rect.top },
        ]);
      }}
    >
      {children}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {sparks.map((spark) => (
          <span className="absolute" key={spark.id} style={{ left: spark.x, top: spark.y }}>
            {Array.from({ length: count }, (_, index) => (
              <span
                className="absolute top-0 left-0 block h-0.5 w-3 origin-left"
                key={index}
                style={{ transform: `rotate(${(360 / count) * index}deg)` }}
              >
                <motion.span
                  animate={{ opacity: 0, scaleX: 0.3, x: radius * (index % 2 ? 0.7 : 1) }}
                  className="block h-full w-full origin-left rounded-full"
                  initial={{ opacity: 1, scaleX: index % 2 ? 0.55 : 1, x: radius * 0.3 }}
                  onAnimationComplete={
                    index === 0
                      ? () => setSparks((current) => current.filter((item) => item.id !== spark.id))
                      : undefined
                  }
                  style={{ backgroundColor: color, boxShadow: `0 0 5px ${color}` }}
                  transition={{ duration, ease: "easeOut" }}
                />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
};
