"use client";

import { CheckIcon, Loader2Icon, XIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

export interface StatefulButtonProps {
  className?: string;
  /** Async action. Resolve for success, reject for error. */
  onAction: () => Promise<unknown>;
  children: React.ReactNode;
}

const RESET_AFTER_MS = 1800;

const STYLES: Record<Status, string> = {
  error: "bg-destructive text-white",
  idle: "bg-primary text-primary-foreground",
  loading: "bg-primary text-primary-foreground",
  success: "bg-emerald-600 text-white",
};

export const StatefulButton = ({
  children,
  className,
  onAction,
}: StatefulButtonProps) => {
  const [status, setStatus] = React.useState<Status>("idle");

  const run = async () => {
    if (status !== "idle") {
      return;
    }
    setStatus("loading");
    let next: Status = "success";
    try {
      await onAction();
    } catch {
      next = "error";
    }
    setStatus(next);
    setTimeout(() => setStatus("idle"), RESET_AFTER_MS);
  };

  return (
    <motion.button
      aria-busy={status === "loading"}
      className={cn(
        "inline-flex h-11 min-w-36 cursor-pointer items-center justify-center overflow-hidden rounded-xl px-6 text-sm font-medium outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        STYLES[status],
        className
      )}
      layout
      onClick={run}
      type="button"
      whileTap={status === "idle" ? { scale: 0.96 } : undefined}
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2"
          exit={{ opacity: 0, y: -12 }}
          initial={{ opacity: 0, y: 12 }}
          key={status}
          transition={{ duration: 0.18 }}
        >
          {status === "idle" && children}
          {status === "loading" && (
            <>
              <Loader2Icon className="size-4 animate-spin" />
              Working
            </>
          )}
          {status === "success" && (
            <>
              <CheckIcon className="size-4" />
              Done
            </>
          )}
          {status === "error" && (
            <>
              <XIcon className="size-4" />
              Failed
            </>
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
};
