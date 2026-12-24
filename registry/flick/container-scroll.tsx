"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import type { MotionValue } from "motion/react";
import type { ReactNode, RefObject } from "react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type ContainerScrollFrame = "device" | "browser" | "minimal";

export interface ContainerScrollProps {
  /** URL or label displayed in the top bar when frame="browser". */
  browserLabel?: string;
  /** Content rendered inside the 3D rotating display frame. */
  children: ReactNode;
  /** Optional class name for the outer scroll section. */
  className?: string;
  /** Optional class name for the inner 3D frame container. */
  frameClassName?: string;
  /** Expand the stage across the full available container width instead of max-w-5xl. */
  fullWidth?: boolean;
  /** Visual bezel style around children: "device" | "browser" | "minimal". */
  frame?: ContainerScrollFrame;
  /** Vertical pixel travel applied to the header block as scroll progresses (default 64). */
  headerTravel?: number;
  /** Optional external scroll container ref when embedded inside a scrollable box. */
  scrollContainerRef?: RefObject<HTMLElement | null>;
  /** CSS perspective depth in px (default 1000). */
  perspective?: number;
  /** Optional controlled progress (0 = pitched back, 1 = flat/settled). Overrides scroll tracking when set. */
  progress?: number;
  /** Starting 3D pitch angle in degrees (default 22). */
  startAngle?: number;
  /** Hero heading / intro block rendered above the 3D frame. */
  titleComponent?: ReactNode;
  /** Optional class name overriding the inner viewport height/shape. */
  viewportClassName?: string;
}

const SPRING = { damping: 28, mass: 0.55, stiffness: 220 };

/**
 * 3D scroll-driven hero container that tilts a framed surface from an angled
 * perspective flat toward the viewer as the page (or scroll container) moves.
 */
export const ContainerScroll = ({
  browserLabel = "app.flick-ui.dev",
  children,
  className,
  frame = "device",
  frameClassName,
  fullWidth = false,
  headerTravel = 64,
  perspective = 1000,
  progress,
  scrollContainerRef,
  startAngle = 22,
  titleComponent,
  viewportClassName,
}: ContainerScrollProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) {
      return;
    }
    const update = () => setIsMobile(el.clientWidth < 640);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
    offset: ["start 85%", "center center"],
    target: sectionRef,
  });

  const controlled = useMotionValue(progress ?? 0);
  useEffect(() => {
    if (progress !== undefined) {
      controlled.set(progress);
    }
  }, [controlled, progress]);

  const activeSource: MotionValue<number> =
    progress !== undefined ? controlled : scrollYProgress;

  const smoothProgress = useSpring(
    activeSource,
    reduceMotion ? { duration: 0 } : SPRING
  );

  const rotateX = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [startAngle, 0]
  );

  const scale = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [1, 1] : isMobile ? [0.92, 1] : [1.04, 1]
  );

  const translateY = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [24, 0]
  );

  const headerY = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -headerTravel]
  );

  const headerOpacity = useTransform(smoothProgress, [0, 0.35], [0.85, 1]);

  // Subtle top specular sheen shifts across the glass/bezel as it levels flat
  const sheenY = useTransform(smoothProgress, [0, 1], [-18, 12]);
  const sheenOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.35, 0.22, 0.08]);

  const cardTransform = useMotionTemplate`translate3d(0, ${translateY}px, 0) rotateX(${rotateX}deg) scale(${scale})`;
  const headerTransform = useMotionTemplate`translate3d(0, ${headerY}px, 0)`;
  const sheenTransform = useMotionTemplate`translate3d(0, ${sheenY}%, 0)`;

  return (
    <div
      className={cn(
        "@container relative flex w-full flex-col items-center justify-center overflow-x-clip px-3 py-10 @sm:px-6 @sm:py-16",
        className
      )}
      ref={sectionRef}
    >
      <div
        className={cn(
          "relative flex w-full flex-col items-center",
          fullWidth ? "max-w-full" : "max-w-5xl"
        )}
        style={{ perspective: `${perspective}px` }}
      >
        {titleComponent && (
          <motion.div
            className="mx-auto w-full max-w-3xl text-center will-change-transform"
            style={{
              opacity: headerOpacity,
              transform: headerTransform,
            }}
          >
            {titleComponent}
          </motion.div>
        )}

        <motion.div
          className={cn(
            "relative mt-5 w-full origin-center will-change-transform @sm:mt-9",
            !fullWidth && "max-w-4xl",
            frame === "device" &&
              "rounded-[24px] border border-black/30 bg-gradient-to-b from-zinc-500 via-zinc-900 to-zinc-700 p-2 ring-1 ring-black/15 shadow-[inset_0_1px_1px_#fff6,0_32px_80px_-20px_rgb(15_23_42/0.45)] ring-1 ring-inset ring-white/15 @sm:rounded-[30px] @sm:p-3.5 dark:border-white/15 dark:shadow-[0_40px_90px_-18px_rgb(0_0_0/0.8)]",
            frame === "browser" &&
              "bg-card overflow-hidden rounded-2xl border shadow-[inset_0_1px_1px_#fff6,0_32px_80px_-20px_rgb(15_23_42/0.35)] dark:shadow-[0_40px_90px_-18px_rgb(0_0_0/0.75)]",
            frame === "minimal" &&
              "bg-card overflow-hidden rounded-2xl border shadow-[0_24px_60px_-20px_rgb(15_23_42/0.26)] dark:shadow-[0_30px_70px_-16px_rgb(0_0_0/0.7)]",
            frameClassName
          )}
          style={{
            transform: cardTransform,
            transformStyle: "preserve-3d",
          }}
        >
          {/* Optional device camera notch dot */}
          {frame === "device" && (
            <div
              aria-hidden="true"
              className="mx-auto mb-1.5 hidden h-1 w-10 rounded-full bg-white/15 @sm:mb-2 @sm:block"
            />
          )}

          {/* Optional browser window chrome */}
          {frame === "browser" && (
            <div className="bg-muted/60 flex items-center justify-between gap-3 border-b px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-foreground/20" />
                <span className="size-2.5 rounded-full bg-foreground/20" />
                <span className="size-2.5 rounded-full bg-foreground/20" />
              </div>
              <span className="bg-background text-muted-foreground max-w-[14rem] truncate rounded-md border px-3 py-0.5 font-mono text-[11px]">
                {browserLabel}
              </span>
              <span className="w-8" aria-hidden="true" />
            </div>
          )}

          {/* Inner screen canvas */}
          <div
            className={cn(
              "bg-background relative w-full overflow-hidden",
              frame === "device" && "rounded-[16px] border border-white/10 @sm:rounded-[20px]",
              viewportClassName ?? "h-[20rem] @sm:h-[26rem] @lg:h-[32rem]"
            )}
          >
            {children}

            {/* Dynamic surface reflection sweeping as angle levels out */}
            {!reduceMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/25 to-transparent"
                style={{
                  opacity: sheenOpacity,
                  transform: sheenTransform,
                }}
              />
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
