"use client";

import { RotateCwIcon } from "lucide-react";
import {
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
import { useCallback, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type FlikShutterMode = "peek" | "flip" | "split";
export type FlikShutterOrientation = "vertical" | "horizontal";

export interface FlikShutterProps {
  /** Back face label / badge shown in the default overlay. */
  backBadge?: string;
  /** Custom JSX rendered across the back face of the shutter. */
  backContent?: ReactNode;
  /** Back face image URL (revealed on peek or flip). */
  backImage?: string;
  /** Alt text for the back image. */
  backImageAlt?: string;
  /** Back face heading shown when backContent is not provided. */
  backTitle?: string;
  /** Optional class name for the outer container. */
  className?: string;
  /** Initial flipped state (false = front face, true = back face). */
  defaultFlipped?: boolean;
  /** Front face badge shown in the default overlay. */
  frontBadge?: string;
  /** Custom JSX rendered across the front face of the shutter. */
  frontContent?: ReactNode;
  /** Front face image URL. */
  frontImage?: string;
  /** Alt text for the front image. */
  frontImageAlt?: string;
  /** Front face heading shown when frontContent is not provided. */
  frontTitle?: string;
  /** Card height in px or CSS length (default 360). */
  height?: number | string;
  /** Interaction mode: "peek" (pointer louver wave + click flip), "flip" (domino flip), or "split" (angled architectural blinds that straighten on hover). */
  mode?: FlikShutterMode;
  /** Fired whenever the card flips between front and back. */
  onFlipChange?: (flipped: boolean) => void;
  /** Direction of the rotating slats: "vertical" or "horizontal". */
  orientation?: FlikShutterOrientation;
  /** Maximum peek angle in degrees when pointer sweeps in "peek" mode (default 145). */
  peekAngle?: number;
  /** Show the corner flip indicator pill (default true). */
  showToggle?: boolean;
  /** Number of 3D rotating louver slats (default 10). */
  slats?: number;
  /** Domino stagger delay per slat in milliseconds during full flips (default 28). */
  staggerMs?: number;
  /** Card width in px or CSS length (default "100%"). */
  width?: number | string;
}

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

/* ---------- Full-bleed face canvas sliced cleanly inside each slat ---------- */

const FaceCanvas = ({
  badge,
  content,
  image,
  imageAlt,
  index,
  orientation,
  slats,
  title,
  tone,
}: {
  badge?: string;
  content?: ReactNode;
  image?: string;
  imageAlt?: string;
  index: number;
  orientation: FlikShutterOrientation;
  slats: number;
  title?: string;
  tone: "front" | "back";
}) => {
  const isVertical = orientation === "vertical";

  const sliceStyle = isVertical
    ? {
        height: "100%",
        left: `${-index * 100}%`,
        top: 0,
        width: `${slats * 100}%`,
      }
    : {
        height: `${slats * 100}%`,
        left: 0,
        top: `${-index * 100}%`,
        width: "100%",
      };

  return (
    <div
      className={cn(
        "pointer-events-none absolute overflow-hidden select-none",
        tone === "front" ? "bg-slate-900 text-white" : "bg-slate-950 text-white"
      )}
      style={sliceStyle}
    >
      {image && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={imageAlt ?? title ?? ""}
            className="absolute inset-0 size-full object-cover"
            draggable={false}
            src={image}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"
          />
        </>
      )}

      {content ? (
        <div className="relative size-full">{content}</div>
      ) : (
        (badge || title) && (
          <div className="relative flex size-full flex-col justify-between p-5 sm:p-6">
            <div>
              {badge && (
                <span className="inline-block rounded-full border border-white/20 bg-black/60 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-white/95 uppercase backdrop-blur-sm">
                  {badge}
                </span>
              )}
            </div>
            {title && (
              <p className="max-w-md text-xl font-semibold tracking-tight text-white text-balance sm:text-2xl">
                {title}
              </p>
            )}
          </div>
        )
      )}
    </div>
  );
};

/* ---------- Single 3D louver slat ---------- */

interface SlatProps {
  backBadge?: string;
  backContent?: ReactNode;
  backImage?: string;
  backImageAlt?: string;
  backTitle?: string;
  flipped: boolean;
  frontBadge?: string;
  frontContent?: ReactNode;
  frontImage?: string;
  frontImageAlt?: string;
  frontTitle?: string;
  hovering: MotionValue<number>;
  index: number;
  mode: FlikShutterMode;
  orientation: FlikShutterOrientation;
  peekAngle: number;
  pointerPos: MotionValue<number>;
  reduceMotion: boolean;
  slats: number;
  staggerMs: number;
}

const ShutterSlat = ({
  backBadge,
  backContent,
  backImage,
  backImageAlt,
  backTitle,
  flipped,
  frontBadge,
  frontContent,
  frontImage,
  frontImageAlt,
  frontTitle,
  hovering,
  index,
  mode,
  orientation,
  peekAngle,
  pointerPos,
  reduceMotion,
  slats,
  staggerMs,
}: SlatProps) => {
  const centerNorm = (index + 0.5) / slats;
  const isVertical = orientation === "vertical";

  // Dynamic pointer wave offset (runs purely in MotionValues with zero re-renders)
  const targetOffset = useTransform(
    [pointerPos, hovering],
    ([pos, hover]: number[]) => {
      if (reduceMotion) {
        return 0;
      }

      if (mode === "split") {
        // Architectural half-open slats that snap flat to 0° when hovered
        return (1 - hover) * (flipped ? -36 : 36);
      }

      if (mode === "peek" && hover > 0.01 && pos >= 0) {
        const dist = Math.abs(pos - centerNorm);
        const radius = 0.28;
        if (dist < radius) {
          const wave = 0.5 * (1 + Math.cos((Math.PI * dist) / radius));
          const delta = peekAngle * wave * hover;
          return flipped ? -delta : delta;
        }
      }

      return 0;
    }
  );

  const smoothOffset = useSpring(
    targetOffset,
    reduceMotion
      ? { duration: 0 }
      : { damping: 24, mass: 0.65, stiffness: 280 }
  );

  // Domino cascade delay when toggling full flip
  const cascadeDelay = reduceMotion
    ? 0
    : (flipped ? index : slats - 1 - index) * (staggerMs / 1000);

  const flipAngle = flipped ? 180 : 0;

  return (
    <div className="relative size-full [perspective:1200px]">
      <motion.div
        animate={
          isVertical
            ? { rotateY: flipAngle }
            : { rotateX: flipAngle }
        }
        className="relative size-full"
        initial={false}
        style={{ transformStyle: "preserve-3d" }}
        transition={{
          delay: cascadeDelay,
          duration: reduceMotion ? 0.16 : 0.46,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <motion.div
          className="relative size-full"
          style={{
            rotateX: isVertical ? 0 : smoothOffset,
            rotateY: isVertical ? smoothOffset : 0,
            transformStyle: "preserve-3d",
          }}
        >
          {/* Front louver face */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ backfaceVisibility: "hidden" }}
          >
            <FaceCanvas
              badge={frontBadge}
              content={frontContent}
              image={frontImage}
              imageAlt={frontImageAlt}
              index={index}
              orientation={orientation}
              slats={slats}
              title={frontTitle}
              tone="front"
            />
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0",
                isVertical
                  ? "border-r border-white/10"
                  : "border-b border-white/10"
              )}
            />
          </div>

          {/* Back louver face (180° rotated) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              backfaceVisibility: "hidden",
              transform: isVertical ? "rotateY(180deg)" : "rotateX(180deg)",
            }}
          >
            <FaceCanvas
              badge={backBadge}
              content={backContent}
              image={backImage}
              imageAlt={backImageAlt}
              index={index}
              orientation={orientation}
              slats={slats}
              title={backTitle}
              tone="back"
            />
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0",
                isVertical
                  ? "border-r border-white/10"
                  : "border-b border-white/10"
              )}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

/* ---------- Main FlikShutter component ---------- */

/**
 * Interactive 3D louver shutter card. Sweeping the pointer ripples nearby slats
 * open to reveal the reverse layer underneath, and clicking triggers a cascading
 * domino flip across every slat.
 */
export const FlikShutter = ({
  backBadge = "After",
  backContent,
  backImage,
  backImageAlt,
  backTitle,
  className,
  defaultFlipped = false,
  frontBadge = "Before",
  frontContent,
  frontImage,
  frontImageAlt,
  frontTitle,
  height = 360,
  mode = "peek",
  onFlipChange,
  orientation = "vertical",
  peekAngle = 145,
  showToggle = true,
  slats = 10,
  staggerMs = 28,
  width = "100%",
}: FlikShutterProps) => {
  const reduceMotion = useReducedMotion() ?? false;
  const statusId = useId();
  const stageRef = useRef<HTMLDivElement>(null);

  const [flipped, setFlipped] = useState(defaultFlipped);

  const pointerPos = useMotionValue(-1);
  const hovering = useMotionValue(0);

  const safeSlats = clamp(Math.round(slats), 3, 20);
  const isVertical = orientation === "vertical";

  const toggleFlip = useCallback(() => {
    setFlipped((prev) => {
      const next = !prev;
      onFlipChange?.(next);
      return next;
    });
  }, [onFlipChange]);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !stageRef.current) {
      return;
    }
    const rect = stageRef.current.getBoundingClientRect();
    const norm = isVertical
      ? (e.clientX - rect.left) / rect.width
      : (e.clientY - rect.top) / rect.height;
    pointerPos.set(clamp(norm, 0, 1));
    hovering.set(1);
  };

  const handlePointerLeave = () => {
    hovering.set(0);
    pointerPos.set(-1);
  };

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      hovering.set(1);
      const prev = pointerPos.get();
      pointerPos.set(prev < 0 ? 0.2 : clamp(prev + 0.16, 0, 1));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      hovering.set(1);
      const prev = pointerPos.get();
      pointerPos.set(prev < 0 ? 0.8 : clamp(prev - 0.16, 0, 1));
    }
  };

  const activeTitle = flipped ? backTitle ?? "Back view" : frontTitle ?? "Front view";

  return (
    <div
      aria-label={`${activeTitle}. Hover to ripple slats or press Enter to flip.`}
      aria-pressed={flipped}
      className={cn(
        "group relative max-w-full cursor-pointer overflow-hidden rounded-2xl border shadow-[0_2px_4px_#0002,0_18px_30px_-14px_#0006] outline-none select-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
        className
      )}
      onBlur={handlePointerLeave}
      onClick={toggleFlip}
      onKeyDown={handleKeyDown}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      ref={stageRef}
      role="button"
      style={{
        height: typeof height === "number" ? `${height}px` : height,
        width: typeof width === "number" ? `min(100%, ${width}px)` : width,
      }}
      tabIndex={0}
    >
      <span aria-live="polite" className="sr-only" id={statusId}>
        Showing {flipped ? "back" : "front"} face: {activeTitle}
      </span>

      <div
        className="grid size-full"
        style={
          isVertical
            ? { gridTemplateColumns: `repeat(${safeSlats}, minmax(0, 1fr))` }
            : { gridTemplateRows: `repeat(${safeSlats}, minmax(0, 1fr))` }
        }
      >
        {Array.from({ length: safeSlats }, (_, index) => (
          <ShutterSlat
            backBadge={backBadge}
            backContent={backContent}
            backImage={backImage}
            backImageAlt={backImageAlt}
            backTitle={backTitle}
            flipped={flipped}
            frontBadge={frontBadge}
            frontContent={frontContent}
            frontImage={frontImage}
            frontImageAlt={frontImageAlt}
            frontTitle={frontTitle}
            hovering={hovering}
            index={index}
            key={index}
            mode={mode}
            orientation={orientation}
            peekAngle={peekAngle}
            pointerPos={pointerPos}
            reduceMotion={reduceMotion}
            slats={safeSlats}
            staggerMs={staggerMs}
          />
        ))}
      </div>

      {/* Subtle corner flip pill */}
      {showToggle && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-2.5 py-1 font-mono text-[10px] font-medium text-white/90 backdrop-blur-sm transition-transform group-hover:scale-105"
        >
          <RotateCwIcon
            className={cn(
              "size-3 transition-transform duration-300",
              flipped && "rotate-180"
            )}
          />
          {flipped ? "Back" : "Flip"}
        </span>
      )}
    </div>
  );
};
