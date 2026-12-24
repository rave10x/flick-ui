"use client";

import { PlayIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export interface CommerceStoryItem {
  caption?: string;
  id: string;
  image: string;
  label: string;
  live?: boolean;
}

export interface CommerceStoryStripProps {
  className?: string;
  defaultActiveId?: string;
  items: CommerceStoryItem[];
  onSelect?: (item: CommerceStoryItem) => void;
}

/**
 * Circular category & live-drop story strip with animated LIVE gradient ring,
 * spring active-ring transfer, and floating micro-caption peek.
 */
export const CommerceStoryStrip = ({
  className,
  defaultActiveId,
  items,
  onSelect,
}: CommerceStoryStripProps) => {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(
    defaultActiveId ?? items.find((i) => i.live)?.id ?? items[0]?.id
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div
      aria-label="Category stories"
      className={cn(
        "flex w-full items-center gap-5 overflow-x-auto px-3 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className
      )}
      role="tablist"
    >
      {items.map((item) => {
        const isActive = activeId === item.id;
        const isHovered = hoveredId === item.id;
        return (
          <motion.button
            aria-selected={isActive}
            className="group relative flex shrink-0 cursor-pointer flex-col items-center gap-2.5 outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            key={item.id}
            onClick={() => {
              setActiveId(item.id);
              onSelect?.(item);
            }}
            onPointerEnter={() => setHoveredId(item.id)}
            onPointerLeave={() => setHoveredId(null)}
            role="tab"
            type="button"
            whileHover={reduceMotion ? undefined : { y: -3 }}
            whileTap={reduceMotion ? undefined : { scale: 0.95 }}
          >
            <div className="relative">
              {/* Animated rotating gradient ring for LIVE */}
              {item.live && (
                <motion.span
                  animate={reduceMotion ? undefined : { rotate: 360 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[2.5px] rounded-full bg-[conic-gradient(from_215deg,#ff6630,#ffc74f,#f64174,#8735df,#ff6630)]"
                  transition={{ duration: 6, ease: "linear", repeat: Infinity }}
                />
              )}

              {!item.live && isActive && (
                <motion.span
                  aria-hidden="true"
                  className="bg-foreground pointer-events-none absolute -inset-[2.5px] rounded-full"
                  layoutId="story-active-ring"
                  transition={{ damping: 28, stiffness: 380, type: "spring" }}
                />
              )}

              <div
                className={cn(
                  "bg-background relative size-[70px] overflow-hidden rounded-full p-[2.5px]",
                  !item.live && !isActive && "ring-1 ring-border group-hover:ring-foreground/40"
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={item.label}
                  className="size-full rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
                  src={item.image}
                />
                {item.live && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center rounded-full bg-black/20"
                  >
                    <PlayIcon className="size-5 fill-white text-white drop-shadow" />
                  </span>
                )}
              </div>

              {item.live && (
                <span className="border-background absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-full border-2 bg-red-600 px-2 py-0.2 font-mono text-[9px] font-bold tracking-wider text-white uppercase shadow-sm">
                  LIVE
                </span>
              )}
            </div>

            <span
              className={cn(
                "text-xs font-medium tracking-tight transition-colors",
                isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
              )}
            >
              {item.label}
            </span>

            <AnimatePresence>
              {isHovered && item.caption && (
                <motion.span
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-popover text-popover-foreground pointer-events-none absolute -top-7 rounded-md border px-2 py-0.5 font-mono text-[10px] whitespace-nowrap shadow-[0_8px_20px_-5px_#0004]"
                  exit={{ opacity: 0, y: 2 }}
                  initial={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.14 }}
                >
                  {item.caption}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </div>
  );
};
