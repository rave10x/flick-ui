"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import type { ClipboardEvent, KeyboardEvent, PointerEvent, WheelEvent } from "react";

import { cn } from "@/lib/utils";

export interface TumblerPinProps {
  /** Number of digit tumblers. */
  length?: number;
  /** Controlled PIN string. */
  value?: string;
  /** Fired whenever the PIN changes. */
  onValueChange?: (value: string) => void;
  /** Fired when all tumblers are filled. */
  onComplete?: (value: string) => void;
  className?: string;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Mechanical OTP / PIN tumbler input.
 * Type, paste, scroll-wheel spin, or drag any digit wheel vertically to dial.
 */
export const TumblerPin = ({
  className,
  length = 4,
  onComplete,
  onValueChange,
  value,
}: TumblerPinProps) => {
  const reduceMotion = useReducedMotion();
  const [internal, setInternal] = useState<string[]>(() => Array(length).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const dragRef = useRef<{ index: number; startY: number; startDigit: number } | null>(null);

  const chars = value
    ? Array.from({ length }, (_, i) => value[i] ?? "")
    : internal;

  const commit = (next: string[]) => {
    if (value === undefined) setInternal(next);
    const joined = next.join("");
    onValueChange?.(joined);
    if (next.every((c) => /^\d$/.test(c))) {
      onComplete?.(joined);
    }
  };

  const setDigit = (index: number, digit: number) => {
    const wrapped = ((digit % 10) + 10) % 10;
    const next = [...chars];
    next[index] = String(wrapped);
    commit(next);
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (/^\d$/.test(e.key)) {
      e.preventDefault();
      const next = [...chars];
      next[index] = e.key;
      commit(next);
      if (index < length - 1) inputRefs.current[index + 1]?.focus();
      return;
    }

    if (e.key === "Backspace") {
      e.preventDefault();
      const next = [...chars];
      if (next[index]) {
        next[index] = "";
        commit(next);
      } else if (index > 0) {
        next[index - 1] = "";
        commit(next);
        inputRefs.current[index - 1]?.focus();
      }
      return;
    }

    if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const curr = chars[index] ? Number(chars[index]) : 0;
      setDigit(index, curr + 1);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const curr = chars[index] ? Number(chars[index]) : 0;
      setDigit(index, curr - 1);
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    const next = Array.from({ length }, (_, i) => pasted[i] ?? chars[i] ?? "");
    commit(next);
    const focusIdx = Math.min(pasted.length, length - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleWheel = (index: number, e: WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const curr = chars[index] ? Number(chars[index]) : 0;
    setDigit(index, curr + (e.deltaY < 0 ? 1 : -1));
  };

  const handlePointerDown = (index: number, e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      index,
      startDigit: chars[index] ? Number(chars[index]) : 0,
      startY: e.clientY,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const deltaSteps = Math.round((dragRef.current.startY - e.clientY) / 14);
    setDigit(dragRef.current.index, dragRef.current.startDigit + deltaSteps);
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div
      aria-label="Mechanical PIN input"
      className={cn("inline-flex items-center gap-2.5", className)}
      role="group"
    >
      {chars.map((char, index) => {
        const numeric = char === "" ? null : Number(char);
        return (
          <div
            className="bg-card relative h-16 w-11 sm:w-12 cursor-ns-resize select-none overflow-hidden rounded-xl border shadow-[inset_0_2px_5px_rgb(15_23_42/0.12),0_1px_0_rgb(255_255_255/0.25)] focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/25"
            key={index}
            onPointerCancel={handlePointerUp}
            onPointerDown={(e) => handlePointerDown(index, e)}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onWheel={(e) => handleWheel(index, e)}
          >
            {/* Top/bottom cylindrical shading */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/15 via-transparent to-black/15 dark:from-black/40 dark:to-black/40"
            />

            {/* Hidden accessible input */}
            <input
              aria-label={`Digit ${index + 1}`}
              className="absolute inset-0 z-20 h-full w-full cursor-ns-resize bg-transparent text-center font-mono text-transparent caret-transparent outline-none"
              inputMode="numeric"
              maxLength={1}
              onChange={() => {}}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              value={char}
            />

            {/* Animated digit drum */}
            {numeric === null ? (
              <div className="text-muted-foreground/40 flex h-full w-full items-center justify-center font-mono text-lg">
                ·
              </div>
            ) : (
              <motion.div
                animate={{ y: `${-numeric * 10}%` }}
                className="flex h-[1000%] w-full flex-col"
                initial={false}
                transition={
                  reduceMotion
                    ? { duration: 0.01 }
                    : { damping: 24, mass: 0.65, stiffness: 300, type: "spring" }
                }
              >
                {DIGITS.map((d) => (
                  <span
                    className="text-foreground flex h-[10%] w-full items-center justify-center font-mono text-xl font-semibold tabular-nums"
                    key={d}
                  >
                    {d}
                  </span>
                ))}
              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
};
