"use client";

import { ArrowRightIcon } from "lucide-react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export interface SlideToConfirmProps {
  className?: string;
  confirmFillClassName?: string;
  fillClassName?: string;
  handleClassName?: string;
  label?: string;
  onConfirm?: () => void;
  successLabel?: string;
}

const HANDLE = 52;
const PAD = 4;
const THRESHOLD = 0.88;
const RESET_AFTER_MS = 1800;

export const SlideToConfirm = ({
  className,
  confirmFillClassName = "bg-gradient-to-r from-emerald-500 to-emerald-400",
  fillClassName = "bg-gradient-to-r from-blue-600 to-sky-500",
  handleClassName = "bg-blue-600 text-white",
  label = "Slide to pay",
  onConfirm,
  successLabel = "Payment sent",
}: SlideToConfirmProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [max, setMax] = useState(0);
  const [done, setDone] = useState(false);
  const x = useMotionValue(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const observer = new ResizeObserver(() =>
      setMax(Math.max(0, track.offsetWidth - HANDLE - PAD * 2))
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const fillWidth = useTransform(x, (value) => value + HANDLE + PAD * 2);
  const fillOpacity = useTransform(x, [0, 12], [0, 1]);
  const labelOpacity = useTransform(x, [0, max * 0.55], [1, 0]);
  const labelShift = useTransform(x, [0, max], [0, 24]);

  const complete = async () => {
    setDone(true);
    await animate(x, max, { damping: 26, stiffness: 320, type: "spring" });
    onConfirm?.();
    setTimeout(() => {
      animate(x, 0, { damping: 30, stiffness: 260, type: "spring" });
      setDone(false);
    }, RESET_AFTER_MS);
  };

  const release = () => {
    if (done) {
      return;
    }
    if (max > 0 && x.get() >= max * THRESHOLD) {
      complete();
      return;
    }
    animate(x, 0, { damping: 24, stiffness: 380, type: "spring" });
  };

  return (
    <div
      className={cn(
        "bg-slate-200/75 dark:bg-zinc-900 relative h-[60px] w-full max-w-sm overflow-hidden rounded-full border shadow-[inset_0_2px_5px_rgb(15_23_42/0.12),0_1px_0_rgb(255_255_255/0.25)]",
        className
      )}
      ref={trackRef}
    >
      <motion.div
        aria-hidden="true"
        className={cn("absolute inset-y-0 left-0 rounded-full", fillClassName)}
        style={{ opacity: fillOpacity, width: fillWidth }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: done ? 1 : 0 }}
        className={cn("absolute inset-y-0 left-0 rounded-full", confirmFillClassName)}
        initial={false}
        style={{ width: fillWidth }}
        transition={{ duration: 0.35 }}
      />
      <motion.span
        aria-hidden={done}
        className="text-foreground/80 absolute inset-0 flex items-center justify-center pl-8 text-sm font-medium select-none"
        style={{ opacity: labelOpacity, x: labelShift }}
      >
        {label}
      </motion.span>
      <span
        aria-live="polite"
        className="absolute inset-0 flex items-center justify-center overflow-hidden pl-8 text-sm font-semibold text-white"
      >
        <AnimatePresence>
          {done && (
            <motion.span
              animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              initial={{ filter: "blur(4px)", opacity: 0, y: 14 }}
              key="success"
              transition={{ damping: 22, delay: 0.12, stiffness: 260, type: "spring" }}
            >
              {successLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <motion.button
        aria-label={label}
        className={cn(
          "absolute top-1 left-1 flex size-[52px] cursor-grab touch-none items-center justify-center rounded-full shadow-[inset_0_2px_3px_rgb(255_255_255/0.5),0_3px_7px_rgb(29_78_216/0.35)] outline-none focus-visible:ring-2 focus-visible:ring-blue-400 active:cursor-grabbing",
          handleClassName
        )}
        drag={done ? false : "x"}
        dragConstraints={{ left: 0, right: max }}
        dragElastic={0.02}
        dragMomentum={false}
        onDragEnd={release}
        onKeyDown={(event) => {
          if ((event.key === "Enter" || event.key === " ") && !done) {
            event.preventDefault();
            complete();
          }
        }}
        style={{ x }}
        type="button"
        whileTap={{ scale: 0.96 }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {done ? (
            <motion.span
              animate={{ scale: 1 }}
              className="text-current"
              initial={{ scale: 0.4 }}
              key="check"
              transition={{ damping: 12, stiffness: 420, type: "spring" }}
            >
              <svg fill="none" height="22" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 24 24" width="22">
                <motion.path
                  animate={{ pathLength: 1 }}
                  d="M5 12.5l4.5 4.5L19 7.5"
                  initial={{ pathLength: 0 }}
                  transition={{ delay: 0.08, duration: 0.35, ease: "easeOut" }}
                />
              </svg>
            </motion.span>
          ) : (
            <motion.span exit={{ opacity: 0, scale: 0.6 }} key="arrow">
              <ArrowRightIcon className="size-5" />
            </motion.span>
          )}
        </AnimatePresence>
        {done && (
          <motion.span
            animate={{ opacity: 0, scale: 1.9 }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-white"
            initial={{ opacity: 0.8, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        )}
      </motion.button>
    </div>
  );
};
