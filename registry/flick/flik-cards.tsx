"use client";

import { ArrowUpRightIcon, LayersIcon, SparklesIcon } from "lucide-react";
import {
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
import { useCallback, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type FlikCardVariant = "crosshair" | "prism" | "hinge" | "matrix";

export interface FlikCardProps {
  /** Accent hex color for perimeter beam, brackets, or active highlights (default "#2563eb"). */
  accent?: string;
  /** Optional eyebrow or category badge. */
  badge?: string;
  /** Optional custom content replacing the default card interior. */
  children?: ReactNode;
  /** Optional class names for the card root. */
  className?: string;
  /** Supporting description text. */
  description?: string;
  /** Optional footer metadata or action label. */
  footer?: string;
  /** Optional background or cover image URL. */
  image?: string;
  /** Alt text for the image. */
  imageAlt?: string;
  /** Click handler (for hinge variant, clicking toggles open unless onClick is handled separately). */
  onClick?: () => void;
  /** Secondary panel revealed when the "hinge" variant swings open. */
  revealContent?: ReactNode;
  /** Maximum 3D tilt angle in degrees (default 10). */
  tilt?: number;
  /** Primary card heading. */
  title?: string;
  /** Creative card architecture variant. */
  variant?: FlikCardVariant;
}

const SPRING = { damping: 24, mass: 0.65, stiffness: 260 };

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

/* ---------- Variant 1: Crosshair Blueprint Card (perimeter light beam + expanding corner brackets) ---------- */

const CrosshairCard = ({
  accent = "#2563eb",
  badge,
  children,
  className,
  description,
  footer,
  onClick,
  title,
}: FlikCardProps) => {
  const reduceMotion = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, SPRING);
  const sy = useSpring(py, SPRING);

  const spotLeft = useTransform(sx, (v) => `${v * 100}%`);
  const spotTop = useTransform(sy, (v) => `${v * 100}%`);
  const borderBg = useMotionTemplate`radial-gradient(240px circle at ${spotLeft} ${spotTop}, ${accent}, transparent 72%)`;

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) {
      return;
    }
    const r = ref.current.getBoundingClientRect();
    px.set(clamp((e.clientX - r.left) / r.width, 0, 1));
    py.set(clamp((e.clientY - r.top) / r.height, 0, 1));
  };

  return (
    <motion.div
      className={cn(
        "group bg-border/80 relative overflow-hidden rounded-2xl p-px transition-shadow duration-300",
        hovered && "shadow-[0_22px_44px_-19px_rgb(30_64_175/0.36)]",
        className
      )}
      onClick={onClick}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          setHovered(true);
        }
      }}
      onPointerLeave={() => setHovered(false)}
      onPointerMove={onMove}
      ref={ref}
      whileHover={reduceMotion ? undefined : { y: -3 }}
    >
      {/* Pointer-tracking perimeter beam */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: borderBg,
          opacity: hovered ? 1 : 0,
        }}
      />

      <div className="bg-card text-card-foreground relative flex h-full min-h-[16.5rem] flex-col justify-between overflow-hidden rounded-[15px] p-5 sm:p-6">
        {/* Expanding precision registration brackets */}
        {(
          [
            "top-3 left-3 border-t border-l",
            "top-3 right-3 border-t border-r",
            "bottom-3 left-3 border-b border-l",
            "bottom-3 right-3 border-b border-r",
          ] as const
        ).map((pos, i) => {
          const dx = i % 2 === 0 ? -3 : 3;
          const dy = i < 2 ? -3 : 3;
          return (
            <motion.span
              animate={
                hovered && !reduceMotion
                  ? { opacity: 1, x: dx, y: dy }
                  : { opacity: 0.35, x: 0, y: 0 }
              }
              aria-hidden="true"
              className={cn("pointer-events-none absolute size-2.5", pos)}
              key={pos}
              style={{ borderColor: hovered ? accent : "currentColor" }}
              transition={{ duration: 0.2 }}
            />
          );
        })}

        {children ?? (
          <>
            <div>
              {badge && (
                <span className="bg-muted/80 text-muted-foreground inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase">
                  <span
                    className="size-1.5 rounded-full"
                    style={{ backgroundColor: accent }}
                  />
                  {badge}
                </span>
              )}
              {title && (
                <h3 className="mt-3.5 text-lg font-semibold tracking-tight text-balance">
                  {title}
                </h3>
              )}
              {description && (
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed text-pretty">
                  {description}
                </p>
              )}
            </div>

            {footer && (
              <div className="text-muted-foreground mt-5 flex items-center justify-between border-t pt-3 font-mono text-[11px]">
                <span>{footer}</span>
                <ArrowUpRightIcon className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            )}
          </>
        )}
      </div>
    </motion.div>
  );
};

/* ---------- Variant 2: Prism Refraction Card (diagonal light sweep + photo zoom + sliding caption) ---------- */

const PrismCard = ({
  badge,
  children,
  className,
  description,
  footer,
  image,
  imageAlt,
  onClick,
  tilt = 9,
  title,
}: FlikCardProps) => {
  const reduceMotion = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rx = useSpring(0, SPRING);
  const ry = useSpring(0, SPRING);
  const prismX = useSpring(-120, SPRING);

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) {
      return;
    }
    const r = ref.current.getBoundingClientRect();
    const nx = clamp((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5);
    const ny = clamp((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5);
    if (!reduceMotion) {
      rx.set(-ny * tilt * 2);
      ry.set(nx * tilt * 2);
      prismX.set(nx * 260);
    }
  };

  const reset = () => {
    setHovered(false);
    rx.set(0);
    ry.set(0);
    prismX.set(-120);
  };

  const cardTransform = useMotionTemplate`perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  const prismTransform = useMotionTemplate`translate3d(${prismX}px, 0, 0) rotate(22deg)`;

  return (
    <motion.div
      className={cn(
        "group relative min-h-[16.5rem] overflow-hidden rounded-2xl border border-white/15 bg-slate-950 text-white shadow-xl select-none",
        className
      )}
      onClick={onClick}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          setHovered(true);
        }
      }}
      onPointerLeave={reset}
      onPointerMove={onMove}
      ref={ref}
      style={{ transform: cardTransform, transformStyle: "preserve-3d" }}
    >
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt={imageAlt ?? title ?? ""}
          className={cn(
            "absolute inset-0 size-full object-cover transition-transform duration-500 ease-out",
            hovered && !reduceMotion && "scale-105"
          )}
          draggable={false}
          src={image}
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15"
      />

      {/* Diagonal optical prism streak */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-20 left-1/2 w-24 -translate-x-1/2 bg-gradient-to-r from-transparent via-sky-300/25 to-transparent transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            transform: prismTransform,
          }}
        />
      )}

      {/* Subtle chromatic rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/25 transition-colors group-hover:ring-sky-300/45"
      />

      <div
        className="relative flex h-full min-h-[16.5rem] flex-col justify-between p-5 sm:p-6"
        style={{ transform: "translateZ(20px)" }}
      >
        {children ?? (
          <>
            <div className="flex items-center justify-between gap-2">
              {badge ? (
                <span className="rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-white/95 uppercase backdrop-blur-md">
                  {badge}
                </span>
              ) : (
                <span />
              )}
              <SparklesIcon className="size-4 text-white/70 transition-transform duration-300 group-hover:rotate-12 group-hover:text-sky-300" />
            </div>

            <div>
              {title && (
                <h3 className="text-lg font-semibold tracking-tight text-white text-balance">
                  {title}
                </h3>
              )}
              {description && (
                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-white/75 text-pretty">
                  {description}
                </p>
              )}
              {footer && (
                <p className="mt-3 border-t border-white/15 pt-2.5 font-mono text-[11px] text-white/75">
                  {footer}
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
};

/* ---------- Variant 3: 3D Hinged Studio Cover Card (swings open on hover/click to reveal backstage layer) ---------- */

const HingeCard = ({
  badge,
  className,
  description,
  footer,
  image,
  imageAlt,
  revealContent,
  title,
}: FlikCardProps) => {
  const reduceMotion = useReducedMotion() ?? false;
  const [open, setOpen] = useState(false);

  const toggle = useCallback(() => setOpen((v) => !v), []);

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div
      aria-expanded={open}
      aria-label={`${title ?? "Hinged card"}. Press Enter or click to swing cover open.`}
      className={cn(
        "relative min-h-[16.5rem] cursor-pointer rounded-2xl [perspective:1100px] outline-none select-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
        className
      )}
      onClick={toggle}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
    >
      {/* Recessed backstage panel revealed underneath */}
      <div className="bg-muted/80 text-foreground absolute inset-0 flex flex-col justify-between rounded-2xl border p-5 shadow-inner sm:p-6">
        {revealContent ?? (
          <>
            <div className="flex items-center justify-between gap-2">
              <span className="text-primary font-mono text-[10px] font-semibold tracking-wider uppercase">
                Backstage layer
              </span>
              <span className="text-muted-foreground font-mono text-[10px]">
                Click to close
              </span>
            </div>
            <div>
              <p className="text-base font-semibold tracking-tight">
                {title ?? "Hidden Specs"}
              </p>
              <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
                {description ??
                  "Use this recessed compartment for metrics, pricing breakdowns, or copyable tokens."}
              </p>
            </div>
            <div className="border-border/80 flex items-center justify-between border-t pt-2.5 font-mono text-[11px]">
              <span className="text-muted-foreground">{footer ?? "Hinge angle · 108°"}</span>
              <span className="text-blue-600 dark:text-blue-400">Open ↺</span>
            </div>
          </>
        )}
      </div>

      {/* Top hinged 3D door leaf */}
      <motion.div
        animate={
          reduceMotion
            ? { opacity: open ? 0.08 : 1 }
            : {
                rotateX: open ? 104 : 0,
                y: open ? -6 : 0,
              }
        }
        className="bg-card text-card-foreground absolute inset-0 origin-top overflow-hidden rounded-2xl border shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]"
        style={{
          backfaceVisibility: "hidden",
          transformStyle: "preserve-3d",
        }}
        transition={
          reduceMotion
            ? { duration: 0.16 }
            : { damping: 22, mass: 0.75, stiffness: 220, type: "spring" }
        }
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
              className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/20"
            />
          </>
        )}

        <div
          className={cn(
            "relative flex size-full flex-col justify-between p-5 sm:p-6",
            image && "text-white"
          )}
        >
          <div className="flex items-center justify-between gap-2">
            {badge ? (
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase",
                  image
                    ? "border border-white/20 bg-black/45 text-white backdrop-blur-sm"
                    : "bg-muted text-muted-foreground border"
                )}
              >
                {badge}
              </span>
            ) : (
              <span />
            )}
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px]",
                image
                  ? "border border-white/20 bg-black/45 text-white/85"
                  : "bg-muted text-muted-foreground border"
              )}
            >
              <LayersIcon className="size-3" />
              Lift
            </span>
          </div>

          <div>
            {title && (
              <h3 className="text-lg font-semibold tracking-tight text-balance">
                {title}
              </h3>
            )}
            {description && (
              <p
                className={cn(
                  "mt-1.5 line-clamp-2 text-sm leading-relaxed text-pretty",
                  image ? "text-white/75" : "text-muted-foreground"
                )}
              >
                {description}
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/* ---------- Variant 4: Matrix Signal Card (pointer-illuminated dot matrix + floating foreground badge) ---------- */

const MatrixCard = ({
  accent = "#2563eb",
  badge,
  children,
  className,
  description,
  footer,
  onClick,
  title,
}: FlikCardProps) => {
  const reduceMotion = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(120);
  const my = useMotionValue(90);
  const sx = useSpring(mx, SPRING);
  const sy = useSpring(my, SPRING);

  const mask = useMotionTemplate`radial-gradient(150px circle at ${sx}px ${sy}px, #000 0%, transparent 100%)`;

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) {
      return;
    }
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <motion.div
      className={cn(
        "group bg-card text-card-foreground relative flex min-h-[16.5rem] flex-col justify-between overflow-hidden rounded-2xl border p-5 shadow-xs sm:p-6",
        className
      )}
      onClick={onClick}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          setHovered(true);
        }
      }}
      onPointerLeave={() => setHovered(false)}
      onPointerMove={onMove}
      ref={ref}
      whileHover={reduceMotion ? undefined : { y: -2 }}
    >
      {/* Subtle static base matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_22%,transparent)_1px,transparent_1px)] [background-size:14px_14px]"
      />

      {/* Pointer-revealed illuminated accent matrix */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            WebkitMaskImage: mask,
            backgroundImage: `radial-gradient(${accent} 1.4px, transparent 1.4px)`,
            backgroundSize: "14px 14px",
            maskImage: mask,
            opacity: hovered ? 0.95 : 0,
          }}
        />
      )}

      {/* Soft top vignette so text always stays ultra-legible */}
      <div
        aria-hidden="true"
        className="from-card/90 via-card/65 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent"
      />

      <div className="relative flex flex-1 flex-col justify-between">
        {children ?? (
          <>
            <div>
              {badge && (
                <span className="bg-background/90 text-foreground inline-block rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase shadow-xs">
                  {badge}
                </span>
              )}
              {title && (
                <h3 className="mt-3.5 text-lg font-semibold tracking-tight text-balance">
                  {title}
                </h3>
              )}
              {description && (
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed text-pretty">
                  {description}
                </p>
              )}
            </div>

            {footer && (
              <div className="border-border/80 mt-5 flex items-center justify-between border-t pt-3 font-mono text-[11px]">
                <span className="text-muted-foreground">{footer}</span>
                <span
                  className="size-2 rounded-full transition-transform duration-200 group-hover:scale-125"
                  style={{ backgroundColor: accent }}
                />
              </div>
            )}
          </>
        )}
      </div>
    </motion.div>
  );
};

/* ---------- Unified FlikCard export ---------- */

/**
 * Creative collection of 4 distinct animated card architectures ("crosshair",
 * "prism", "hinge", and "matrix") built for modern product showcases, grids,
 * and interactive marketing surfaces.
 */
export const FlikCard = ({
  variant = "crosshair",
  ...props
}: FlikCardProps) => {
  switch (variant) {
    case "prism":
      return <PrismCard {...props} />;
    case "hinge":
      return <HingeCard {...props} />;
    case "matrix":
      return <MatrixCard {...props} />;
    case "crosshair":
    default:
      return <CrosshairCard {...props} />;
  }
};
