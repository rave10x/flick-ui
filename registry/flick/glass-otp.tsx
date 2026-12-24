"use client";

import { CheckCircleIcon, XCircleIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import type { ClipboardEvent, KeyboardEvent } from "react";

import { cn } from "@/lib/utils";

export interface GlassOtpProps {
  /** Number of glass cells. */
  length?: number;
  /** Expected code for built-in verification (demo or local check). */
  expectedCode?: string;
  /** Custom sync/async verifier. Overrides expectedCode when provided. */
  onVerify?: (code: string) => boolean | Promise<boolean>;
  /** Fired after a successful verification. */
  onSuccess?: (code: string) => void;
  /** Fired after a failed verification. */
  onError?: (code: string) => void;
  /** Reset automatically after an error shake (ms). Set 0 to keep values. */
  autoClearDelayMs?: number;
  className?: string;
}

type Status = "idle" | "success" | "error";

/**
 * Six glass cells for a one-time code.
 * Digits fall in as dots, a right code runs green left-to-right, and a wrong one shakes the row.
 */
export const GlassOtp = ({
  autoClearDelayMs = 650,
  className,
  expectedCode = "424242",
  length = 6,
  onError,
  onSuccess,
  onVerify,
}: GlassOtpProps) => {
  const reduceMotion = useReducedMotion();
  const [digits, setDigits] = useState<string[]>(() => Array(length).fill(""));
  const [status, setStatus] = useState<Status>("idle");
  const [shakeKey, setShakeKey] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const verify = async (code: string) => {
    const ok = onVerify ? await onVerify(code) : code === expectedCode;
    if (ok) {
      setStatus("success");
      onSuccess?.(code);
      return;
    }

    setStatus("error");
    setShakeKey((k) => k + 1);
    onError?.(code);

    if (autoClearDelayMs > 0) {
      window.setTimeout(() => {
        setDigits(Array(length).fill(""));
        setStatus("idle");
        inputRefs.current[0]?.focus();
      }, autoClearDelayMs);
    }
  };

  const commit = (next: string[]) => {
    setDigits(next);
    if (status !== "idle") setStatus("idle");
    if (next.every((d) => /^\d$/.test(d))) {
      void verify(next.join(""));
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (/^\d$/.test(e.key)) {
      e.preventDefault();
      const next = [...digits];
      next[index] = e.key;
      commit(next);
      if (index < length - 1) inputRefs.current[index + 1]?.focus();
      return;
    }

    if (e.key === "Backspace") {
      e.preventDefault();
      const next = [...digits];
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
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    const next = Array.from({ length }, (_, i) => pasted[i] ?? "");
    commit(next);
    const focusIdx = Math.min(pasted.length, length - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  return (
    <div className={cn("inline-flex flex-col items-center gap-3", className)}>
      <motion.div
        animate={
          status === "error" && !reduceMotion
            ? { x: [0, -10, 10, -7, 7, -3, 0] }
            : { x: 0 }
        }
        aria-label="One-time passcode"
        className="flex items-center gap-2 sm:gap-2.5"
        key={shakeKey}
        role="group"
        transition={{ duration: 0.42, ease: "easeInOut" }}
      >
        {digits.map((digit, index) => {
          const filled = digit !== "";
          return (
            <motion.div
              animate={
                status === "success"
                  ? {
                      borderColor: "rgba(16, 185, 129, 0.75)",
                      boxShadow: "0 0 22px -4px rgba(16, 185, 129, 0.55)",
                      y: reduceMotion ? 0 : [0, -4, 0],
                    }
                  : status === "error"
                    ? {
                        borderColor: "rgba(244, 63, 94, 0.75)",
                        boxShadow: "0 0 18px -4px rgba(244, 63, 94, 0.45)",
                      }
                    : {
                        borderColor: filled
                          ? "rgba(96, 165, 250, 0.5)"
                          : "rgba(148, 163, 184, 0.22)",
                        boxShadow: "inset 0 1px 2px #ffffff45, 0 5px 12px -5px rgba(30, 58, 138, 0.25)",
                      }
              }
              className="relative flex h-14 w-11 items-center justify-center overflow-hidden rounded-2xl border bg-gradient-to-br from-white/70 via-blue-100/30 to-indigo-200/35 dark:from-white/15 dark:to-blue-400/10 dark:via-white/5 backdrop-blur-md focus-within:ring-2 focus-within:ring-blue-500/40 sm:h-16 sm:w-12"
              key={index}
              transition={{
                delay: status === "success" && !reduceMotion ? index * 0.05 : 0,
                duration: 0.28,
              }}
            >
              {/* Top glass specular highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-white/85 to-transparent"
              />

              <input
                aria-label={`Passcode digit ${index + 1}`}
                autoComplete={index === 0 ? "one-time-code" : "off"}
                className="absolute inset-0 z-20 h-full w-full cursor-pointer bg-transparent text-center text-transparent caret-transparent outline-none"
                inputMode="numeric"
                maxLength={1}
                onChange={() => {}}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                value={digit}
              />

              <AnimatePresence mode="popLayout">
                {filled && (
                  <motion.span
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className={cn(
                      "pointer-events-none size-3 rounded-full shadow-sm transition-colors",
                      status === "success"
                        ? "bg-emerald-400 shadow-emerald-400/60"
                        : status === "error"
                          ? "bg-rose-400 shadow-rose-400/60"
                          : "bg-foreground"
                    )}
                    exit={{ opacity: 0, scale: 0.4, y: 6 }}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.4, y: -16 }}
                    key={`dot-${index}-${digit}`}
                    transition={
                      reduceMotion
                        ? { duration: 0.01 }
                        : { damping: 18, mass: 0.55, stiffness: 380, type: "spring" }
                    }
                  />
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </motion.div>

      <div aria-live="polite" className="min-h-5 font-mono text-xs">
        {status === "success" && (
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <CheckCircleIcon className="size-3.5" weight="fill" />
            Code verified
          </span>
        )}
        {status === "error" && (
          <span className="inline-flex items-center gap-1.5 text-rose-400">
            <XCircleIcon className="size-3.5" weight="fill" />
            Invalid code — try {expectedCode}
          </span>
        )}
        {status === "idle" && (
          <span className="text-muted-foreground">
            Try <span className="text-foreground">{expectedCode}</span> or any wrong 6-digit code
          </span>
        )}
      </div>
    </div>
  );
};
