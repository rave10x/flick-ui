"use client";

import { ChevronDownIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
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

/** An accordion whose panels unfold like folded paper. One panel is open at a time. */
export const FoldAccordion = ({
  className,
  defaultOpen,
  items,
}: FoldAccordionProps) => {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  const base = useId();

  return (
    <div className={cn("bg-card w-full max-w-md divide-y overflow-hidden rounded-2xl border", className)}>
      {items.map((item) => {
        const isOpen = open === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                aria-controls={`${base}-${item.id}`}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset"
                onClick={() => setOpen(isOpen ? null : item.id)}
                type="button"
              >
                {item.title}
                <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={SPRING}>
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
                  transition={SPRING}
                >
                  <motion.div
                    animate={{ opacity: 1, rotateX: 0 }}
                    className="relative px-5 pb-5 text-sm text-muted-foreground"
                    exit={{ opacity: 0, rotateX: -80 }}
                    initial={{ opacity: 0, rotateX: -80 }}
                    style={{ transformOrigin: "50% 0%" }}
                    transition={SPRING}
                  >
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
