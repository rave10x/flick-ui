"use client";

import { LockIcon, LockOpenIcon } from "lucide-react";
import { motion } from "motion/react";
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
}: {
  disabled: boolean;
  index: number;
  onChange: (position: number) => void;
  position: number;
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
      className="relative w-12 cursor-ns-resize touch-none overflow-hidden rounded-lg bg-zinc-900 text-zinc-50 shadow-[inset_0_2px_6px_rgb(0_0_0/0.6)] outline-none select-none focus-visible:ring-2 focus-visible:ring-blue-500"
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
      {[-2, -1, 0, 1, 2].map((offset) => {
        const slot = position + offset;
        return (
          <motion.span
            animate={{ opacity: offset === 0 ? 1 : 0.28, y: offset * ROW + ROW }}
            className="absolute inset-x-0 top-0 flex items-center justify-center font-mono text-2xl font-medium"
            initial={false}
            key={slot}
            style={{ height: ROW }}
            transition={SPRING}
          >
            {mod(slot)}
          </motion.span>
        );
      })}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-zinc-900 to-transparent" />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-zinc-900 to-transparent" />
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
    <div className={cn("flex flex-col items-center gap-5", className)}>
      <motion.div
        animate={{ scale: unlocked ? [1, 1.25, 1] : 1, y: unlocked ? -4 : 0 }}
        className={cn(
          "flex size-14 items-center justify-center rounded-full border transition-colors duration-300",
          unlocked
            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
            : "bg-card text-muted-foreground"
        )}
        transition={{ duration: 0.4 }}
      >
        {unlocked ? <LockOpenIcon className="size-6" /> : <LockIcon className="size-6" />}
      </motion.div>
      <div className="flex gap-2">
        {positions.map((position, index) => (
          <Wheel
            disabled={unlocked}
            index={index}
            key={index}
            onChange={(next) => change(index, next)}
            position={position}
          />
        ))}
      </div>
      <p aria-live="polite" className="text-muted-foreground text-sm">
        {unlocked ? "Unlocked" : "Drag the wheels or use the arrow keys"}
      </p>
    </div>
  );
};
