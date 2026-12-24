"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface SwipeDeckProps {
  className?: string;
  items: ReactNode[];
  /** Called after a card leaves. direction is -1 (left) or 1 (right). */
  onSwipe?: (index: number, direction: -1 | 1) => void;
}

const VISIBLE = 3;
const FLING_DISTANCE = 140;
const FLING_VELOCITY = 600;

interface Fling {
  direction: -1 | 1;
  nonce: number;
}

const TopCard = ({
  children,
  fling,
  onDismiss,
}: {
  children: ReactNode;
  fling: Fling | null;
  onDismiss: (direction: -1 | 1) => void;
}) => {
  const x = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const rotate = useTransform(x, [-240, 0, 240], [-12, 0, 12]);
  const stamp = useTransform(x, [-120, -30, 30, 120], [1, 0, 0, 1]);

  const dismiss = useCallback(
    async (direction: -1 | 1) => {
      await animate(x, direction * 520, {
        duration: reduceMotion ? 0.01 : 0.28,
        ease: [0.32, 0.72, 0, 1],
      });
      onDismiss(direction);
    },
    [onDismiss, reduceMotion, x]
  );

  useEffect(() => {
    if (fling) {
      dismiss(fling.direction);
    }
    // Only react to a new nonce.
  }, [fling?.nonce]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <motion.div
      className="absolute inset-0 cursor-grab touch-none active:cursor-grabbing"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={(_, info) => {
        if (
          Math.abs(info.offset.x) > FLING_DISTANCE ||
          Math.abs(info.velocity.x) > FLING_VELOCITY
        ) {
          dismiss(info.offset.x < 0 ? -1 : 1);
        } else {
          animate(x, 0, { damping: 22, stiffness: 320, type: "spring" });
        }
      }}
      style={{ rotate, x }}
    >
      {children}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] ring-2 ring-blue-500"
        style={{ opacity: stamp }}
      />
    </motion.div>
  );
};

/** A stack of cards. Drag the top one away, or use the arrow keys. */
export const SwipeDeck = ({ className, items, onSwipe }: SwipeDeckProps) => {
  const [index, setIndex] = useState(0);
  const [fling, setFling] = useState<Fling | null>(null);
  const count = items.length;

  const handleDismiss = useCallback(
    (direction: -1 | 1) => {
      onSwipe?.(index % count, direction);
      setIndex((current) => current + 1);
    },
    [count, index, onSwipe]
  );

  return (
    <div
      aria-label="Card deck. Use left and right arrow keys to swipe."
      className={cn(
        "relative h-64 w-full max-w-xs rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
        className
      )}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          setFling({
            direction: event.key === "ArrowLeft" ? -1 : 1,
            nonce: Date.now(),
          });
        }
      }}
      role="group"
      tabIndex={0}
    >
      {Array.from({ length: Math.min(VISIBLE, count) }, (_, depth) => depth)
        .reverse()
        .map((depth) => {
          const key = index + depth;
          const card = (
            <div className="bg-card text-card-foreground size-full overflow-hidden rounded-3xl border shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]">
              {items[key % count]}
            </div>
          );
          if (depth === 0) {
            return (
              <TopCard fling={fling} key={key} onDismiss={handleDismiss}>
                {card}
              </TopCard>
            );
          }
          return (
            <motion.div
              animate={{
                opacity: 1 - depth * 0.18,
                scale: 1 - depth * 0.06,
                y: depth * 14,
              }}
              className="pointer-events-none absolute inset-0"
              initial={false}
              key={key}
              transition={{ damping: 26, stiffness: 300, type: "spring" }}
            >
              {card}
            </motion.div>
          );
        })}
    </div>
  );
};
