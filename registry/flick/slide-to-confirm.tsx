"use client";

import { ArrowRightIcon, CheckIcon } from "lucide-react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

export interface SlideToConfirmProps {
  className?: string;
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
  label = "Slide to pay",
  onConfirm,
  successLabel = "Payment sent",
}: SlideToConfirmProps) => {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [max, setMax] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const x = useMotionValue(0);

  React.useEffect(() => {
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
        "bg-muted relative h-[60px] w-full max-w-sm overflow-hidden rounded-full border shadow-[inset_0_1px_2px_rgb(0_0_0/0.08)]",
        className
      )}
      ref={trackRef}
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-blue-600 to-sky-500"
        style={{ opacity: fillOpacity, width: fillWidth }}
      />
      <motion.span
        aria-hidden={done}
        className="text-muted-foreground absolute inset-0 flex items-center justify-center pl-8 text-sm font-medium select-none"
        style={{ opacity: labelOpacity, x: labelShift }}
      >
        {label}
      </motion.span>
      <span
        aria-live="polite"
        className={cn(
          "absolute inset-0 flex items-center justify-center text-sm font-semibold text-white transition-opacity duration-300",
          done ? "opacity-100" : "opacity-0"
        )}
      >
        {done ? successLabel : ""}
      </span>
      <motion.button
        aria-label={label}
        className="absolute top-1 left-1 flex size-[52px] cursor-grab touch-none items-center justify-center rounded-full bg-white text-blue-700 shadow-[0_2px_8px_rgb(0_0_0/0.25)] outline-none focus-visible:ring-2 focus-visible:ring-blue-400 active:cursor-grabbing"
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
        {done ? (
          <CheckIcon className="size-5" />
        ) : (
          <ArrowRightIcon className="size-5" />
        )}
      </motion.button>
    </div>
  );
};
