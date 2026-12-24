"use client";

import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type FlikRolodexVariant = "editorial" | "changelog" | "minimal";

export interface FlikRolodexItem {
  /** Short category, version, or index pill. */
  badge?: string;
  /** Optional custom body replacing the default layout. */
  content?: ReactNode;
  /** Supporting summary copy. */
  description?: string;
  /** Stable identifier. */
  id?: string | number;
  /** Optional cover or thumbnail image URL. */
  image?: string;
  /** Alt text for the image. */
  imageAlt?: string;
  /** Optional footer metadata (date, author, metric). */
  meta?: string;
  /** Optional subtitle below the title. */
  subtitle?: string;
  /** Primary card heading. */
  title: string;
}

export interface FlikRolodexProps {
  /** Custom class name applied to each card surface. */
  cardClassName?: string;
  /** Card height in px (default depends on variant). */
  cardHeight?: number;
  /** Card width in px or CSS length (default 380). */
  cardWidth?: number | string;
  /** Optional class name for the outer wrapper. */
  className?: string;
  /** Initial active card index. */
  defaultIndex?: number;
  /** Vertical drag distance in px required to flip to the next/previous card. */
  dragThreshold?: number;
  /** Allow mouse-wheel scrolling directly over the drum to flip cards. */
  enableWheel?: boolean;
  /** Cards loaded onto the Rolodex drum. */
  items: FlikRolodexItem[];
  /** Loop seamlessly from last card back to first (default true). */
  loop?: boolean;
  /** Fired whenever the active front card changes. */
  onIndexChange?: (index: number, item: FlikRolodexItem) => void;
  /** CSS perspective depth in px (default 1100). */
  perspectiveDepth?: number;
  /** Show the tactile knurled side thumbwheel & step controls (default true). */
  showWheel?: boolean;
  /** Visual preset. */
  variant?: FlikRolodexVariant;
}

const PRESETS: Record<FlikRolodexVariant, { height: number; width: number }> = {
  changelog: { height: 220, width: 410 },
  editorial: { height: 256, width: 400 },
  minimal: { height: 210, width: 370 },
};

const EASE_FLIP = [0.22, 1, 0.36, 1] as const;
const FLICK_VEL_Y = 460;

const CARD_VARIANTS = {
  center: { opacity: 1, rotateX: 0, scale: 1, y: 0 },
  enter: ({ dir, reduce }: { dir: 1 | -1; reduce: boolean }) =>
    reduce
      ? { opacity: 0 }
      : { opacity: 0, rotateX: dir * -68, scale: 0.94, y: dir * 26 },
  exit: ({ dir, reduce }: { dir: 1 | -1; reduce: boolean }) =>
    reduce
      ? { opacity: 0 }
      : { opacity: 0, rotateX: dir * 68, scale: 0.94, y: dir * -26 },
};

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

const wrapIndex = (index: number, length: number) =>
  length === 0 ? 0 : ((index % length) + length) % length;

/* ---------- Card interior ---------- */

const RolodexCardBody = ({
  index,
  item,
  variant,
}: {
  index: number;
  item: FlikRolodexItem;
  variant: FlikRolodexVariant;
}) => {
  if (item.content) {
    return <div className="size-full">{item.content}</div>;
  }

  const hasImage = Boolean(item.image);
  const tabNumber = String(index + 1).padStart(2, "0");

  if (variant === "editorial" && hasImage) {
    return (
      <div className="grid size-full grid-cols-[1.15fr_0.75fr] overflow-hidden sm:grid-cols-[1fr_0.82fr]">
        <div className="flex min-w-0 flex-col justify-between p-3.5 sm:p-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground font-mono text-[10px]">
                {tabNumber}
              </span>
              {item.badge && (
                <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-blue-600 uppercase dark:text-blue-400">
                  {item.badge}
                </span>
              )}
            </div>
            <h3 className="text-card-foreground mt-2.5 text-lg leading-snug font-semibold tracking-tight text-balance">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="text-muted-foreground mt-0.5 text-xs font-medium">
                {item.subtitle}
              </p>
            )}
            {item.description && (
              <p className="text-muted-foreground mt-2 line-clamp-3 text-xs leading-relaxed text-pretty">
                {item.description}
              </p>
            )}
          </div>
          {item.meta && (
            <p className="text-muted-foreground border-t pt-2.5 font-mono text-[11px]">
              {item.meta}
            </p>
          )}
        </div>

        <div className="bg-muted relative h-full overflow-hidden border-l">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={item.imageAlt ?? item.title}
            className="size-full object-cover select-none"
            draggable={false}
            src={item.image}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent to-black/10"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex size-full flex-col justify-between p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {item.badge && (
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase",
                  variant === "minimal"
                    ? "bg-muted text-muted-foreground border"
                    : "border border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400"
                )}
              >
                {item.badge}
              </span>
            )}
            {item.subtitle && (
              <span className="text-muted-foreground text-xs font-medium">
                {item.subtitle}
              </span>
            )}
          </div>
          <span className="text-muted-foreground/70 font-mono text-[11px]">
            #{tabNumber}
          </span>
        </div>

        <h3 className="text-card-foreground mt-3 text-lg leading-snug font-semibold tracking-tight text-balance">
          {item.title}
        </h3>
        {item.description && (
          <p className="text-muted-foreground mt-2 line-clamp-3 text-sm leading-relaxed text-pretty">
            {item.description}
          </p>
        )}
      </div>

      {item.meta && (
        <div className="border-border/70 flex items-center justify-between border-t pt-2.5 font-mono text-[11px]">
          <span className="text-muted-foreground">{item.meta}</span>
          <span
            aria-hidden="true"
            className="bg-primary/75 size-1.5 rounded-full"
          />
        </div>
      )}
    </div>
  );
};

/* ---------- Knurled mechanical side thumbwheel ---------- */

const KnurledWheel = ({
  activeIndex,
  canNext,
  canPrev,
  onStep,
  reduceMotion,
}: {
  activeIndex: number;
  canNext: boolean;
  canPrev: boolean;
  onStep: (delta: -1 | 1) => void;
  reduceMotion: boolean;
}) => {
  const dragAccum = useRef(0);
  const lastY = useRef(0);
  const dragging = useRef(false);
  const wheelOffset = useMotionValue(0);

  useEffect(() => {
    animate(wheelOffset, activeIndex * 14, {
      damping: 26,
      stiffness: 340,
      type: "spring",
    });
  }, [activeIndex, wheelOffset]);

  const notchShift = useTransform(wheelOffset, (v) => `${((v % 14) + 14) % 14}px`);
  const notchBgPosition = useMotionTemplate`0px ${notchShift}`;

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button > 0) {
      return;
    }
    dragging.current = true;
    lastY.current = e.clientY;
    dragAccum.current = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) {
      return;
    }
    const dy = e.clientY - lastY.current;
    lastY.current = e.clientY;
    dragAccum.current += dy;

    if (Math.abs(dragAccum.current) >= 26) {
      const dir: -1 | 1 = dragAccum.current < 0 ? 1 : -1;
      dragAccum.current = 0;
      onStep(dir);
    }
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) {
      return;
    }
    dragging.current = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }
  };

  return (
    <div className="flex flex-col items-center gap-1.5">
      <button
        aria-label="Previous card"
        className="bg-card hover:bg-accent text-muted-foreground hover:text-foreground grid size-7 cursor-pointer place-items-center rounded-lg border transition-colors disabled:cursor-not-allowed disabled:opacity-35 outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        disabled={!canPrev}
        onClick={() => onStep(-1)}
        type="button"
      >
        <ChevronUpIcon className="size-3.5" />
      </button>

      <div
        aria-hidden="true"
        className="bg-zinc-300 dark:bg-zinc-700 relative h-24 w-4 cursor-ns-resize touch-none overflow-hidden rounded-full border shadow-[inset_0_2px_6px_rgb(0_0_0/0.22)]"
        onPointerCancel={endDrag}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        title="Drag wheel up or down"
      >
        <motion.div
          className="size-full opacity-75"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, currentColor 0px, currentColor 2px, transparent 2px, transparent 7px)",
            backgroundPosition: reduceMotion ? "0px 0px" : notchBgPosition,
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-black/25 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-black/25 to-transparent" />
      </div>

      <button
        aria-label="Next card"
        className="bg-card hover:bg-accent text-muted-foreground hover:text-foreground grid size-7 cursor-pointer place-items-center rounded-lg border transition-colors disabled:cursor-not-allowed disabled:opacity-35 outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        disabled={!canNext}
        onClick={() => onStep(1)}
        type="button"
      >
        <ChevronDownIcon className="size-3.5" />
      </button>
    </div>
  );
};

/* ---------- Main FlikRolodex component ---------- */

/**
 * Mechanical 3D desktop Rolodex card drum hinged around a central horizontal axle,
 * featuring vertical drag-flip physics, clickable peeking tabs, a knurled side
 * thumbwheel, and keyboard controls.
 */
export const FlikRolodex = ({
  cardClassName,
  cardHeight,
  cardWidth,
  className,
  defaultIndex = 0,
  dragThreshold = 52,
  enableWheel = false,
  items,
  loop = true,
  onIndexChange,
  perspectiveDepth = 1100,
  showWheel = true,
  variant = "editorial",
}: FlikRolodexProps) => {
  const preset = PRESETS[variant];
  const reduceMotion = useReducedMotion() ?? false;
  const regionId = useId();

  const resolvedHeight = cardHeight ?? preset.height;
  const resolvedWidth = cardWidth ?? preset.width;

  const [index, setIndex] = useState(() =>
    wrapIndex(defaultIndex, items.length)
  );
  const [direction, setDirection] = useState<1 | -1>(1);
  const wheelLockRef = useRef(0);

  const dragY = useMotionValue(0);
  const dragRotateX = useTransform(
    dragY,
    [-140, 0, 140],
    reduceMotion ? [0, 0, 0] : [42, 0, -42]
  );
  const dragScale = useTransform(dragY, [-140, 0, 140], [0.97, 1, 0.97]);
  const dragShadowOpacity = useTransform(
    dragY,
    [-120, 0, 120],
    [0.24, 0, 0.24]
  );

  const dragState = useRef<{
    active: boolean;
    lastTime: number;
    lastY: number;
    startY: number;
    vy: number;
  }>({
    active: false,
    lastTime: 0,
    lastY: 0,
    startY: 0,
    vy: 0,
  });

  const canPrev = items.length > 1 && (loop || index > 0);
  const canNext = items.length > 1 && (loop || index < items.length - 1);

  const stepTo = useCallback(
    (nextRaw: number, explicitDir?: 1 | -1) => {
      if (items.length <= 1) {
        return;
      }
      const next = loop
        ? wrapIndex(nextRaw, items.length)
        : clamp(nextRaw, 0, items.length - 1);
      if (next === index) {
        return;
      }
      const dir: 1 | -1 = explicitDir ?? (next > index ? 1 : -1);
      setDirection(dir);
      setIndex(next);
      onIndexChange?.(next, items[next]);
    },
    [index, items, loop, onIndexChange]
  );

  const stepBy = useCallback(
    (delta: -1 | 1) => {
      if (delta === 1 && !canNext) {
        return;
      }
      if (delta === -1 && !canPrev) {
        return;
      }
      stepTo(index + delta, delta);
    },
    [canNext, canPrev, index, stepTo]
  );

  const onCardPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button > 0 || items.length <= 1) {
      return;
    }
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a")) {
      return;
    }
    dragState.current = {
      active: true,
      lastTime: performance.now(),
      lastY: e.clientY,
      startY: e.clientY,
      vy: 0,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  const onCardPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragState.current;
    if (!state.active) {
      return;
    }
    const now = performance.now();
    const dt = Math.max(8, now - state.lastTime);
    state.vy = ((e.clientY - state.lastY) / dt) * 1000;
    state.lastY = e.clientY;
    state.lastTime = now;

    const dy = clamp(e.clientY - state.startY, -135, 135);
    dragY.set(dy);
  };

  const finishCardPointer = (
    e: ReactPointerEvent<HTMLDivElement>,
    canceled: boolean
  ) => {
    const state = dragState.current;
    if (!state.active) {
      return;
    }
    state.active = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }

    const currentY = dragY.get();
    const vy = state.vy;

    animate(dragY, 0, {
      damping: 26,
      mass: 0.8,
      stiffness: 380,
      type: "spring",
    });

    if (canceled) {
      return;
    }

    if (
      Math.abs(currentY) >= dragThreshold ||
      (Math.abs(vy) >= FLICK_VEL_Y && Math.abs(currentY) > 16)
    ) {
      // Dragging upward flips forward to next card; pulling down flips back
      const delta: -1 | 1 =
        (Math.abs(currentY) > 12 ? currentY : vy) < 0 ? 1 : -1;
      stepBy(delta);
    }
  };

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      stepTo(0, -1);
    } else if (e.key === "End") {
      e.preventDefault();
      stepTo(items.length - 1, 1);
    }
  };

  const current = items[index];
  if (!current) {
    return null;
  }

  const prevIdx1 = canPrev ? wrapIndex(index - 1, items.length) : null;
  const prevIdx2 =
    items.length > 2 && (loop || index > 1)
      ? wrapIndex(index - 2, items.length)
      : null;
  const nextIdx1 = canNext ? wrapIndex(index + 1, items.length) : null;
  const nextIdx2 =
    items.length > 2 && (loop || index < items.length - 2)
      ? wrapIndex(index + 2, items.length)
      : null;

  return (
    <div
      aria-labelledby={`${regionId}-live`}
      aria-roledescription="rolodex"
      className={cn(
        "flex w-full flex-col items-center gap-4 select-none",
        className
      )}
      onWheel={
        enableWheel
          ? (e) => {
              const now = performance.now();
              if (now - wheelLockRef.current < 220) {
                return;
              }
              if (Math.abs(e.deltaY) > 14) {
                wheelLockRef.current = now;
                stepBy(e.deltaY > 0 ? 1 : -1);
              }
            }
          : undefined
      }
      role="region"
    >
      <p aria-live="polite" className="sr-only" id={`${regionId}-live`}>
        Card {index + 1} of {items.length}: {current.title}
      </p>

      <div className="flex w-full items-center justify-center gap-2.5 sm:gap-5">
        {/* Drum + Axle Stage */}
        <div
          className="relative flex min-w-0 flex-1 items-center justify-center py-10"
          style={{
            maxWidth: resolvedWidth,
            perspective: `${perspectiveDepth}px`,
          }}
        >
          {/* Central mechanical axle bar + end caps */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[-10px] top-1/2 z-0 flex -translate-y-1/2 items-center justify-between"
          >
            <span className="bg-muted-foreground/30 border-border h-3.5 w-2 rounded-l-sm border" />
            <span className="bg-border/80 h-px flex-1" />
            <span className="bg-muted-foreground/30 border-border h-3.5 w-2 rounded-r-sm border" />
          </div>

          <div
            className="relative w-full"
            style={{
              height: resolvedHeight,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Upper rolled cards (previous cards pitched backward) */}
            {prevIdx2 !== null && (
              <button
                aria-label={`Jump to ${items[prevIdx2].title}`}
                className="bg-card/85 hover:bg-card text-muted-foreground absolute inset-x-4 top-0 h-14 origin-bottom cursor-pointer rounded-t-2xl border border-b-0 px-4 pt-2 text-left font-mono text-[10px] transition-colors"
                onClick={() => stepTo(prevIdx2, -1)}
                style={{
                  transform: "translate3d(0, -34px, -90px) rotateX(58deg) scale(0.9)",
                  zIndex: 1,
                }}
                type="button"
              >
                <span className="block truncate opacity-75">
                  #{String(prevIdx2 + 1).padStart(2, "0")} · {items[prevIdx2].title}
                </span>
              </button>
            )}
            {prevIdx1 !== null && (
              <button
                aria-label={`Previous: ${items[prevIdx1].title}`}
                className="bg-card/95 hover:bg-card text-muted-foreground hover:text-foreground absolute inset-x-2 top-0 h-14 origin-bottom cursor-pointer rounded-t-2xl border border-b-0 px-4 pt-2 text-left font-mono text-[10px] shadow-sm transition-colors"
                onClick={() => stepTo(prevIdx1, -1)}
                style={{
                  transform: "translate3d(0, -18px, -42px) rotateX(40deg) scale(0.95)",
                  zIndex: 2,
                }}
                type="button"
              >
                <span className="block truncate">
                  #{String(prevIdx1 + 1).padStart(2, "0")} · {items[prevIdx1].title}
                </span>
              </button>
            )}

            {/* Lower rolled cards (upcoming cards waiting underneath) */}
            {nextIdx2 !== null && (
              <button
                aria-label={`Jump to ${items[nextIdx2].title}`}
                className="bg-card/85 hover:bg-card text-muted-foreground absolute inset-x-4 bottom-0 flex h-14 origin-top cursor-pointer items-end rounded-b-2xl border border-t-0 px-4 pb-2 text-left font-mono text-[10px] transition-colors"
                onClick={() => stepTo(nextIdx2, 1)}
                style={{
                  transform: "translate3d(0, 34px, -90px) rotateX(-58deg) scale(0.9)",
                  zIndex: 1,
                }}
                type="button"
              >
                <span className="block truncate opacity-75">
                  #{String(nextIdx2 + 1).padStart(2, "0")} · {items[nextIdx2].title}
                </span>
              </button>
            )}
            {nextIdx1 !== null && (
              <button
                aria-label={`Next: ${items[nextIdx1].title}`}
                className="bg-card/95 hover:bg-card text-muted-foreground hover:text-foreground absolute inset-x-2 bottom-0 flex h-14 origin-top cursor-pointer items-end rounded-b-2xl border border-t-0 px-4 pb-2 text-left font-mono text-[10px] shadow-sm transition-colors"
                onClick={() => stepTo(nextIdx1, 1)}
                style={{
                  transform: "translate3d(0, 18px, -42px) rotateX(-40deg) scale(0.95)",
                  zIndex: 2,
                }}
                type="button"
              >
                <span className="block truncate">
                  #{String(nextIdx1 + 1).padStart(2, "0")} · {items[nextIdx1].title}
                </span>
              </button>
            )}

            {/* Active front card hinged around center axle */}
            <AnimatePresence
              custom={{ dir: direction, reduce: reduceMotion }}
              initial={false}
              mode="popLayout"
            >
              <motion.div
                animate="center"
                aria-label={`${current.title}. Drag up or down, or use Up and Down arrow keys to flip cards.`}
                className="absolute inset-0 z-10 cursor-ns-resize touch-none outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded-2xl"
                custom={{ dir: direction, reduce: reduceMotion }}
                exit="exit"
                initial="enter"
                key={current.id ?? index}
                onKeyDown={handleKeyDown}
                onPointerCancel={(e) => finishCardPointer(e, true)}
                onPointerDown={onCardPointerDown}
                onPointerMove={onCardPointerMove}
                onPointerUp={(e) => finishCardPointer(e, false)}
                role="group"
                style={{ transformStyle: "preserve-3d" }}
                tabIndex={0}
                transition={{
                  duration: reduceMotion ? 0 : 0.28,
                  ease: EASE_FLIP,
                }}
                variants={CARD_VARIANTS}
              >
                <motion.div
                  className={cn(
                    "bg-card text-card-foreground relative size-full overflow-hidden rounded-2xl border",
                    variant === "minimal"
                      ? "border-border shadow-[0_12px_28px_-14px_rgb(15_23_42/0.18)]"
                      : "border-border shadow-[0_2px_3px_#0002,0_22px_48px_-16px_rgb(15_23_42/0.32)] dark:shadow-[0_26px_54px_-14px_rgb(0_0_0/0.72)]",
                    cardClassName
                  )}
                  style={{
                    rotateX: dragRotateX,
                    scale: dragScale,
                    transformOrigin: "center center",
                    transformStyle: "preserve-3d",
                  }}
                >
                  <RolodexCardBody
                    index={index}
                    item={current}
                    variant={variant}
                  />

                  {/* Subtle horizontal axle crease line */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between px-1"
                  >
                    <span className="bg-zinc-400 dark:bg-zinc-500 h-3 w-1 rounded-full" />
                    <span className="bg-zinc-400 dark:bg-zinc-500 h-3 w-1 rounded-full" />
                  </div>

                  {/* Dynamic shading overlay while tilting on drag */}
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black"
                    style={{ opacity: dragShadowOpacity }}
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Knurled mechanical side wheel */}
        {showWheel && items.length > 1 && (
          <KnurledWheel
            activeIndex={index}
            canNext={canNext}
            canPrev={canPrev}
            onStep={stepBy}
            reduceMotion={reduceMotion}
          />
        )}
      </div>

      {/* Compact drum counter */}
      <div className="text-muted-foreground flex items-center gap-2 font-mono text-xs">
        <span className="tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <span aria-hidden="true">·</span>
        <span className="text-[11px]">Drag card, spin wheel, or click peeking tabs</span>
      </div>
    </div>
  );
};
