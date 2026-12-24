"use client";

import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
  useVelocity,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface SlotReelProps {
  className?: string;
  /** Called when all reels stop, with the winning symbol index of each reel. */
  onResult?: (indices: number[]) => void;
  reels?: number;
  spinLabel?: string;
  symbols: ReactNode[];
}

const ROW = 80;
const CYCLES = 3;

const Reel = ({
  index,
  symbols,
  target,
  spinId,
  onStop,
}: {
  index: number;
  onStop: () => void;
  spinId: number;
  symbols: ReactNode[];
  target: number;
}) => {
  const count = symbols.length;
  const y = useMotionValue(0);
  const current = useRef(0);
  const velocity = useVelocity(y);
  const blurAmount = useTransform(velocity, (v) => Math.min(7, Math.abs(v) / 450));
  const filter = useMotionTemplate`blur(${blurAmount}px)`;

  const latest = useRef({ index, onStop, target });

  useEffect(() => {
    latest.current = { index, onStop, target };
  });

  useEffect(() => {
    if (spinId === 0) {
      return;
    }
    const { index: position, onStop: done, target: stopAt } = latest.current;
    const travel = CYCLES * count + ((stopAt - current.current + count) % count);
    const controls = animate(y, -(current.current + travel) * ROW, {
      duration: 1.5 + position * 0.4,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        current.current = stopAt;
        y.set(-stopAt * ROW);
        done();
      },
    });
    return () => controls.stop();
  }, [count, spinId, y]);

  return (
    <div className="bg-card relative overflow-hidden rounded-xl border shadow-[inset_0_2px_8px_rgb(0_0_0/0.18)]" style={{ height: ROW, width: ROW }}>
      <motion.div style={{ filter, y }}>
        {Array.from({ length: (CYCLES + 2) * count }, (_, i) => (
          <div className="flex items-center justify-center" key={i} style={{ height: ROW }}>
            {symbols[i % count]}
          </div>
        ))}
      </motion.div>
      <span className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b from-black/25 via-transparent to-black/25" />
    </div>
  );
};

/** A slot machine. Reels spin with motion blur and stop one after another. */
export const SlotReel = ({
  className,
  onResult,
  reels = 3,
  spinLabel = "Spin",
  symbols,
}: SlotReelProps) => {
  const [spinId, setSpinId] = useState(0);
  const [targets, setTargets] = useState(() => Array.from({ length: reels }, () => 0));
  const [spinning, setSpinning] = useState(false);
  const stopped = useRef(0);
  const latest = useRef(targets);

  const spin = () => {
    if (spinning) {
      return;
    }
    const next = Array.from({ length: reels }, () => Math.floor(Math.random() * symbols.length));
    latest.current = next;
    stopped.current = 0;
    setTargets(next);
    setSpinning(true);
    setSpinId((id) => id + 1);
  };

  const handleStop = () => {
    stopped.current += 1;
    if (stopped.current === reels) {
      setSpinning(false);
      onResult?.(latest.current);
    }
  };

  return (
    <div className={cn("flex flex-col items-center gap-5", className)}>
      <div className="flex gap-2 rounded-3xl border-2 border-zinc-800 bg-gradient-to-b from-zinc-600 to-zinc-950 p-3 shadow-[inset_0_1px_2px_#fff5,0_10px_24px_-8px_#0005]">
        {targets.map((target, index) => (
          <Reel
            index={index}
            key={index}
            onStop={handleStop}
            spinId={spinId}
            symbols={symbols}
            target={target}
          />
        ))}
      </div>
      <button
        className="h-11 cursor-pointer rounded-full bg-blue-600 px-8 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_8px_20px_-6px_rgb(37_99_235/0.55)] outline-none transition-colors hover:bg-blue-500 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={spinning}
        onClick={spin}
        type="button"
      >
        {spinning ? "Spinning" : spinLabel}
      </button>
    </div>
  );
};
