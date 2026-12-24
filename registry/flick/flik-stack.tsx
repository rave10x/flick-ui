"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ExpandIcon,
  RotateCcwIcon,
  ShuffleIcon,
  XIcon,
} from "lucide-react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type FlikStackVariant =
  | "default"
  | "interactive"
  | "minimal"
  | "showcase"
  | "compact";

export interface FlikStackItem {
  /** Short category or eyebrow tag. */
  badge?: string;
  /** Custom card body. Replaces the default layout when provided. */
  content?: ReactNode;
  /** Supporting summary copy. */
  description?: string;
  /** Optional rich content rendered inside the expanded focus view. */
  expandedContent?: ReactNode;
  /** Stable identifier for the card. */
  id?: string | number;
  /** Optional cover image URL. */
  image?: string;
  /** Alt text for the cover image. */
  imageAlt?: string;
  /** Optional footer metadata (date, read time, metric, etc.). */
  meta?: string;
  /** Optional subtitle displayed below the title. */
  subtitle?: string;
  /** Primary card heading. */
  title?: string;
}

export interface FlikStackProps {
  /** Multiplier for spring & exit animation speed (1 = normal, >1 = faster). */
  animationSpeed?: number;
  /** Custom class names applied to each card surface. */
  cardClassName?: string;
  /** Card height in px or CSS length. Defaults to the active variant's height. */
  cardHeight?: number | string;
  /** Card width in px or CSS length. Defaults to the active variant's width. */
  cardWidth?: number | string;
  /** Optional class name for the outer wrapper. */
  className?: string;
  /** Multiplier for drag rotation and follow sensitivity (default 1). */
  dragSensitivity?: number;
  /** Enable or disable grabbing and swiping the top card. */
  enableDrag?: boolean;
  /** Enable or disable clicking/pressing Enter to expand a card. */
  enableExpand?: boolean;
  /** Enable or disable 3D pointer-follow tilt and specular highlight on hover. */
  enableHoverTilt?: boolean;
  /** Index of the card shown at the top on initial mount. */
  initialActiveCard?: number;
  /** Cards to render in the stack. */
  items: FlikStackItem[];
  /** Loop dismissed cards back to the bottom instead of showing the empty/reset state. */
  loop?: boolean;
  /** Fired whenever the top card index changes. */
  onCardChange?: (index: number) => void;
  /** Fired when a card is swiped or dismissed away. */
  onDismiss?: (
    item: FlikStackItem,
    index: number,
    direction: -1 | 1
  ) => void;
  /** Fired when the focused expanded modal opens or closes. */
  onExpandChange?: (item: FlikStackItem | null, index: number | null) => void;
  /** Fired when the deck is reset back to its initial card. */
  onReset?: () => void;
  /** CSS perspective depth in px (default 1100). */
  perspectiveDepth?: number;
  /** Multiplier for rest & tilt rotation angles (default 1). */
  rotationIntensity?: number;
  /** Show accessible previous / dismiss / expand / reset controls below the stack. */
  showControls?: boolean;
  /** Offset in px between stacked depth layers. */
  stackSpacing?: number;
  /** Drag distance in px required to dismiss or cycle the top card (default 105). */
  swipeThreshold?: number;
  /** Visual and interaction preset. */
  variant?: FlikStackVariant;
  /** Maximum number of layered cards visible at once (default 3 or 4). */
  visibleCards?: number;
}

interface VariantPreset {
  cardHeight: number;
  cardWidth: number;
  dragSensitivity: number;
  rotationIntensity: number;
  stackSpacing: number;
  visibleCards: number;
}

const PRESETS: Record<FlikStackVariant, VariantPreset> = {
  compact: {
    cardHeight: 188,
    cardWidth: 268,
    dragSensitivity: 0.95,
    rotationIntensity: 0.75,
    stackSpacing: 10,
    visibleCards: 3,
  },
  default: {
    cardHeight: 372,
    cardWidth: 310,
    dragSensitivity: 1,
    rotationIntensity: 1,
    stackSpacing: 14,
    visibleCards: 4,
  },
  interactive: {
    cardHeight: 384,
    cardWidth: 318,
    dragSensitivity: 1.15,
    rotationIntensity: 1.2,
    stackSpacing: 16,
    visibleCards: 4,
  },
  minimal: {
    cardHeight: 312,
    cardWidth: 296,
    dragSensitivity: 0.9,
    rotationIntensity: 0.55,
    stackSpacing: 11,
    visibleCards: 3,
  },
  showcase: {
    cardHeight: 416,
    cardWidth: 340,
    dragSensitivity: 1,
    rotationIntensity: 1.05,
    stackSpacing: 16,
    visibleCards: 4,
  },
};

const DRAG_SLOP_PX = 6;
const FLICK_VELOCITY_PX_S = 520;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_EXIT = [0.32, 0.72, 0, 1] as const;

const toCssSize = (value: number | string) =>
  typeof value === "number" ? `min(100%, ${value}px)` : value;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const restPoseForDepth = (
  depth: number,
  stackSpacing: number,
  rotationIntensity: number
) => {
  if (depth === 0) {
    return { opacity: 1, rotateX: 0, rotateZ: 0, scale: 1, x: 0, y: 0, z: 0 };
  }
  const sign = depth % 2 === 1 ? 1 : -1;
  return {
    opacity: Math.max(0.68, 1 - depth * 0.1),
    rotateX: -depth * 1.8 * rotationIntensity,
    rotateZ: sign * (4.2 + depth * 2.1) * rotationIntensity,
    scale: Math.max(0.84, 1 - depth * 0.045),
    x: sign * (12 + depth * 6) * (stackSpacing / 14),
    y: depth * (stackSpacing * 0.85),
    z: -depth * stackSpacing * 3.4,
  };
};

/* ---------- Card inner body ---------- */

const DefaultCardBody = ({
  depth,
  item,
  total,
  variant,
}: {
  depth: number;
  item: FlikStackItem;
  total: number;
  variant: FlikStackVariant;
}) => {
  if (item.content) {
    return <div className="size-full">{item.content}</div>;
  }

  const isCompact = variant === "compact";
  const isMinimal = variant === "minimal";
  const hasImage = Boolean(item.image);

  // Full-bleed immersive obsidian glass photo card
  if (hasImage && !isCompact && !isMinimal) {
    return (
      <div
        className="relative flex size-full flex-col justify-between overflow-hidden bg-[#0B0D12] text-white ring-1 ring-white/15 ring-inset"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Top metallic specular rim */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={item.imageAlt ?? item.title ?? ""}
          className="absolute inset-0 size-full scale-[1.03] object-cover select-none"
          draggable={false}
          src={item.image}
        />

        {/* Soft cinematic vignette & obsidian reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070A]/95 via-[#06070A]/30 to-white/[0.04]"
        />

        {/* Top row floating slightly in 3D Z-space */}
        <div
          className="relative flex items-center justify-between gap-2 p-4"
          style={
            depth === 0 ? { transform: "translateZ(20px)" } : undefined
          }
        >
          {item.badge ? (
            <span className="rounded-full border border-white/20 bg-black/55 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-white/95 uppercase backdrop-blur-md">
              {item.badge}
            </span>
          ) : (
            <span />
          )}
          <span className="rounded-full border border-white/15 bg-black/40 px-2 py-0.5 font-mono text-[10px] text-white/75 backdrop-blur-md">
            {String(total).padStart(2, "0")}
          </span>
        </div>

        {/* Bottom content floating higher in 3D Z-space for depth parallax */}
        <div
          className="relative flex flex-col gap-1.5 p-5 pt-8"
          style={
            depth === 0 ? { transform: "translateZ(28px)" } : undefined
          }
        >
          {item.subtitle && (
            <p className="font-mono text-[11px] font-medium tracking-wider text-white/70 uppercase">
              {item.subtitle}
            </p>
          )}
          {item.title && (
            <h3 className="text-[1.4rem] leading-tight font-semibold tracking-[-0.04em] text-white text-balance">
              {item.title}
            </h3>
          )}
          {item.description && (
            <p className="mt-0.5 line-clamp-2 text-[13px] leading-relaxed text-white/80 text-pretty">
              {item.description}
            </p>
          )}
          {item.meta && (
            <div className="mt-2 flex items-center justify-between border-t border-white/15 pt-2.5 font-mono text-[11px] text-white/70">
              <span>{item.meta}</span>
              <span aria-hidden="true" className="text-white/90">
                ↗
              </span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Compact or Minimal card layout (with optional thumbnail)
  return (
    <div
      className={cn(
        "flex size-full flex-col justify-between overflow-hidden",
        isMinimal
          ? "bg-card text-card-foreground"
          : "bg-card text-card-foreground"
      )}
      style={{ transformStyle: "preserve-3d" }}
    >
      {hasImage && isCompact && (
        <div className="bg-muted relative h-20 w-full shrink-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={item.imageAlt ?? item.title ?? ""}
            className="size-full object-cover select-none"
            draggable={false}
            src={item.image}
          />
          {item.badge && (
            <span className="bg-background/90 text-foreground absolute top-2 left-2 rounded-full border border-black/10 px-2 py-0.5 font-mono text-[10px] font-medium dark:border-white/15">
              {item.badge}
            </span>
          )}
        </div>
      )}

      <div
        className={cn(
          "flex flex-1 flex-col justify-between",
          isCompact ? "p-3.5" : "p-6"
        )}
        style={depth === 0 ? { transform: "translateZ(18px)" } : undefined}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            {!(hasImage && isCompact) && item.badge ? (
              <span
                className={cn(
                  "inline-block font-mono text-[10px] tracking-wider uppercase",
                  isMinimal
                    ? "text-muted-foreground"
                    : "text-primary bg-primary/10 rounded-full px-2.5 py-0.5 font-medium"
                )}
              >
                {item.badge}
              </span>
            ) : (
              <span />
            )}
            {isMinimal && (
              <span className="text-muted-foreground/60 font-mono text-[10px]">
                #{String(total).padStart(2, "0")}
              </span>
            )}
          </div>

          {item.title && (
            <h3
              className={cn(
                "text-card-foreground font-semibold tracking-tight text-balance",
                !(hasImage && isCompact) && item.badge ? "mt-3" : "",
                isCompact ? "text-sm leading-snug" : "text-lg leading-snug"
              )}
            >
              {item.title}
            </h3>
          )}
          {item.subtitle && (
            <p className="text-muted-foreground mt-0.5 text-xs font-medium">
              {item.subtitle}
            </p>
          )}
          {item.description && (
            <p
              className={cn(
                "text-muted-foreground text-pretty",
                isCompact
                  ? "mt-1 line-clamp-2 text-xs leading-relaxed"
                  : "mt-2.5 line-clamp-3 text-sm leading-relaxed"
              )}
            >
              {item.description}
            </p>
          )}
        </div>

        {item.meta && (
          <div className="border-border/70 mt-3 flex items-center justify-between border-t pt-2.5 font-mono text-[11px]">
            <span className="text-muted-foreground">{item.meta}</span>
            <span
              aria-hidden="true"
              className="bg-primary/80 size-1.5 rounded-full"
            />
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------- Underlying layered card ---------- */

const BackStackCard = ({
  animationSpeed,
  cardClassName,
  depth,
  dragProgress,
  hoverProgress,
  item,
  itemNumber,
  onSelect,
  reduceMotion,
  rotationIntensity,
  stackSpacing,
  variant,
}: {
  animationSpeed: number;
  cardClassName?: string;
  depth: number;
  dragProgress: ReturnType<typeof useMotionValue<number>>;
  hoverProgress: ReturnType<typeof useMotionValue<number>>;
  item: FlikStackItem;
  itemNumber: number;
  onSelect?: () => void;
  reduceMotion: boolean;
  rotationIntensity: number;
  stackSpacing: number;
  variant: FlikStackVariant;
}) => {
  const rest = restPoseForDepth(depth, stackSpacing, rotationIntensity);
  const prev = restPoseForDepth(depth - 1, stackSpacing, rotationIntensity);
  const sign = depth % 2 === 1 ? 1 : -1;

  const y = useTransform(
    [hoverProgress, dragProgress],
    ([h, d]: number[]) => {
      if (reduceMotion) {
        return rest.y;
      }
      const peek = h * depth * 4;
      const advance = d * (prev.y - rest.y);
      return rest.y + peek + advance;
    }
  );

  const x = useTransform(
    [hoverProgress, dragProgress],
    ([h, d]: number[]) => {
      if (reduceMotion) {
        return rest.x;
      }
      const peek = h * sign * 8;
      const advance = d * (prev.x - rest.x);
      return rest.x + peek + advance;
    }
  );

  const z = useTransform(
    [hoverProgress, dragProgress],
    ([h, d]: number[]) => {
      if (reduceMotion) {
        return rest.z;
      }
      const lift = h * 10;
      const advance = d * (prev.z - rest.z);
      return rest.z + lift + advance;
    }
  );

  const scale = useTransform(
    [hoverProgress, dragProgress],
    ([h, d]: number[]) => {
      if (reduceMotion) {
        return rest.scale;
      }
      const advance = d * (prev.scale - rest.scale);
      const hoverBoost = h * 0.014;
      return rest.scale + advance + hoverBoost;
    }
  );

  const rotateZ = useTransform(
    [hoverProgress, dragProgress],
    ([h, d]: number[]) => {
      if (reduceMotion) {
        return 0;
      }
      const fan = h * sign * 2.2 * rotationIntensity;
      const advance = d * (prev.rotateZ - rest.rotateZ);
      return rest.rotateZ + fan + advance;
    }
  );

  const rotateX = useTransform(
    [hoverProgress, dragProgress],
    ([, d]: number[]) => {
      if (reduceMotion) {
        return 0;
      }
      return rest.rotateX + d * (prev.rotateX - rest.rotateX);
    }
  );

  const transform = useMotionTemplate`translate3d(${x}px, ${y}px, ${z}px) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg) scale(${scale})`;

  const isMinimal = variant === "minimal";

  return (
    <motion.div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 overflow-hidden rounded-2xl border select-none",
        onSelect ? "cursor-pointer" : "pointer-events-none",
        isMinimal
          ? "border-border/80 shadow-[0_10px_24px_-12px_rgb(15_23_42/0.16)]"
          : "border-white/30 shadow-[0_2px_3px_rgb(15_23_42/0.14),0_24px_42px_-17px_rgb(15_23_42/0.46)] dark:shadow-[0_22px_48px_-14px_rgb(0_0_0/0.72)]",
        cardClassName
      )}
      initial={false}
      onClick={onSelect}
      style={{
        opacity: rest.opacity,
        transform,
        transformStyle: "preserve-3d",
        zIndex: 10 - depth,
      }}
      transition={{
        damping: 26,
        stiffness: 280 * animationSpeed,
        type: "spring",
      }}
    >
      <DefaultCardBody
        depth={depth}
        item={item}
        total={itemNumber}
        variant={variant}
      />
    </motion.div>
  );
};

/* ---------- Top interactive card ---------- */

interface TopCardProps {
  animationSpeed: number;
  cardClassName?: string;
  cardWidthPx: number;
  dragProgress: ReturnType<typeof useMotionValue<number>>;
  dragSensitivity: number;
  enableDrag: boolean;
  enableExpand: boolean;
  enableHoverTilt: boolean;
  externalDismiss: { direction: -1 | 1; nonce: number } | null;
  hoverProgress: ReturnType<typeof useMotionValue<number>>;
  item: FlikStackItem;
  itemNumber: number;
  onDismissComplete: (direction: -1 | 1) => void;
  onExpand: () => void;
  onKeyCommand: (event: ReactKeyboardEvent<HTMLDivElement>) => void;
  reduceMotion: boolean;
  rotationIntensity: number;
  swipeThreshold: number;
  variant: FlikStackVariant;
}

const TopStackCard = ({
  animationSpeed,
  cardClassName,
  cardWidthPx,
  dragProgress,
  dragSensitivity,
  enableDrag,
  enableExpand,
  enableHoverTilt,
  externalDismiss,
  hoverProgress,
  item,
  itemNumber,
  onDismissComplete,
  onExpand,
  onKeyCommand,
  reduceMotion,
  rotationIntensity,
  swipeThreshold,
  variant,
}: TopCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const dismissingRef = useRef(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const z = useSpring(0, { damping: 22, stiffness: 300 * animationSpeed });
  const scale = useSpring(1, { damping: 22, stiffness: 300 * animationSpeed });
  const tiltX = useSpring(0, { damping: 22, stiffness: 260 * animationSpeed });
  const tiltY = useSpring(0, { damping: 22, stiffness: 260 * animationSpeed });
  const dragRotateZ = useMotionValue(0);
  const opacity = useMotionValue(1);

  // GPU-composited pointer spotlight coordinates & specular sheen band
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const spotOpacity = useSpring(0, { damping: 24, stiffness: 260 });
  const sheenShift = useSpring(-120, { damping: 26, stiffness: 220 });

  const pointerState = useRef<{
    active: boolean;
    dragging: boolean;
    lastTime: number;
    lastX: number;
    lastY: number;
    moved: boolean;
    pointerId: number | null;
    pointerType: string;
    startX: number;
    startY: number;
    vx: number;
    vy: number;
  }>({
    active: false,
    dragging: false,
    lastTime: 0,
    lastX: 0,
    lastY: 0,
    moved: false,
    pointerId: null,
    pointerType: "mouse",
    startX: 0,
    startY: 0,
    vx: 0,
    vy: 0,
  });

  useEffect(() => {
    const updateProgress = () => {
      const dist = Math.hypot(x.get(), y.get());
      dragProgress.set(clamp(dist / swipeThreshold, 0, 1));
    };
    const unsubX = x.on("change", updateProgress);
    const unsubY = y.on("change", updateProgress);
    return () => {
      unsubX();
      unsubY();
    };
  }, [dragProgress, swipeThreshold, x, y]);

  const swipeHintOpacity = useTransform(
    x,
    [-swipeThreshold, -28, 28, swipeThreshold],
    [0.95, 0, 0, 0.95]
  );

  const runDismiss = useCallback(
    async (direction: -1 | 1, throwY = 24) => {
      if (dismissingRef.current) {
        return;
      }
      dismissingRef.current = true;
      hoverProgress.set(0);
      spotOpacity.set(0);

      const exitX = direction * Math.max(cardWidthPx + 240, 480);
      const duration = reduceMotion ? 0.14 : 0.28 / animationSpeed;

      await Promise.all([
        animate(x, exitX, { duration, ease: EASE_EXIT }),
        animate(y, reduceMotion ? 0 : throwY, { duration, ease: EASE_EXIT }),
        animate(
          dragRotateZ,
          reduceMotion ? 0 : direction * 20 * rotationIntensity,
          { duration, ease: EASE_EXIT }
        ),
        animate(opacity, 0, { duration: duration * 0.9, ease: EASE_EXIT }),
      ]);

      dragProgress.set(0);
      onDismissComplete(direction);
    },
    [
      animationSpeed,
      cardWidthPx,
      dragProgress,
      dragRotateZ,
      hoverProgress,
      onDismissComplete,
      opacity,
      reduceMotion,
      rotationIntensity,
      spotOpacity,
      x,
      y,
    ]
  );

  useEffect(() => {
    if (externalDismiss) {
      runDismiss(externalDismiss.direction);
    }
    // Only fire on a new nonce
  }, [externalDismiss?.nonce]); // eslint-disable-line react-hooks/exhaustive-deps

  const resetRestPose = useCallback(() => {
    tiltX.set(0);
    tiltY.set(0);
    z.set(0);
    scale.set(1);
    spotOpacity.set(0);
    sheenShift.set(-120);
    animate(hoverProgress, 0, { duration: 0.24, ease: EASE_OUT });
  }, [hoverProgress, scale, sheenShift, spotOpacity, tiltX, tiltY, z]);

  const springBack = useCallback(() => {
    const spring = {
      damping: 22,
      mass: 0.85,
      stiffness: 360 * animationSpeed,
      type: "spring" as const,
    };
    animate(x, 0, spring);
    animate(y, 0, spring);
    animate(dragRotateZ, 0, spring);
    dragProgress.set(0);
  }, [animationSpeed, dragProgress, dragRotateZ, x, y]);

  const updateTiltFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const element = cardRef.current;
      if (!element) {
        return;
      }
      const rect = element.getBoundingClientRect();
      const nx = clamp((clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
      const ny = clamp((clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);

      if (enableHoverTilt && !reduceMotion) {
        const maxTilt = 11 * rotationIntensity;
        tiltX.set(-ny * maxTilt * 2);
        tiltY.set(nx * maxTilt * 2);
        sheenShift.set(nx * 240);
      }

      spotX.set(nx * rect.width);
      spotY.set(ny * rect.height);
      spotOpacity.set(enableHoverTilt ? 1 : 0);
    },
    [
      enableHoverTilt,
      reduceMotion,
      rotationIntensity,
      sheenShift,
      spotOpacity,
      spotX,
      spotY,
      tiltX,
      tiltY,
    ]
  );

  const handlePointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dismissingRef.current || event.pointerType !== "mouse") {
      return;
    }
    if (enableHoverTilt && !reduceMotion) {
      z.set(24);
      scale.set(1.03);
      animate(hoverProgress, 1, {
        duration: 0.26 / animationSpeed,
        ease: EASE_OUT,
      });
    }
    updateTiltFromPointer(event.clientX, event.clientY);
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerState.current.active || event.pointerType !== "mouse") {
      return;
    }
    resetRestPose();
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dismissingRef.current || event.button > 0) {
      return;
    }
    const target = event.target as HTMLElement | null;
    if (target?.closest("button, a, input, textarea, select")) {
      return;
    }

    pointerState.current = {
      active: true,
      dragging: false,
      lastTime: performance.now(),
      lastX: event.clientX,
      lastY: event.clientY,
      moved: false,
      pointerId: event.pointerId,
      pointerType: event.pointerType,
      startX: event.clientX,
      startY: event.clientY,
      vx: 0,
      vy: 0,
    };

    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dismissingRef.current) {
      return;
    }
    const state = pointerState.current;

    if (!state.active) {
      if (event.pointerType === "mouse") {
        updateTiltFromPointer(event.clientX, event.clientY);
      }
      return;
    }

    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    const dist = Math.hypot(dx, dy);

    if (dist >= DRAG_SLOP_PX) {
      state.moved = true;
      if (!state.dragging) {
        if (!enableDrag) {
          return;
        }
        state.dragging = true;
        scale.set(1.035);
        z.set(30);
      }
    }

    if (!state.dragging) {
      return;
    }

    const now = performance.now();
    const dt = Math.max(8, now - state.lastTime);
    state.vx = ((event.clientX - state.lastX) / dt) * 1000;
    state.vy = ((event.clientY - state.lastY) / dt) * 1000;
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    state.lastTime = now;

    // Full 360-degree responsive drag like React Bits / Aceternity DraggableCard
    const effectiveX = dx * dragSensitivity;
    const effectiveY = dy * dragSensitivity;

    x.set(effectiveX);
    y.set(effectiveY);

    if (!reduceMotion) {
      dragRotateZ.set(
        clamp(effectiveX * 0.065 * rotationIntensity, -20, 20)
      );
      tiltY.set(clamp(effectiveX * 0.045 * rotationIntensity, -14, 14));
      tiltX.set(clamp(-effectiveY * 0.045 * rotationIntensity, -12, 12));
    }
  };

  const finishPointer = (
    event: ReactPointerEvent<HTMLDivElement>,
    canceled: boolean
  ) => {
    const state = pointerState.current;
    if (!state.active) {
      return;
    }
    const wasDragging = state.dragging;
    const wasMoved = state.moved;
    const finalVx = state.vx;
    const finalVy = state.vy;
    state.active = false;
    state.dragging = false;
    state.moved = false;

    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore
    }

    if (canceled) {
      springBack();
      resetRestPose();
      return;
    }

    if (!wasDragging) {
      if (state.pointerType !== "mouse") {
        resetRestPose();
      }
      if (!wasMoved && enableExpand) {
        onExpand();
      }
      return;
    }

    const currentX = x.get();
    const currentY = y.get();
    const dragDist = Math.hypot(currentX, currentY);
    const speed = Math.hypot(finalVx, finalVy);

    if (dragDist >= swipeThreshold || (speed >= FLICK_VELOCITY_PX_S && dragDist > 24)) {
      const direction: -1 | 1 =
        (Math.abs(currentX) > 12 ? currentX : finalVx) < 0 ? -1 : 1;
      const throwY = currentY + clamp(finalVy * 0.15, -180, 180);
      runDismiss(direction, throwY);
    } else {
      springBack();
      if (state.pointerType !== "mouse") {
        resetRestPose();
      } else {
        scale.set(enableHoverTilt && !reduceMotion ? 1.03 : 1);
      }
    }
  };

  const cardTransform = useMotionTemplate`translate3d(${x}px, ${y}px, ${z}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) rotateZ(${dragRotateZ}deg) scale(${scale})`;
  const spotlightTransform = useMotionTemplate`translate3d(calc(-50% + ${spotX}px), calc(-50% + ${spotY}px), 0)`;
  const sheenTransform = useMotionTemplate`translate3d(${sheenShift}px, 0, 0) rotate(18deg)`;

  const isMinimal = variant === "minimal";

  return (
    <motion.div
      aria-label={`${item.title ?? "Card"}. ${enableDrag ? "Drag in any direction to dismiss, or press Enter to inspect." : "Press Enter to inspect."}`}
      className={cn(
        "absolute inset-0 overflow-hidden rounded-2xl border outline-none select-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
        enableDrag
          ? "cursor-grab touch-none active:cursor-grabbing"
          : enableExpand
            ? "cursor-pointer"
            : "cursor-default",
        isMinimal
          ? "border-border shadow-[0_16px_34px_-14px_rgb(15_23_42/0.2)]"
          : "border-white/20 shadow-[0_26px_58px_-16px_rgb(15_23_42/0.46)] dark:shadow-[0_28px_64px_-14px_rgb(0_0_0/0.78)]",
        cardClassName
      )}
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0.78, scale: 0.95, y: 12 }
      }
      animate={{ opacity: 1, scale: 1, y: 0 }}
      onKeyDown={onKeyCommand}
      onPointerCancel={(e) => finishPointer(e, true)}
      onPointerDown={handlePointerDown}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => finishPointer(e, false)}
      ref={cardRef}
      role="button"
      style={{
        opacity,
        transform: cardTransform,
        transformStyle: "preserve-3d",
        zIndex: 20,
      }}
      tabIndex={0}
      transition={{
        duration: reduceMotion ? 0.14 : 0.26 / animationSpeed,
        ease: EASE_OUT,
      }}
    >
      <DefaultCardBody
        depth={0}
        item={item}
        total={itemNumber}
        variant={variant}
      />

      {/* Crisp physical bevel edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/35 dark:ring-white/15"
      />

      {/* Angled specular sheen sweep */}
      {enableHoverTilt && !reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-16 left-1/2 w-28 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          style={{
            opacity: spotOpacity,
            transform: sheenTransform,
          }}
        />
      )}

      {/* Pointer-following dynamic spotlight (pure transform + opacity) */}
      {enableHoverTilt && !reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 size-72 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.06)_45%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.04)_45%,transparent_72%)]"
          style={{
            opacity: spotOpacity,
            transform: spotlightTransform,
          }}
        />
      )}

      {/* Directional ring highlight when approaching swipe threshold */}
      {enableDrag && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] ring-2 ring-inset ring-blue-500/85"
          style={{ opacity: swipeHintOpacity }}
        />
      )}
    </motion.div>
  );
};

/* ---------- Expanded focus modal ---------- */

const ExpandedCardModal = ({
  item,
  onClose,
  onNext,
  onPrev,
  positionLabel,
  reduceMotion,
}: {
  item: FlikStackItem;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  positionLabel: string;
  reduceMotion: boolean;
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onNext, onPrev]);

  return (
    <motion.div
      animate={{ opacity: 1 }}
      aria-label={item.title ?? "Expanded card"}
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06070A]/65 p-4 backdrop-blur-sm sm:p-6"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      role="dialog"
      transition={{ duration: 0.18, ease: EASE_OUT }}
    >
      <motion.div
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-card text-card-foreground relative w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl"
        exit={
          reduceMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.96, y: 8 }
        }
        initial={
          reduceMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.94, y: 12 }
        }
        transition={{ duration: 0.22, ease: EASE_OUT }}
      >
        <div className="flex items-center justify-between border-b px-5 py-3.5">
          <span className="text-muted-foreground font-mono text-xs tabular-nums">
            {positionLabel}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              aria-label="Previous card"
              className="hover:bg-accent text-muted-foreground hover:text-foreground grid size-8 cursor-pointer place-items-center rounded-lg border transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#386BFF] active:scale-95"
              onClick={onPrev}
              type="button"
            >
              <ChevronLeftIcon className="size-4" />
            </button>
            <button
              aria-label="Next card"
              className="hover:bg-accent text-muted-foreground hover:text-foreground grid size-8 cursor-pointer place-items-center rounded-lg border transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#386BFF] active:scale-95"
              onClick={onNext}
              type="button"
            >
              <ChevronRightIcon className="size-4" />
            </button>
            <button
              aria-label="Close expanded card"
              className="hover:bg-accent text-muted-foreground hover:text-foreground ml-1 grid size-8 cursor-pointer place-items-center rounded-lg border transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#386BFF] active:scale-95"
              onClick={onClose}
              ref={closeButtonRef}
              type="button"
            >
              <XIcon className="size-4" />
            </button>
          </div>
        </div>

        {item.image && (
          <div className="bg-muted relative h-64 w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={item.imageAlt ?? item.title ?? ""}
              className="size-full object-cover"
              src={item.image}
            />
          </div>
        )}

        <div className="p-6">
          {item.badge && (
            <span className="text-primary bg-primary/10 inline-block rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase">
              {item.badge}
            </span>
          )}
          {item.title && (
            <h2 className="mt-2.5 text-2xl font-semibold tracking-tight">
              {item.title}
            </h2>
          )}
          {item.subtitle && (
            <p className="text-muted-foreground mt-1 text-sm font-medium">
              {item.subtitle}
            </p>
          )}
          {item.description && (
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              {item.description}
            </p>
          )}
          {item.expandedContent && (
            <div className="mt-4 border-t pt-4">{item.expandedContent}</div>
          )}
          {!item.expandedContent && item.content && (
            <div className="mt-4">{item.content}</div>
          )}
          {item.meta && (
            <p className="text-muted-foreground mt-4 border-t pt-3 font-mono text-xs">
              {item.meta}
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ---------- Main FlikStack component ---------- */

/**
 * Interactive 3D layered card stack with pointer-follow tilt, dynamic specular lighting,
 * 360-degree spring drag-and-swipe physics, focused card expansion, and keyboard controls.
 */
export const FlikStack = ({
  animationSpeed = 1,
  cardClassName,
  cardHeight,
  cardWidth,
  className,
  dragSensitivity,
  enableDrag = true,
  enableExpand = true,
  enableHoverTilt = true,
  initialActiveCard = 0,
  items,
  loop = false,
  onCardChange,
  onDismiss,
  onExpandChange,
  onReset,
  perspectiveDepth = 1100,
  rotationIntensity,
  showControls = true,
  stackSpacing,
  swipeThreshold = 105,
  variant = "default",
  visibleCards,
}: FlikStackProps) => {
  const preset = PRESETS[variant];
  const reduceMotion = useReducedMotion() ?? false;
  const regionId = useId();

  const resolvedWidth = cardWidth ?? preset.cardWidth;
  const resolvedHeight = cardHeight ?? preset.cardHeight;
  const resolvedSpacing = stackSpacing ?? preset.stackSpacing;
  const resolvedRotation = rotationIntensity ?? preset.rotationIntensity;
  const resolvedSensitivity = dragSensitivity ?? preset.dragSensitivity;
  const resolvedVisible = clamp(
    visibleCards ?? preset.visibleCards,
    1,
    Math.max(1, items.length)
  );
  const numericWidth =
    typeof resolvedWidth === "number" ? resolvedWidth : preset.cardWidth;

  const safeInitial =
    items.length > 0 ? clamp(initialActiveCard, 0, items.length - 1) : 0;

  const [activeIndex, setActiveIndex] = useState(safeInitial);
  const [dismissedCount, setDismissedCount] = useState(0);
  const [externalDismiss, setExternalDismiss] = useState<{
    direction: -1 | 1;
    nonce: number;
  } | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [prevSyncKey, setPrevSyncKey] = useState(`${items.length}:${safeInitial}`);

  const stageRef = useRef<HTMLDivElement>(null);
  const hoverProgress = useMotionValue(0);
  const dragProgress = useMotionValue(0);

  const syncKey = `${items.length}:${safeInitial}`;
  if (prevSyncKey !== syncKey) {
    setPrevSyncKey(syncKey);
    setActiveIndex(safeInitial);
    setDismissedCount(0);
    setExpandedIndex(null);
  }

  const isExhausted = !loop && items.length > 0 && dismissedCount >= items.length;
  const currentIndex =
    items.length > 0 ? ((activeIndex % items.length) + items.length) % items.length : 0;

  const visibleSlice = useMemo(() => {
    if (items.length === 0 || isExhausted) {
      return [];
    }
    const remaining = loop
      ? Math.min(resolvedVisible, items.length)
      : Math.min(resolvedVisible, items.length - dismissedCount);

    return Array.from({ length: remaining }, (_, depth) => {
      const idx = (currentIndex + depth) % items.length;
      return {
        depth,
        index: idx,
        item: items[idx],
      };
    });
  }, [currentIndex, dismissedCount, isExhausted, items, loop, resolvedVisible]);

  const handleDismissComplete = useCallback(
    (direction: -1 | 1) => {
      if (items.length === 0) {
        return;
      }
      const dismissedItem = items[currentIndex];
      const nextIndex = (currentIndex + 1) % items.length;
      onDismiss?.(dismissedItem, currentIndex, direction);

      if (loop) {
        setActiveIndex(nextIndex);
        onCardChange?.(nextIndex);
      } else {
        setDismissedCount((count) => count + 1);
        setActiveIndex(nextIndex);
        if (dismissedCount + 1 < items.length) {
          onCardChange?.(nextIndex);
        }
      }
    },
    [currentIndex, dismissedCount, items, loop, onCardChange, onDismiss]
  );

  const triggerDismiss = useCallback(
    (direction: -1 | 1) => {
      if (isExhausted || items.length === 0) {
        return;
      }
      setExternalDismiss({ direction, nonce: Date.now() + Math.random() });
    },
    [isExhausted, items.length]
  );

  const handlePrev = useCallback(() => {
    if (items.length === 0) {
      return;
    }
    if (!loop && dismissedCount === 0) {
      return;
    }
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    if (!loop) {
      setDismissedCount((count) => Math.max(0, count - 1));
    }
    setActiveIndex(prevIndex);
    onCardChange?.(prevIndex);
  }, [currentIndex, dismissedCount, items.length, loop, onCardChange]);

  const jumpToCard = useCallback(
    (targetIndex: number) => {
      if (items.length === 0) {
        return;
      }
      if (loop) {
        setActiveIndex(targetIndex);
        onCardChange?.(targetIndex);
        return;
      }
      const steps = (targetIndex - currentIndex + items.length) % items.length;
      setDismissedCount((count) => Math.min(items.length - 1, count + steps));
      setActiveIndex(targetIndex);
      onCardChange?.(targetIndex);
    },
    [currentIndex, items.length, loop, onCardChange]
  );

  const handleReset = useCallback(() => {
    hoverProgress.set(0);
    dragProgress.set(0);
    setExternalDismiss(null);
    setExpandedIndex(null);
    setActiveIndex(safeInitial);
    setDismissedCount(0);
    onReset?.();
    onCardChange?.(safeInitial);
  }, [dragProgress, hoverProgress, onCardChange, onReset, safeInitial]);

  const openExpand = useCallback(
    (index: number) => {
      if (!enableExpand || items.length === 0) {
        return;
      }
      setExpandedIndex(index);
      onExpandChange?.(items[index], index);
    },
    [enableExpand, items, onExpandChange]
  );

  const closeExpand = useCallback(() => {
    setExpandedIndex(null);
    onExpandChange?.(null, null);
    requestAnimationFrame(() => {
      const focusable = stageRef.current?.querySelector<HTMLElement>("[tabindex='0']");
      focusable?.focus();
    });
  }, [onExpandChange]);

  const handleKeyCommand = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        if (enableExpand) {
          event.preventDefault();
          openExpand(currentIndex);
        }
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        triggerDismiss(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        if (!loop && dismissedCount > 0) {
          handlePrev();
        } else {
          triggerDismiss(-1);
        }
      } else if (event.key === "Home" || event.key.toLowerCase() === "r") {
        event.preventDefault();
        handleReset();
      }
    },
    [
      currentIndex,
      dismissedCount,
      enableExpand,
      handlePrev,
      handleReset,
      loop,
      openExpand,
      triggerDismiss,
    ]
  );

  const topEntry = visibleSlice[0];
  const expandedItem = expandedIndex !== null ? items[expandedIndex] : null;
  const stagePaddingBottom =
    Math.max(0, visibleSlice.length - 1) * resolvedSpacing;

  return (
    <div
      aria-labelledby={`${regionId}-status`}
      aria-roledescription="card stack"
      className={cn(
        "flex w-full flex-col items-center gap-6 select-none",
        className
      )}
      role="region"
    >
      <p aria-live="polite" className="sr-only" id={`${regionId}-status`}>
        {isExhausted
          ? `All ${items.length} cards dismissed. Activate reset to replay.`
          : topEntry
            ? `Card ${currentIndex + 1} of ${items.length}: ${topEntry.item.title ?? "Untitled"}`
            : "Empty stack"}
      </p>

      {/* 3D Perspective Stage */}
      <div
        className="relative flex w-full justify-center overflow-x-clip px-4 pt-4 sm:px-12"
        ref={stageRef}
        style={{
          paddingBottom: `${stagePaddingBottom + 16}px`,
          perspective: `${perspectiveDepth}px`,
        }}
      >
        <div
          className="relative"
          style={{
            height:
              typeof resolvedHeight === "number"
                ? `${resolvedHeight}px`
                : resolvedHeight,
            transformStyle: "preserve-3d",
            width: toCssSize(resolvedWidth),
          }}
        >
          {isExhausted ? (
            <motion.div
              animate={{ opacity: 1, scale: 1 }}
              className="bg-card/85 text-card-foreground flex size-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed p-6 text-center"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
            >
              <span className="bg-muted text-muted-foreground grid size-11 place-items-center rounded-full border">
                <RotateCcwIcon className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold">Stack reviewed</p>
                <p className="text-muted-foreground mt-1 text-xs">
                  All {items.length} cards dismissed.
                </p>
              </div>
              <button
                className="bg-foreground text-background mt-1 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-4 text-xs font-medium transition-opacity hover:opacity-90 outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                onClick={handleReset}
                type="button"
              >
                <RotateCcwIcon className="size-3.5" />
                Reset stack
              </button>
            </motion.div>
          ) : (
            visibleSlice
              .slice()
              .reverse()
              .map(({ depth, index, item }) => {
                const key = item.id ?? `${index}-${item.title ?? "card"}`;
                if (depth === 0) {
                  return (
                    <TopStackCard
                      animationSpeed={animationSpeed}
                      cardClassName={cardClassName}
                      cardWidthPx={numericWidth}
                      dragProgress={dragProgress}
                      dragSensitivity={resolvedSensitivity}
                      enableDrag={enableDrag}
                      enableExpand={enableExpand}
                      enableHoverTilt={enableHoverTilt}
                      externalDismiss={externalDismiss}
                      hoverProgress={hoverProgress}
                      item={item}
                      itemNumber={index + 1}
                      key={key}
                      onDismissComplete={handleDismissComplete}
                      onExpand={() => openExpand(index)}
                      onKeyCommand={handleKeyCommand}
                      reduceMotion={reduceMotion}
                      rotationIntensity={resolvedRotation}
                      swipeThreshold={swipeThreshold}
                      variant={variant}
                    />
                  );
                }
                return (
                  <BackStackCard
                    animationSpeed={animationSpeed}
                    cardClassName={cardClassName}
                    depth={depth}
                    dragProgress={dragProgress}
                    hoverProgress={hoverProgress}
                    item={item}
                    itemNumber={index + 1}
                    key={key}
                    onSelect={() => jumpToCard(index)}
                    reduceMotion={reduceMotion}
                    rotationIntensity={resolvedRotation}
                    stackSpacing={resolvedSpacing}
                    variant={variant}
                  />
                );
              })
          )}
        </div>
      </div>

      {/* Floating showcase toolbar */}
      {showControls && items.length > 0 && (
        <div className="bg-card/90 backdrop-blur-lg flex flex-wrap items-center justify-center gap-1 rounded-full border p-1 shadow-[0_8px_24px_-12px_rgba(17,19,24,0.2)] backdrop-blur-md">
          <button
            aria-label="Previous card"
            className="hover:bg-accent text-foreground inline-flex h-8 cursor-pointer items-center gap-1 rounded-full px-3 text-xs font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#386BFF] active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
            disabled={!loop && dismissedCount === 0}
            onClick={handlePrev}
            type="button"
          >
            <ChevronLeftIcon className="size-3.5" />
            <span>Prev</span>
          </button>

          <span className="text-muted-foreground min-w-11 text-center font-mono text-[11px] tabular-nums">
            {isExhausted
              ? `${items.length}/${items.length}`
              : `${currentIndex + 1}/${items.length}`}
          </span>

          <button
            aria-label="Dismiss top card"
            className="hover:bg-accent text-foreground inline-flex h-8 cursor-pointer items-center gap-1 rounded-full px-3 text-xs font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#386BFF] active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
            disabled={isExhausted}
            onClick={() => triggerDismiss(1)}
            type="button"
          >
            <span>{loop ? "Next" : "Swipe"}</span>
            <ChevronRightIcon className="size-3.5" />
          </button>

          <span aria-hidden="true" className="bg-border mx-0.5 h-4 w-px" />

          {enableExpand && !isExhausted && (
            <button
              aria-label="Expand active card"
              className="hover:bg-accent text-foreground inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#386BFF] active:scale-95"
              onClick={() => openExpand(currentIndex)}
              type="button"
            >
              <ExpandIcon className="size-3.5" />
              <span>Inspect</span>
            </button>
          )}

          <button
            aria-label={loop ? "Jump to start" : "Reset card stack"}
            className="hover:bg-accent text-muted-foreground hover:text-foreground inline-flex size-8 cursor-pointer items-center justify-center rounded-full transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#386BFF] active:scale-95"
            onClick={handleReset}
            title="Reset"
            type="button"
          >
            {loop ? (
              <ShuffleIcon className="size-3.5" />
            ) : (
              <RotateCcwIcon className="size-3.5" />
            )}
          </button>
        </div>
      )}

      <AnimatePresence>
        {expandedItem && expandedIndex !== null && (
          <ExpandedCardModal
            item={expandedItem}
            onClose={closeExpand}
            onNext={() => {
              const next = (expandedIndex + 1) % items.length;
              setExpandedIndex(next);
              onExpandChange?.(items[next], next);
            }}
            onPrev={() => {
              const prev = (expandedIndex - 1 + items.length) % items.length;
              setExpandedIndex(prev);
              onExpandChange?.(items[prev], prev);
            }}
            positionLabel={`${expandedIndex + 1} / ${items.length}`}
            reduceMotion={reduceMotion}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
