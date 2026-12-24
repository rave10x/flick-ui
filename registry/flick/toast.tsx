"use client";

import { CheckCircle2Icon, InfoIcon, XCircleIcon, XIcon } from "lucide-react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import type { AnimationPlaybackControlsWithThen } from "motion/react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ToastType = "default" | "success" | "error";

export interface ToastOptions {
  description?: string;
  /** Milliseconds before auto-dismiss. Use 0 to keep it open. */
  duration?: number;
  title: string;
  type?: ToastType;
}

interface ToastItem extends ToastOptions {
  id: number;
  type: ToastType;
}

const DEFAULT_DURATION = 4000;
const MAX_VISIBLE = 4;
const SWIPE_DISMISS_PX = 80;

let toasts: ToastItem[] = [];
let nextId = 0;
const listeners = new Set<() => void>();

const emit = () => {
  for (const listener of listeners) {
    listener();
  }
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const getSnapshot = () => toasts;
const EMPTY: ToastItem[] = [];
const getServerSnapshot = () => EMPTY;

const dismiss = (id?: number) => {
  toasts = id === undefined ? [] : toasts.filter((item) => item.id !== id);
  emit();
};

const show = (options: ToastOptions): number => {
  const id = nextId++;
  toasts = [...toasts, { ...options, id, type: options.type ?? "default" }].slice(
    -MAX_VISIBLE
  );
  emit();
  return id;
};

/** Call from anywhere (client components, event handlers, actions' callbacks). */
export const toast = Object.assign(show, {
  dismiss,
  error: (title: string, options?: Omit<ToastOptions, "title" | "type">) =>
    show({ ...options, title, type: "error" }),
  success: (title: string, options?: Omit<ToastOptions, "title" | "type">) =>
    show({ ...options, title, type: "success" }),
});

const ICONS = {
  default: <InfoIcon className="size-5 text-blue-500" />,
  error: <XCircleIcon className="size-5 text-rose-500" />,
  success: <CheckCircle2Icon className="size-5 text-emerald-500" />,
} satisfies Record<ToastType, ReactNode>;

const BAR_COLORS = {
  default: "bg-blue-500",
  error: "bg-rose-500",
  success: "bg-emerald-500",
} satisfies Record<ToastType, string>;

const ToastCard = ({ item }: { item: ToastItem }) => {
  const reduceMotion = useReducedMotion();
  const remaining = useMotionValue(1);
  const controls = useRef<AnimationPlaybackControlsWithThen | null>(null);
  const duration = item.duration ?? DEFAULT_DURATION;

  useEffect(() => {
    if (duration <= 0) {
      return;
    }
    controls.current = animate(remaining, 0, {
      duration: duration / 1000,
      ease: "linear",
      onComplete: () => dismiss(item.id),
    });
    return () => controls.current?.stop();
  }, [duration, item.id, remaining]);

  return (
    <motion.li
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="bg-popover/95 backdrop-blur-lg text-popover-foreground pointer-events-auto relative w-80 cursor-grab touch-pan-y overflow-hidden rounded-[18px] border shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)] active:cursor-grabbing"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.6}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.18 } }}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: 24 }}
      layout
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > SWIPE_DISMISS_PX) {
          dismiss(item.id);
        }
      }}
      onPointerEnter={() => controls.current?.pause()}
      onPointerLeave={() => controls.current?.play()}
      role={item.type === "error" ? "alert" : "status"}
      transition={{ damping: 30, stiffness: 400, type: "spring" }}
    >
      <div className="flex items-start gap-3 p-4">
        <span className="mt-0.5 shrink-0">{ICONS[item.type]}</span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">{item.title}</p>
          {item.description && (
            <p className="text-muted-foreground mt-1 text-sm">
              {item.description}
            </p>
          )}
        </div>
        <button
          aria-label="Dismiss notification"
          className="text-muted-foreground hover:text-foreground -mr-1 -mt-1 flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => dismiss(item.id)}
          type="button"
        >
          <XIcon className="size-4" />
        </button>
      </div>
      {duration > 0 && (
        <motion.div
          aria-hidden="true"
          className={cn("h-0.5 origin-left", BAR_COLORS[item.type])}
          style={{ scaleX: remaining }}
        />
      )}
    </motion.li>
  );
};

export interface ToasterProps {
  className?: string;
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
}

const POSITIONS = {
  "bottom-left": "bottom-4 left-4 items-start",
  "bottom-right": "bottom-4 right-4 items-end",
  "top-left": "top-4 left-4 items-start",
  "top-right": "top-4 right-4 items-end",
} satisfies Record<NonNullable<ToasterProps["position"]>, string>;

/** Mount once, e.g. in app/layout.tsx. */
export const Toaster = ({
  className,
  position = "bottom-right",
}: ToasterProps) => {
  const items = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  return (
    <ol
      aria-label="Notifications"
      aria-live="polite"
      className={cn(
        "pointer-events-none fixed z-50 flex flex-col gap-2",
        POSITIONS[position],
        className
      )}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {items.map((item) => (
          <ToastCard item={item} key={item.id} />
        ))}
      </AnimatePresence>
    </ol>
  );
};
