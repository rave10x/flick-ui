"use client";

import { XIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

export interface MorphDialogProps {
  children: ReactNode;
  className?: string;
  description?: string;
  title: string;
  /** Label on the trigger button. */
  trigger: string;
}

const SPRING = { damping: 32, stiffness: 340, type: "spring" } as const;
const subscribe = () => () => undefined;

/** A button that expands into a dialog, then collapses back. */
export const MorphDialog = ({
  children,
  className,
  description,
  title,
  trigger,
}: MorphDialogProps) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!open) {
      return;
    }
    panelRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {open ? (
        <span
          aria-hidden="true"
          className="invisible inline-flex h-11 items-center px-6 text-sm font-semibold"
        >
          {trigger}
        </span>
      ) : (
        <motion.button
          className="inline-flex h-11 cursor-pointer items-center bg-blue-600 px-6 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_8px_20px_-6px_rgb(37_99_235/0.55)] outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
          layoutId={id}
          onClick={() => setOpen(true)}
          style={{ borderRadius: 12 }}
          transition={SPRING}
          type="button"
        >
          <motion.span layout="position">{trigger}</motion.span>
        </motion.button>
      )}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <motion.div
                  animate={{ opacity: 1 }}
                  aria-hidden="true"
                  className="absolute inset-0 bg-slate-950/45 backdrop-blur-[5px] backdrop-blur-sm"
                  exit={{ opacity: 0 }}
                  initial={{ opacity: 0 }}
                  onClick={() => setOpen(false)}
                />
                <motion.div
                  aria-describedby={description ? `${id}-desc` : undefined}
                  aria-labelledby={`${id}-title`}
                  aria-modal="true"
                  className={cn(
                    "bg-card text-card-foreground relative w-full max-w-md overflow-hidden border p-6 shadow-[0_32px_90px_-18px_rgb(0_0_0/0.32),0_5px_12px_-4px_rgb(0_0_0/0.12)] outline-none",
                    className
                  )}
                  layoutId={id}
                  ref={panelRef}
                  role="dialog"
                  style={{ borderRadius: 20 }}
                  tabIndex={-1}
                  transition={SPRING}
                >
                  <motion.div
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    initial={{ opacity: 0, y: 8 }}
                    transition={{ delay: 0.12, duration: 0.25 }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-lg font-semibold" id={`${id}-title`}>
                          {title}
                        </h2>
                        {description && (
                          <p
                            className="text-muted-foreground mt-1 text-sm"
                            id={`${id}-desc`}
                          >
                            {description}
                          </p>
                        )}
                      </div>
                      <button
                        aria-label="Close"
                        className="text-muted-foreground hover:bg-accent hover:text-foreground flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-xl outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500"
                        onClick={() => setOpen(false)}
                        type="button"
                      >
                        <XIcon className="size-4" />
                      </button>
                    </div>
                    <div className="mt-5">{children}</div>
                  </motion.div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
