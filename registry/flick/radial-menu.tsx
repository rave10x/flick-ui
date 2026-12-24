"use client";

import { PlusIcon } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface RadialMenuItem {
  icon: ReactNode;
  label: string;
  onSelect?: () => void;
}

export interface RadialMenuProps {
  /** Start and end angle in degrees. 0 is right, -90 is up. */
  arc?: [number, number];
  className?: string;
  items: RadialMenuItem[];
  radius?: number;
}

const SPRING = { damping: 20, stiffness: 320, type: "spring" } as const;

/** A button that fans its actions out along an arc. */
export const RadialMenu = ({
  arc = [-160, -20],
  className,
  items,
  radius = 92,
}: RadialMenuProps) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const [start, end] = arc;
  const step = items.length > 1 ? (end - start) / (items.length - 1) : 0;

  return (
    <div className={cn("relative size-14", className)} ref={rootRef}>
      {items.map((item, index) => {
        const angle = ((start + step * index) * Math.PI) / 180;
        return (
          <motion.button
            animate={
              open
                ? {
                    opacity: 1,
                    scale: 1,
                    x: Math.round(Math.cos(angle) * radius * 100) / 100,
                    y: Math.round(Math.sin(angle) * radius * 100) / 100,
                  }
                : { opacity: 0, scale: 0.3, x: 0, y: 0 }
            }
            aria-label={item.label}
            className={cn(
              "group bg-card text-card-foreground absolute top-2 left-2 flex size-10 cursor-pointer items-center justify-center rounded-full border shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)] outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
              !open && "pointer-events-none"
            )}
            initial={false}
            key={item.label}
            onClick={() => {
              item.onSelect?.();
              setOpen(false);
            }}
            tabIndex={open ? 0 : -1}
            transition={{ ...SPRING, delay: open ? index * 0.035 : 0 }}
            type="button"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.92 }}
          >
            {item.icon}
            <span className="bg-foreground text-background pointer-events-none absolute -bottom-8 rounded-lg px-2 py-1 text-xs font-medium whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {item.label}
            </span>
          </motion.button>
        );
      })}
      <motion.button
        animate={{ rotate: open ? 135 : 0 }}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="relative flex size-14 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_10px_24px_-8px_rgb(37_99_235/0.7)] outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
        onClick={() => setOpen((value) => !value)}
        transition={SPRING}
        type="button"
        whileTap={{ scale: 0.92 }}
      >
        <PlusIcon className="size-6" />
      </motion.button>
    </div>
  );
};
