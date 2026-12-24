"use client";

import { CheckIcon, FingerprintIcon, Trash2Icon } from "lucide-react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface HoldButtonProps {
  children: ReactNode;
  className?: string;
  /** Label shown briefly after hold completes. */
  confirmedLabel?: string;
  /** Milliseconds the button must be held. */
  duration?: number;
  /** Optional custom icon rendered inside the progress ring. */
  icon?: ReactNode;
  onComplete?: () => void;
  /** Use the red status colour for destructive actions. */
  destructive?: boolean;
  /** Show live percentage readout while holding. */
  showProgress?: boolean;
}

type Phase = "idle" | "holding" | "confirmed";

/** Press and hold to confirm with a liquid wave fill, rising bubbles, and progress ring. */
export const HoldButton = ({
  children,
  className,
  confirmedLabel,
  destructive = false,
  duration = 1200,
  icon,
  onComplete,
  showProgress = true,
}: HoldButtonProps) => {
  const reduceMotion = useReducedMotion();
  const progress = useMotionValue(0);
  const controls = useRef<ReturnType<typeof animate> | null>(null);
  const resetTimer = useRef<number | null>(null);
  const holding = useRef(false);

  const [phase, setPhase] = useState<Phase>("idle");
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const unsubscribe = progress.on("change", (latest) => {
      setPercent(Math.round(latest * 100));
    });
    return () => {
      unsubscribe();
      controls.current?.stop();
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, [progress]);

  const rightInset = useTransform(progress, (p) => `${(1 - p) * 100}%`);
  const sweepClip = useMotionTemplate`inset(0 ${rightInset} 0 0)`;
  const edgeLeft = useTransform(progress, (p) => `${p * 100}%`);
  const edgeOpacity = useTransform(progress, [0, 0.03, 0.97, 1], [0, 1, 1, 0]);

  const RING_R = 9;
  const RING_C = 2 * Math.PI * RING_R;
  const ringOffset = useTransform(progress, (p) => RING_C * (1 - p));

  const start = () => {
    if (holding.current || phase === "confirmed") {
      return;
    }
    holding.current = true;
    setPhase("holding");

    controls.current = animate(progress, 1, {
      duration: reduceMotion ? 0.05 : duration / 1000,
      ease: [0.22, 0.61, 0.36, 1],
      onComplete: () => {
        holding.current = false;
        setPhase("confirmed");
        onComplete?.();
        resetTimer.current = window.setTimeout(() => {
          animate(progress, 0, { damping: 26, stiffness: 280, type: "spring" });
          setPhase("idle");
        }, 1200);
      },
    });
  };

  const cancel = () => {
    if (!holding.current) {
      return;
    }
    holding.current = false;
    controls.current?.stop();
    setPhase("idle");
    animate(progress, 0, { damping: 22, stiffness: 300, type: "spring" });
  };

  const palette = destructive
    ? {
        base: "border-red-500/30 bg-red-500/10 text-red-700 hover:bg-red-500/12 dark:text-red-300",
        edge: "bg-red-200 shadow-[0_0_12px_2px_rgba(254,202,202,0.85)]",
        fill: "bg-gradient-to-r from-red-600 via-rose-600 to-red-600",
        pulse: "border-red-500/50",
        ring: "focus-visible:ring-red-500",
      }
    : {
        base: "border-blue-500/30 bg-blue-500/8 text-blue-700 hover:bg-blue-500/12 dark:text-blue-200",
        edge: "bg-sky-200 shadow-[0_0_12px_2px_rgba(186,230,253,0.9)]",
        fill: "bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600",
        pulse: "border-blue-500/50",
        ring: "focus-visible:ring-blue-500",
      };

  const defaultIcon = destructive ? (
    <Trash2Icon className="size-3.5" />
  ) : (
    <FingerprintIcon className="size-3.5" />
  );
  const doneLabel = confirmedLabel ?? (destructive ? "Deleted" : "Confirmed");

  const renderContent = (filled: boolean) => (
    <span className="relative z-10 flex items-center justify-center gap-2.5">
      <span className="relative grid size-5 shrink-0 place-items-center">
        <svg aria-hidden className="size-5 -rotate-90" viewBox="0 0 22 22">
          <circle
            className={filled ? "stroke-white/25" : "stroke-current opacity-20"}
            cx="11"
            cy="11"
            fill="none"
            r={RING_R}
            strokeWidth="1.75"
          />
          <motion.circle
            className={filled ? "stroke-white" : "stroke-current"}
            cx="11"
            cy="11"
            fill="none"
            r={RING_R}
            strokeDasharray={RING_C}
            strokeLinecap="round"
            strokeWidth="1.75"
            style={{ strokeDashoffset: ringOffset }}
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center">
          <AnimatePresence initial={false} mode="wait">
            {phase === "confirmed" ? (
              <motion.span
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                initial={{ opacity: 0, scale: 0.4 }}
                key="check"
                transition={{ damping: 18, stiffness: 380, type: "spring" }}
              >
                <CheckIcon className="size-3 stroke-[2.5]" />
              </motion.span>
            ) : (
              <motion.span
                animate={{ opacity: 1, scale: phase === "holding" ? 0.9 : 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                initial={{ opacity: 0, scale: 0.7 }}
                key="icon"
                transition={{ duration: 0.15 }}
              >
                {icon ?? defaultIcon}
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </span>

      <AnimatePresence initial={false} mode="wait">
        {phase === "confirmed" ? (
          <motion.span
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            exit={{ filter: "blur(3px)", opacity: 0, y: -6 }}
            initial={reduceMotion ? false : { filter: "blur(3px)", opacity: 0, y: 6 }}
            key="done"
            transition={{ duration: 0.18 }}
          >
            {doneLabel}
          </motion.span>
        ) : (
          <motion.span
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2"
            exit={{ opacity: 0, y: -4 }}
            initial={false}
            key="idle"
            transition={{ duration: 0.14 }}
          >
            <span>{children}</span>
            {showProgress && phase === "holding" && (
              <span
                className={cn(
                  "min-w-[3ch] text-right font-mono text-[11px] tabular-nums",
                  filled ? "text-white/85" : "opacity-70"
                )}
              >
                {percent}%
              </span>
            )}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );

  return (
    <motion.button
      animate={{
        scale: phase === "holding" ? 0.965 : phase === "confirmed" ? 1.02 : 1,
      }}
      aria-live="polite"
      className={cn(
        "relative inline-flex h-12 cursor-pointer touch-none items-center justify-center overflow-hidden rounded-xl shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_3px_rgb(0_0_0/0.06),0_2px_3px_rgb(15_23_42/0.09)] border px-5 text-sm font-semibold transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-offset-2",
        palette.base,
        palette.ring,
        phase === "confirmed" &&
          (destructive
            ? "border-red-500 bg-red-600 text-white"
            : "border-emerald-500 bg-emerald-600 text-white"),
        className
      )}
      onKeyDown={(event) => {
        if ((event.key === " " || event.key === "Enter") && !event.repeat) {
          event.preventDefault();
          start();
        }
      }}
      onKeyUp={cancel}
      onPointerCancel={cancel}
      onPointerDown={start}
      onPointerLeave={cancel}
      onPointerUp={cancel}
      transition={{ damping: 24, stiffness: 420, type: "spring" }}
      type="button"
    >
      {renderContent(phase === "confirmed")}

      {phase !== "confirmed" && (
        <motion.span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 flex items-center justify-center text-white",
            palette.fill
          )}
          style={{ clipPath: sweepClip }}
        >
          {!reduceMotion && (
            <>
              <motion.span
                animate={
                  phase === "holding"
                    ? { backgroundPositionX: ["0%", "100%"] }
                    : undefined
                }
                className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(circle_at_25%_35%,rgba(255,255,255,0.45)_0,transparent_45%),radial-gradient(circle_at_75%_65%,rgba(255,255,255,0.35)_0,transparent_40%)] [background-size:140%_100%]"
                transition={{ duration: 1.4, ease: "linear", repeat: Infinity }}
              />
              {phase === "holding" && (
                <span className="pointer-events-none absolute inset-0 overflow-hidden">
                  {[18, 42, 66, 84].map((left, i) => (
                    <motion.span
                      animate={{ opacity: [0, 0.75, 0], y: [18, -26] }}
                      className="absolute bottom-0 size-1.5 rounded-full bg-white/70"
                      key={left}
                      style={{ left: `${left}%` }}
                      transition={{
                        delay: i * 0.18,
                        duration: 0.9,
                        ease: "easeOut",
                        repeat: Infinity,
                      }}
                    />
                  ))}
                </span>
              )}
            </>
          )}
          {renderContent(true)}
        </motion.span>
      )}

      {phase === "holding" && (
        <motion.span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2",
            palette.edge
          )}
          style={{ left: edgeLeft, opacity: edgeOpacity }}
        />
      )}

      <AnimatePresence>
        {phase === "confirmed" && !reduceMotion && (
          <motion.span
            animate={{ opacity: 0, scale: 1.18 }}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded-xl border-2",
              palette.pulse
            )}
            exit={{ opacity: 0 }}
            initial={{ opacity: 0.85, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
};
