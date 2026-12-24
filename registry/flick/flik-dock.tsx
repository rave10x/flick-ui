"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { MotionValue } from "motion/react";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type FlikDockVariant = "glass" | "solid" | "minimal";
export type FlikDockOrientation = "horizontal" | "vertical";

export interface FlikDockItem {
  /** Optional notification count or short badge shown on the top-right corner. */
  badge?: string | number;
  /** Optional vertical/horizontal separator rendered before this item. */
  dividerBefore?: boolean;
  /** Optional link target. Renders an anchor when provided, otherwise a button. */
  href?: string;
  /** Icon rendered inside the dock tile. */
  icon: ReactNode;
  /** Unique identifier for the item. */
  id: string;
  /** Accessible label and floating tooltip text. */
  label: string;
  /** Optional click handler. */
  onClick?: () => void;
}

export interface FlikDockProps {
  /** Controlled active item id (shows the active indicator dot). */
  activeId?: string;
  /** Accessible navigation label. */
  ariaLabel?: string;
  /** Resting icon tile size in px (default 44). */
  baseSize?: number;
  /** Custom class names for the outer dock tray. */
  className?: string;
  /** Initial active item id when uncontrolled. */
  defaultActiveId?: string;
  /** Influence radius in px for neighboring icon magnification (default 140). */
  distance?: number;
  /** Custom class names applied to each icon tile. */
  itemClassName?: string;
  /** Items rendered inside the dock. */
  items: FlikDockItem[];
  /** Peak magnified icon size in px (default 68). */
  magnification?: number;
  /** Callback fired whenever the active item changes. */
  onActiveChange?: (id: string, item: FlikDockItem) => void;
  /** Layout orientation of the dock. */
  orientation?: FlikDockOrientation;
  /** Show floating tooltip labels on hover and keyboard focus. */
  showTooltips?: boolean;
  /** Surface styling preset. */
  variant?: FlikDockVariant;
}

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

const SPRING = { damping: 24, mass: 0.45, stiffness: 360 };

/* ---------- Individual magnified dock icon ---------- */

interface DockSlotProps {
  active: boolean;
  baseSize: number;
  distance: number;
  index: number;
  isFirst: boolean;
  item: FlikDockItem;
  itemClassName?: string;
  layoutId: string;
  magnification: number;
  mouseOffset: MotionValue<number>;
  onActivate: () => void;
  onKeyNavigate: (index: number, event: ReactKeyboardEvent) => void;
  orientation: FlikDockOrientation;
  reduceMotion: boolean;
  restOffset: number;
  setButtonRef: (index: number, el: HTMLElement | null) => void;
  showTooltips: boolean;
  variant: FlikDockVariant;
}

const DockSlot = ({
  active,
  baseSize,
  distance,
  index,
  isFirst,
  item,
  itemClassName,
  layoutId,
  magnification,
  mouseOffset,
  onActivate,
  onKeyNavigate,
  orientation,
  reduceMotion,
  restOffset,
  setButtonRef,
  showTooltips,
  variant,
}: DockSlotProps) => {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const isHorizontal = orientation === "horizontal";

  // Smooth C1-continuous cosine bell wave around pointer offset (zero sibling feedback jitter)
  const targetSize = useTransform(mouseOffset, (offset) => {
    if (reduceMotion || !Number.isFinite(offset)) {
      return baseSize;
    }
    const delta = Math.abs(offset - restOffset);
    if (delta >= distance) {
      return baseSize;
    }
    const wave = 0.5 * (1 + Math.cos((Math.PI * delta) / distance));
    return baseSize + (magnification - baseSize) * wave;
  });

  const size = useSpring(
    targetSize,
    reduceMotion ? { duration: 0 } : SPRING
  );

  // Lift along the perpendicular axis as icon grows (upward for horizontal, rightward for vertical)
  const lift = useTransform(
    size,
    [baseSize, magnification],
    [0, isHorizontal ? -10 : 10]
  );
  const iconScale = useTransform(
    size,
    [baseSize, magnification],
    [1, clamp(magnification / baseSize, 1, 1.55) * 0.88]
  );

  const tooltipVisible = showTooltips && (hovered || focused);

  const tileClasses = cn(
    "relative flex size-full items-center justify-center rounded-xl border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
    variant === "minimal"
      ? "bg-muted/60 hover:bg-accent border-border/70 text-foreground"
      : "bg-background/95 hover:bg-background border-black/10 text-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.65),0_2px_8px_rgb(15_23_42/0.08)] dark:border-white/15 dark:bg-white/[0.08] dark:hover:bg-white/[0.14] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_4px_12px_rgb(0_0_0/0.35)]",
    active &&
      "border-blue-500/45 ring-1 ring-blue-500/20 dark:border-blue-400/50",
    itemClassName
  );

  const innerContent = (
    <>
      <motion.span
        aria-hidden="true"
        className="flex items-center justify-center"
        style={{ scale: reduceMotion ? 1 : iconScale }}
      >
        {item.icon}
      </motion.span>

      {item.badge !== undefined && (
        <span className="absolute -top-1 -right-1 flex min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 py-0.5 font-mono text-[9px] leading-none font-semibold text-white shadow-sm ring-2 ring-background">
          {item.badge}
        </span>
      )}
    </>
  );

  return (
    <>
      {item.dividerBefore && !isFirst && (
        <span
          aria-hidden="true"
          className={cn(
            "bg-border/80 shrink-0 self-center",
            isHorizontal ? "mx-1 h-7 w-px" : "my-1 h-px w-7"
          )}
        />
      )}

      <motion.div
        className="relative flex shrink-0 items-center justify-center"
        style={{
          height: size,
          width: size,
          x: isHorizontal || reduceMotion ? 0 : lift,
          y: isHorizontal && !reduceMotion ? lift : 0,
        }}
      >
        {/* Floating tooltip */}
        <AnimatePresence>
          {tooltipVisible && (
            <motion.span
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              className={cn(
                "bg-foreground text-background pointer-events-none absolute z-30 rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap shadow-lg",
                isHorizontal
                  ? "-top-9 left-1/2 -translate-x-1/2"
                  : "top-1/2 left-full ml-3 -translate-y-1/2"
              )}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 0.92,
                      x: isHorizontal ? 0 : -4,
                      y: isHorizontal ? 4 : 0,
                    }
              }
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 0.92,
                      x: isHorizontal ? 0 : -4,
                      y: isHorizontal ? 5 : 0,
                    }
              }
              role="tooltip"
              transition={{ duration: 0.14, ease: [0.23, 1, 0.32, 1] }}
            >
              {item.label}
            </motion.span>
          )}
        </AnimatePresence>

        {item.href ? (
          <motion.a
            aria-current={active ? "page" : undefined}
            aria-label={item.label}
            className={tileClasses}
            href={item.href}
            onBlur={() => setFocused(false)}
            onClick={() => onActivate()}
            onFocus={() => setFocused(true)}
            onKeyDown={(e) => onKeyNavigate(index, e)}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") {
                setHovered(true);
              }
            }}
            onPointerLeave={() => setHovered(false)}
            ref={(el) => setButtonRef(index, el)}
            whileTap={reduceMotion ? undefined : { scale: 0.92 }}
          >
            {innerContent}
          </motion.a>
        ) : (
          <motion.button
            aria-label={item.label}
            aria-pressed={active}
            className={cn(tileClasses, "cursor-pointer")}
            onBlur={() => setFocused(false)}
            onClick={() => onActivate()}
            onFocus={() => setFocused(true)}
            onKeyDown={(e) => onKeyNavigate(index, e)}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") {
                setHovered(true);
              }
            }}
            onPointerLeave={() => setHovered(false)}
            ref={(el) => setButtonRef(index, el)}
            type="button"
            whileTap={reduceMotion ? undefined : { scale: 0.92 }}
          >
            {innerContent}
          </motion.button>
        )}

        {/* Active indicator dot */}
        {active && (
          <motion.span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute rounded-full bg-blue-500",
              isHorizontal
                ? "-bottom-2 left-1/2 size-1 -translate-x-1/2"
                : "top-1/2 -left-2 size-1 -translate-y-1/2"
            )}
            layoutId={layoutId}
            transition={{ damping: 28, stiffness: 420, type: "spring" }}
          />
        )}
      </motion.div>
    </>
  );
};

/* ---------- Main FlikDock component ---------- */

/**
 * Floating magnetic dock with smooth cosine-wave magnification, spring lift,
 * active indicator dot, floating tooltips, and keyboard navigation.
 */
export const FlikDock = ({
  activeId,
  ariaLabel = "Application dock",
  baseSize = 44,
  className,
  defaultActiveId,
  distance = 140,
  itemClassName,
  items,
  magnification = 68,
  onActiveChange,
  orientation = "horizontal",
  showTooltips = true,
  variant = "glass",
}: FlikDockProps) => {
  const reduceMotion = useReducedMotion() ?? false;
  const layoutId = useId();
  const dockRef = useRef<HTMLElement>(null);
  const buttonRefs = useRef<(HTMLElement | null)[]>([]);
  const mouseOffset = useMotionValue(Number.POSITIVE_INFINITY);

  const isControlled = activeId !== undefined;
  const [internalActive, setInternalActive] = useState(
    defaultActiveId ?? items[0]?.id ?? ""
  );
  const currentActive = isControlled ? activeId : internalActive;

  const isHorizontal = orientation === "horizontal";
  const gap = 8;
  const dividerExtra = 9;

  // Compute each item's symmetric resting offset from the dock center
  const restOffsets = useMemo(() => {
    const slotWidths = items.map(
      (item, index) =>
        baseSize + (item.dividerBefore && index > 0 ? dividerExtra : 0)
    );
    const total =
      slotWidths.reduce((sum, w) => sum + w, 0) +
      Math.max(0, items.length - 1) * gap;
    const offsets: number[] = [];
    let cursor = -total / 2;
    for (let index = 0; index < items.length; index += 1) {
      if (items[index].dividerBefore && index > 0) {
        cursor += dividerExtra;
      }
      offsets.push(cursor + baseSize / 2);
      cursor += baseSize + gap;
    }
    return offsets;
  }, [baseSize, items]);

  // Keep refs array sized cleanly
  useEffect(() => {
    buttonRefs.current = buttonRefs.current.slice(0, items.length);
  }, [items.length]);

  const setButtonRef = useCallback(
    (index: number, el: HTMLElement | null) => {
      buttonRefs.current[index] = el;
    },
    []
  );

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") {
      return;
    }
    const dock = dockRef.current;
    if (!dock) {
      return;
    }
    const rect = dock.getBoundingClientRect();
    const rel = isHorizontal
      ? event.clientX - (rect.left + rect.width / 2)
      : event.clientY - (rect.top + rect.height / 2);
    mouseOffset.set(rel);
  };

  const handlePointerLeave = () => {
    mouseOffset.set(Number.POSITIVE_INFINITY);
  };

  const handleActivate = useCallback(
    (item: FlikDockItem) => {
      if (!isControlled) {
        setInternalActive(item.id);
      }
      item.onClick?.();
      onActiveChange?.(item.id, item);
    },
    [isControlled, onActiveChange]
  );

  const handleKeyNavigate = useCallback(
    (index: number, event: ReactKeyboardEvent) => {
      const nextKey = isHorizontal ? "ArrowRight" : "ArrowDown";
      const prevKey = isHorizontal ? "ArrowLeft" : "ArrowUp";

      let targetIndex: number | null = null;
      if (event.key === nextKey) {
        targetIndex = (index + 1) % items.length;
      } else if (event.key === prevKey) {
        targetIndex = (index - 1 + items.length) % items.length;
      } else if (event.key === "Home") {
        targetIndex = 0;
      } else if (event.key === "End") {
        targetIndex = items.length - 1;
      }

      if (targetIndex !== null) {
        event.preventDefault();
        buttonRefs.current[targetIndex]?.focus();
      }
    },
    [isHorizontal, items.length]
  );

  const trayClasses = cn(
    "relative flex max-w-full rounded-2xl border transition-shadow",
    isHorizontal
      ? "items-end gap-1.5 px-2 pt-2 pb-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-2 sm:px-3 sm:overflow-visible"
      : "flex-col items-start gap-2 overflow-visible py-3 pr-2 pl-3",
    variant === "glass" &&
      "bg-background/65 border-black/10 shadow-[inset_0_1px_2px_#ffffff90,0_2px_5px_-2px_#0002,0_18px_36px_-12px_rgb(15_23_42/0.25)] backdrop-blur-xl backdrop-saturate-150 dark:border-white/15 dark:bg-card/80 dark:shadow-[0_20px_50px_-12px_rgb(0_0_0/0.7)]",
    variant === "solid" && "bg-card border-border shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]",
    variant === "minimal" && "bg-card/65 border-border/80 shadow-xs",
    className
  );

  return (
    <nav
      aria-label={ariaLabel}
      className={trayClasses}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      ref={dockRef}
      style={
        isHorizontal
          ? { height: baseSize + 22 }
          : { width: baseSize + 22 }
      }
    >
      {items.map((item, index) => (
        <DockSlot
          active={currentActive === item.id}
          baseSize={baseSize}
          distance={distance}
          index={index}
          isFirst={index === 0}
          item={item}
          itemClassName={itemClassName}
          key={item.id}
          layoutId={`${layoutId}-active-dot`}
          magnification={magnification}
          mouseOffset={mouseOffset}
          onActivate={() => handleActivate(item)}
          onKeyNavigate={handleKeyNavigate}
          orientation={orientation}
          reduceMotion={reduceMotion}
          restOffset={restOffsets[index] ?? 0}
          setButtonRef={setButtonRef}
          showTooltips={showTooltips}
          variant={variant}
        />
      ))}
    </nav>
  );
};
