"use client";

import { LockIcon, LockOpenIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react";

import { cn } from "@/lib/utils";

export interface CombinationLockProps {
  className?: string;
  /** The code that opens the lock, e.g. "4273". */
  code: string;
  onUnlock?: () => void;
}

const ROW = 40;
const SPRING = { damping: 26, stiffness: 340, type: "spring" } as const;
const mod = (n: number) => ((n % 10) + 10) % 10;

const Wheel = ({
  disabled,
  index,
  onChange,
  position,
  unlocked,
}: {
  disabled: boolean;
  index: number;
  onChange: (position: number) => void;
  position: number;
  unlocked: boolean;
}) => {
  const drag = useRef<{ position: number; y: number } | null>(null);
  const nudge = (event: ReactKeyboardEvent) => {
    if (disabled) {
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      onChange(position + 1);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      onChange(position - 1);
    }
  };
  const track = (event: ReactPointerEvent) => {
    if (!drag.current || disabled) {
      return;
    }
    onChange(drag.current.position + Math.round((drag.current.y - event.clientY) / ROW));
  };

  return (
    <div
      aria-label={`Digit ${index + 1}`}
      aria-valuemax={9}
      aria-valuemin={0}
      aria-valuenow={mod(position)}
      className={cn(
        "relative w-12 cursor-ns-resize touch-none overflow-hidden rounded-xl border bg-zinc-900 text-zinc-50 shadow-[inset_0_2px_8px_rgb(0_0_0/0.75)] transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-blue-500",
        unlocked ? "border-emerald-500/40" : "border-white/10"
      )}
      onKeyDown={nudge}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { position, y: event.clientY };
      }}
      onPointerMove={track}
      onPointerUp={() => {
        drag.current = null;
      }}
      role="spinbutton"
      style={{ height: ROW * 3 }}
      tabIndex={0}
    >
      {/* Center aperture highlight */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 border-y transition-colors",
          unlocked
            ? "border-emerald-400/35 bg-emerald-500/10"
            : "border-amber-300/30 bg-amber-300/10"
        )}
        style={{ height: ROW }}
      />

      {/* Knurled side ticks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-2 left-0.5 z-10 flex flex-col justify-between opacity-25"
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <span className="h-px w-1 bg-white" key={i} />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-2 right-0.5 z-10 flex flex-col justify-between opacity-25"
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <span className="h-px w-1 bg-white" key={i} />
        ))}
      </div>

      {[-2, -1, 0, 1, 2].map((offset) => {
        const slot = position + offset;
        return (
          <motion.span
            animate={{ opacity: offset === 0 ? 1 : 0.25, y: offset * ROW + ROW }}
            className="absolute inset-x-0 top-0 flex items-center justify-center font-mono text-2xl font-medium tabular-nums"
            initial={false}
            key={slot}
            style={{ height: ROW }}
            transition={SPRING}
          >
            {mod(slot)}
          </motion.span>
        );
      })}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-zinc-950/90 to-transparent" />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-zinc-950/90 to-transparent" />
    </div>
  );
};

/** A combination lock. Drag or arrow-key each wheel to the code and it opens. */
export const CombinationLock = ({
  className,
  code,
  onUnlock,
}: CombinationLockProps) => {
  const [positions, setPositions] = useState(() => Array.from(code, () => 0));
  const unlocked = positions.map(mod).join("") === code;
  const wasUnlocked = useRef(false);

  const change = (index: number, position: number) => {
    const next = positions.map((value, i) => (i === index ? position : value));
    setPositions(next);
    const open = next.map(mod).join("") === code;
    if (open && !wasUnlocked.current) {
      onUnlock?.();
    }
    wasUnlocked.current = open;
  };

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <motion.div
        animate={{ scale: unlocked ? [1, 1.18, 1] : 1, y: unlocked ? -3 : 0 }}
        className={cn(
          "flex size-14 items-center justify-center rounded-full border transition-colors duration-300",
          unlocked
            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 shadow-[0_0_20px_rgba(16,185,129,0.25)] dark:text-emerald-400"
            : "bg-card text-muted-foreground"
        )}
        transition={SPRING}
      >
        <AnimatePresence initial={false} mode="wait">
          {unlocked ? (
            <motion.span
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              initial={{ opacity: 0, rotate: -15, scale: 0.7 }}
              key="open"
              transition={SPRING}
            >
              <LockOpenIcon className="size-6" />
            </motion.span>
          ) : (
            <motion.span
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              initial={{ opacity: 0, scale: 0.7 }}
              key="closed"
              transition={{ duration: 0.15 }}
            >
              <LockIcon className="size-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="bg-gradient-to-b from-zinc-600 via-zinc-800 to-zinc-950 flex gap-1.5 rounded-2xl border border-zinc-700 p-3 shadow-[inset_0_1px_0_#aaa,0_8px_15px_-5px_#0006]">
        {positions.map((position, index) => (
          <Wheel
            disabled={false}
            index={index}
            key={index}
            onChange={(next) => change(index, next)}
            position={position}
            unlocked={unlocked}
          />
        ))}
      </div>

      <span
        aria-live="polite"
        className={cn(
          "font-mono text-[11px] tracking-wider uppercase transition-colors",
          unlocked
            ? "font-semibold text-emerald-600 dark:text-emerald-400"
            : "text-muted-foreground"
        )}
      >
        {unlocked ? "Unlocked" : "Drag or use arrow keys"}
      </span>
    </div>
  );
};
