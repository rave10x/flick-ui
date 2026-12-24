"use client";

import { ChevronDownIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface FoldItem {
  content: ReactNode;
  id: string;
  title: string;
}

export interface FoldAccordionProps {
  className?: string;
  defaultOpen?: string;
  items: FoldItem[];
}

const SPRING = { damping: 30, stiffness: 300, type: "spring" } as const;

/** An accordion whose panels unfold like folded paper with realistic crease shading. */
export const FoldAccordion = ({
  className,
  defaultOpen,
  items,
}: FoldAccordionProps) => {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  const base = useId();

  return (
    <div
      className={cn(
        "bg-card w-full max-w-md divide-y overflow-hidden rounded-2xl border shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]",
        className
      )}
    >
      {items.map((item) => {
        const isOpen = open === item.id;
        return (
          <div className="relative" key={item.id}>
            <h3>
              <button
                aria-controls={`${base}-${item.id}`}
                aria-expanded={isOpen}
                className={cn(
                  "hover:bg-muted/40 flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset",
                  isOpen && "bg-muted/50"
                )}
                onClick={() => setOpen(isOpen ? null : item.id)}
                type="button"
              >
                <span className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 rounded-full transition-colors duration-200",
                      isOpen ? "bg-blue-600" : "bg-muted-foreground/30"
                    )}
                  />
                  <span>{item.title}</span>
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={SPRING}
                >
                  <ChevronDownIcon className="text-muted-foreground size-4" />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  animate={{ height: "auto" }}
                  className="overflow-hidden"
                  exit={{ height: 0 }}
                  id={`${base}-${item.id}`}
                  initial={{ height: 0 }}
                  role="region"
                  style={{ perspective: 900 }}
                  transition={reduceMotion ? { duration: 0.05 } : SPRING}
                >
                  <motion.div
                    animate={{ opacity: 1, rotateX: 0 }}
                    className="text-muted-foreground relative px-5 pt-1 pb-5 pl-9 text-sm leading-relaxed"
                    exit={{ opacity: 0, rotateX: reduceMotion ? 0 : -80 }}
                    initial={{ opacity: 0, rotateX: reduceMotion ? 0 : -80 }}
                    style={{ transformOrigin: "50% 0%" }}
                    transition={reduceMotion ? { duration: 0.05 } : SPRING}
                  >
                    {/* Top paper crease shadow */}
                    <motion.span
                      animate={{ opacity: 0.35 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-black/10 to-transparent dark:from-black/40"
                      exit={{ opacity: 0 }}
                      initial={{ opacity: 0.8 }}
                      transition={{ duration: 0.25 }}
                    />
                    {item.content}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
