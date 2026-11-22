"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

export interface CardSwapProps {
  cards: ReactNode[];
  className?: string;
  /** Milliseconds between swaps. */
  interval?: number;
}

const DEPTH = 46;
const SPRING = { damping: 17, stiffness: 120, type: "spring" } as const;

/** A stack of cards in 3D. The front card drops away and slides to the back on a timer. */
export const CardSwap = ({ cards, className, interval = 3200 }: CardSwapProps) => {
  const [order, setOrder] = useState(() => cards.map((_, index) => index));
  const [dropping, setDropping] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) {
      return;
    }
    const drop = setTimeout(() => setDropping(true), interval);
    return () => clearTimeout(drop);
  }, [interval, order, paused]);

  useEffect(() => {
    if (!dropping) {
      return;
    }
    const settle = setTimeout(() => {
      setOrder((current) => [...current.slice(1), current[0]]);
      setDropping(false);
    }, 650);
    return () => clearTimeout(settle);
  }, [dropping]);

  return (
    <div
      className={`relative mx-auto h-80 w-full max-w-md [perspective:1100px] ${className ?? ""}`}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {cards.map((card, index) => {
        const rank = order.indexOf(index);
        const isFront = rank === 0;
        const falling = isFront && dropping;
        return (
          <motion.div
            animate={{
              opacity: 1,
              rotateX: 0,
              scale: 1 - rank * 0.05,
              x: rank * DEPTH,
              y: falling ? 420 : -rank * DEPTH * 0.7,
            }}
            className="bg-card absolute inset-x-8 top-10 h-56 overflow-hidden rounded-2xl border shadow-2xl"
            initial={false}
            key={index}
            style={{ transformStyle: "preserve-3d", zIndex: falling ? 99 : cards.length - rank }}
            transition={falling ? { duration: 0.6, ease: [0.5, 0, 0.9, 0.4] } : SPRING}
          >
            {card}
          </motion.div>
        );
      })}
    </div>
  );
};
