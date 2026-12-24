"use client";

import { BellIcon, CheckCircle2Icon, XIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export interface StackNotification {
  body: string;
  id: string;
  time: string;
  title: string;
}

export interface NotificationStackProps {
  className?: string;
  defaultItems: StackNotification[];
}

const ITEM_HEIGHT = 76;
const GAP = 8;
const PEEK = 10;
const SWIPE_THRESHOLD = 90;
const SPRING = { damping: 28, stiffness: 320, type: "spring" } as const;

/** A pile of notifications that fans out on hover/focus and supports swipe-to-dismiss. */
export const NotificationStack = ({
  className,
  defaultItems,
}: NotificationStackProps) => {
  const reduceMotion = useReducedMotion();
  const [items, setItems] = useState(defaultItems);
  const [open, setOpen] = useState(false);

  const height =
    items.length === 0
      ? 104
      : open
        ? items.length * (ITEM_HEIGHT + GAP) - GAP
        : ITEM_HEIGHT + Math.min(Math.max(items.length - 1, 0), 2) * PEEK;

  const dismiss = (id: string) => {
    setItems((current) => current.filter((n) => n.id !== id));
  };

  return (
    <div
      className={cn("w-full max-w-sm", className)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
      onFocus={() => setOpen(true)}
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
    >
      {items.length > 0 && (
        <div className="mb-2 flex h-6 items-center justify-between px-1">
          <span className="text-muted-foreground font-mono text-[11px] tabular-nums">
            {items.length} {items.length === 1 ? "notification" : "notifications"}
          </span>
          <AnimatePresence>
            {open && items.length > 1 && (
              <motion.button
                animate={{ opacity: 1, y: 0 }}
                className="text-muted-foreground hover:text-foreground cursor-pointer font-mono text-[11px] transition-colors outline-none focus-visible:underline"
                exit={{ opacity: 0, y: -2 }}
                initial={{ opacity: 0, y: -2 }}
                onClick={() => setItems([])}
                type="button"
              >
                Clear all
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      )}

      <motion.ul
        animate={{ height }}
        aria-label="Notifications"
        className="relative"
        initial={false}
        transition={reduceMotion ? { duration: 0.05 } : SPRING}
      >
        <AnimatePresence initial={false}>
          {items.map((item, index) => {
            const depth = Math.min(index, 2);
            const isStacked = !open && index > 0;
            return (
              <motion.li
                animate={{
                  filter: isStacked ? `brightness(${1 - depth * 0.05})` : "brightness(1)",
                  opacity: open || index < 3 ? 1 : 0,
                  scale: open ? 1 : 1 - depth * 0.045,
                  y: open ? index * (ITEM_HEIGHT + GAP) : depth * PEEK,
                }}
                className={cn(
                  "bg-card/95 backdrop-blur-lg absolute inset-x-0 top-0 flex items-center gap-3 rounded-2xl border px-4 shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]",
                  open && "cursor-grab touch-pan-y active:cursor-grabbing"
                )}
                drag={open && !reduceMotion ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.45}
                exit={{ opacity: 0, scale: 0.9, x: 96 }}
                initial={reduceMotion ? false : { opacity: 0, y: -20 }}
                key={item.id}
                layout="position"
                onDragEnd={(_, info) => {
                  if (
                    Math.abs(info.offset.x) > SWIPE_THRESHOLD ||
                    Math.abs(info.velocity.x) > 500
                  ) {
                    dismiss(item.id);
                  }
                }}
                style={{ height: ITEM_HEIGHT, zIndex: items.length - index }}
                transition={reduceMotion ? { duration: 0.05 } : SPRING}
                whileDrag={{ scale: 1.02 }}
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-600/10 ring-1 ring-inset ring-blue-500/15 text-blue-600 dark:text-blue-400">
                  <BellIcon className="size-4.5" />
                </span>
                <span className="min-w-0 flex-1 leading-snug">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-sm font-semibold">{item.title}</span>
                    <span className="text-muted-foreground shrink-0 font-mono text-[11px] tabular-nums">
                      {item.time}
                    </span>
                  </span>
                  <span className="text-muted-foreground block truncate text-sm">
                    {item.body}
                  </span>
                </span>
                <button
                  aria-label={`Dismiss ${item.title}`}
                  className="text-muted-foreground hover:bg-accent hover:text-foreground flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  onClick={() => dismiss(item.id)}
                  tabIndex={open ? 0 : -1}
                  type="button"
                >
                  <XIcon className="size-4" />
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>

        {items.length === 0 && (
          <motion.li
            animate={{ opacity: 1, scale: 1 }}
            className="bg-muted/30 flex h-[104px] flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed text-center"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <CheckCircle2Icon className="text-muted-foreground size-5" />
            <p className="text-muted-foreground text-sm font-medium">All caught up</p>
          </motion.li>
        )}
      </motion.ul>
    </div>
  );
};
