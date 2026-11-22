"use client";

import { AnimatePresence, motion } from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

export interface OtpInputProps {
  className?: string;
  length?: number;
  onComplete?: (code: string) => void;
}

export const OtpInput = ({
  className,
  length = 6,
  onComplete,
}: OtpInputProps) => {
  const [digits, setDigits] = React.useState<string[]>(() =>
    Array.from({ length }, () => "")
  );
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);

  const update = (next: string[]) => {
    setDigits(next);
    if (next.every(Boolean)) {
      onComplete?.(next.join(""));
    }
  };

  const handleChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = digit;
    update(next);
    if (digit && index < length - 1) {
      refs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
    if (event.key === "ArrowLeft" && index > 0) {
      refs.current[index - 1]?.focus();
    }
    if (event.key === "ArrowRight" && index < length - 1) {
      refs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) {
      return;
    }
    const next = Array.from({ length }, (_, i) => pasted[i] ?? "");
    update(next);
    refs.current[Math.min(pasted.length, length - 1)]?.focus();
  };

  return (
    <div className={cn("flex gap-2", className)}>
      {digits.map((digit, index) => (
        <div className="relative" key={index}>
          <input
            aria-label={`Digit ${index + 1}`}
            autoComplete={index === 0 ? "one-time-code" : "off"}
            className="bg-background border-input focus:border-foreground focus:ring-foreground/20 size-12 rounded-xl border text-center text-lg font-semibold text-transparent caret-transparent outline-none transition-all focus:ring-4"
            inputMode="numeric"
            maxLength={1}
            onChange={(event) => handleChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={handlePaste}
            ref={(node) => {
              refs.current[index] = node;
            }}
            value={digit}
          />
          <AnimatePresence>
            {digit && (
              <motion.span
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center text-lg font-semibold"
                exit={{ opacity: 0, scale: 0.6 }}
                initial={{ opacity: 0, scale: 0.5, y: 8 }}
                transition={{ damping: 18, stiffness: 420, type: "spring" }}
              >
                {digit}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};
