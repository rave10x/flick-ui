"use client";

import { BellIcon, XIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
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
const SPRING = { damping: 28, stiffness: 320, type: "spring" } as const;

/** A pile of notifications that fans out into a list on hover or focus. */
export const NotificationStack = ({
  className,
  defaultItems,
}: NotificationStackProps) => {
  const [items, setItems] = useState(defaultItems);
  const [open, setOpen] = useState(false);

  const height = open
    ? Math.max(1, items.length) * (ITEM_HEIGHT + GAP) - GAP
    : ITEM_HEIGHT + Math.min(Math.max(items.length - 1, 0), 2) * PEEK;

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
      <motion.ul
        animate={{ height }}
        aria-label="Notifications"
        className="relative"
        initial={false}
        transition={SPRING}
      >
        <AnimatePresence initial={false}>
          {items.map((item, index) => {
            const depth = Math.min(index, 2);
            return (
              <motion.li
                animate={{
                  opacity: open || index < 3 ? 1 : 0,
                  scale: open ? 1 : 1 - depth * 0.05,
                  y: open ? index * (ITEM_HEIGHT + GAP) : depth * PEEK,
                }}
                className="bg-card absolute inset-x-0 top-0 flex items-center gap-3 rounded-2xl border px-4 shadow-md"
                exit={{ opacity: 0, scale: 0.9, x: 80 }}
                initial={{ opacity: 0, y: -20 }}
                key={item.id}
                layout="position"
                style={{ height: ITEM_HEIGHT, zIndex: items.length - index }}
                transition={SPRING}
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-600/15 text-blue-600 dark:text-blue-400">
                  <BellIcon className="size-5" />
                </span>
                <span className="min-w-0 flex-1 leading-snug">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-sm font-semibold">{item.title}</span>
                    <span className="text-muted-foreground shrink-0 font-mono text-[11px]">
                      {item.time}
                    </span>
                  </span>
                  <span className="text-muted-foreground block truncate text-sm">
                    {item.body}
                  </span>
                </span>
                <button
                  aria-label={`Dismiss ${item.title}`}
                  className="text-muted-foreground hover:bg-accent hover:text-foreground flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500"
                  onClick={() => setItems((current) => current.filter((n) => n.id !== item.id))}
                  tabIndex={open ? 0 : -1}
                  type="button"
                >
                  <XIcon className="size-4" />
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
      {items.length === 0 && (
        <p className="text-muted-foreground py-6 text-center text-sm">All caught up</p>
      )}
    </div>
  );
};
