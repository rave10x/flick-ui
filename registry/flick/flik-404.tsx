"use client";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CompassIcon,
  HomeIcon,
  RefreshCwIcon,
} from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
} from "motion/react";
import Link from "next/link";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type Flik404Variant = "editorial" | "portal" | "minimal";

export interface Flik404Link {
  description?: string;
  href: string;
  label: string;
}

export interface Flik404Props {
  /** Primary button href (default "/"). */
  backHref?: string;
  /** Primary button label (default "Back home"). */
  backLabel?: string;
  /** Optional class names for the outer page section. */
  className?: string;
  /** Status code shown on the page (default "404"). */
  code?: string;
  /** Dark-mode artwork URL (default "/404/portal-dark.jpg"). */
  darkImage?: string;
  /** Supporting message explaining the missing route. */
  description?: string;
  /** Optional extra actions rendered beside the primary buttons. */
  extraAction?: ReactNode;
  /** Light-mode artwork URL (default "/404/sculpt-light.jpg"). */
  image?: string;
  /** Suggested destination links shown below the message. */
  links?: Flik404Link[];
  /** Visual layout preset: "editorial" | "portal" | "minimal". */
  variant?: Flik404Variant;
  /** Main headline. */
  title?: string;
}

const DEFAULT_LINKS: Flik404Link[] = [
  {
    description: "Browse 75+ animated primitives",
    href: "/components/slide-to-confirm",
    label: "Components",
  },
  {
    description: "Drop-in marketing sections",
    href: "/blocks",
    label: "Blocks",
  },
  {
    description: "Complete Next.js starter pages",
    href: "/templates",
    label: "Templates",
  },
];

const SPRING = { damping: 24, mass: 0.7, stiffness: 240 };

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

/* ---------- Interactive 3D Artwork Frame ---------- */

const ArtworkFrame = ({
  alt,
  className,
  darkImage,
  forceDark = false,
  image,
  reduceMotion,
}: {
  alt: string;
  className?: string;
  darkImage: string;
  forceDark?: boolean;
  image: string;
  reduceMotion: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rx = useSpring(0, SPRING);
  const ry = useSpring(0, SPRING);
  const spotX = useSpring(50, SPRING);
  const spotY = useSpring(50, SPRING);

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) {
      return;
    }
    const r = ref.current.getBoundingClientRect();
    const nx = clamp((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5);
    const ny = clamp((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5);
    if (!reduceMotion) {
      rx.set(-ny * 12);
      ry.set(nx * 12);
    }
    spotX.set((nx + 0.5) * 100);
    spotY.set((ny + 0.5) * 100);
  };

  const reset = () => {
    setHovered(false);
    rx.set(0);
    ry.set(0);
  };

  const transform = useMotionTemplate`perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  const sheen = useMotionTemplate`radial-gradient(240px circle at ${spotX}% ${spotY}%, rgba(255,255,255,0.2), transparent 72%)`;

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-3xl border shadow-[0_30px_75px_-22px_#02061766] select-none",
        forceDark
          ? "border-white/15 bg-[#0b0e17]"
          : "border-border bg-card dark:border-white/15",
        className
      )}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          setHovered(true);
        }
      }}
      onPointerLeave={reset}
      onPointerMove={onMove}
      ref={ref}
      style={{ transform, transformStyle: "preserve-3d" }}
    >
      {forceDark ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt={alt}
          className={cn(
            "size-full object-cover transition-transform duration-500 ease-out",
            hovered && !reduceMotion && "scale-[1.03]"
          )}
          draggable={false}
          src={darkImage}
        />
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={alt}
            className={cn(
              "size-full object-cover transition-transform duration-500 ease-out dark:hidden",
              hovered && !reduceMotion && "scale-[1.03]"
            )}
            draggable={false}
            src={image}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={alt}
            className={cn(
              "hidden size-full object-cover transition-transform duration-500 ease-out dark:block",
              hovered && !reduceMotion && "scale-[1.03]"
            )}
            draggable={false}
            src={darkImage}
          />
        </>
      )}

      {/* Dynamic spotlight sheen */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: sheen,
            opacity: hovered ? 1 : 0,
          }}
        />
      )}

      {/* Subtle corner registration ticks */}
      {(
        [
          "top-3.5 left-3.5 border-t border-l",
          "top-3.5 right-3.5 border-t border-r",
          "bottom-3.5 left-3.5 border-b border-l",
          "bottom-3.5 right-3.5 border-b border-r",
        ] as const
      ).map((pos) => (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute size-2.5",
            forceDark
              ? "border-white/30"
              : "border-black/25 dark:border-white/30",
            pos
          )}
          key={pos}
        />
      ))}
    </motion.div>
  );
};

/* ---------- Main Flik404 Component ---------- */

/**
 * Custom 404 not-found experience pairing Nano Banana 3D architectural visuals,
 * pointer-tilt artwork framing, quick destination routing, and light/dark modes.
 */
export const Flik404 = ({
  backHref = "/",
  backLabel = "Back home",
  className,
  code = "404",
  darkImage = "/404/portal-dark.jpg",
  description = "The page you are looking for was moved, renamed, or never existed in this coordinate space.",
  extraAction,
  image = "/404/sculpt-light.jpg",
  links = DEFAULT_LINKS,
  title = "This doorway leads nowhere.",
  variant = "editorial",
}: Flik404Props) => {
  const reduceMotion = useReducedMotion() ?? false;
  const [scanning, setScanning] = useState(false);

  const handleRescan = () => {
    setScanning(true);
    setTimeout(() => setScanning(false), 900);
  };

  if (variant === "portal") {
    return (
      <section
        className={cn(
          "@container relative flex w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#090c14] p-5 text-white shadow-2xl @md:p-10",
          className
        )}
      >
        <div className="grid w-full max-w-5xl items-center gap-8 @lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col items-start gap-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-white/80">
              <span
                className={cn(
                  "size-2 rounded-full bg-blue-500",
                  scanning && "animate-ping"
                )}
              />
              <span>ERR_ROUTE_{code}</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-balance @sm:text-5xl">
              {title}
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-white/70 text-pretty @sm:text-base">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                className="inline-flex h-10 items-center gap-2 rounded-full bg-blue-600 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_3px_rgb(0_0_0/0.06),0_2px_3px_rgb(15_23_42/0.09)] px-4 text-sm font-medium text-white transition-colors hover:bg-blue-500 outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                href={backHref}
              >
                <HomeIcon className="size-4" />
                {backLabel}
              </Link>

              <button
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 font-mono text-xs font-medium text-white/90 transition-colors hover:bg-white/12 outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                onClick={handleRescan}
                type="button"
              >
                <RefreshCwIcon
                  className={cn("size-3.5", scanning && "animate-spin")}
                />
                {scanning ? "Scanning..." : "Re-scan route"}
              </button>
              {extraAction}
            </div>

            {links.length > 0 && (
              <div className="mt-2 grid w-full gap-2.5 border-t border-white/10 pt-5 @sm:grid-cols-3">
                {links.map((item) => (
                  <Link
                    className="group rounded-xl border border-white/10 bg-white/[0.03] p-3 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                    href={item.href}
                    key={item.href}
                  >
                    <span className="flex items-center justify-between text-xs font-semibold text-white">
                      {item.label}
                      <ArrowRightIcon className="size-3 text-white/60 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    {item.description && (
                      <span className="mt-1 block text-[11px] leading-snug text-white/55">
                        {item.description}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <ArtworkFrame
            alt="Obsidian 404 monolith portal artwork"
            className="aspect-[4/3] w-full"
            darkImage={darkImage}
            forceDark
            image={image}
            reduceMotion={reduceMotion}
          />
        </div>
      </section>
    );
  }

  if (variant === "minimal") {
    return (
      <section
        className={cn(
          "@container flex w-full flex-col items-center justify-center px-4 py-10 text-center @sm:px-8 @sm:py-16",
          className
        )}
      >
        <ArtworkFrame
          alt="Minimal architectural 404 sculpture"
          className="aspect-[4/3] w-full max-w-sm"
          darkImage={darkImage}
          image={image}
          reduceMotion={reduceMotion}
        />

        <div className="mt-7 flex max-w-md flex-col items-center gap-3">
          <span className="bg-muted text-muted-foreground rounded-full border px-3 py-0.5 font-mono text-xs font-medium">
            {code} · Not Found
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-balance @sm:text-4xl">
            {title}
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed text-pretty">
            {description}
          </p>

          <div className="mt-2 flex flex-wrap justify-center gap-2">
            <Link
              className="bg-foreground text-background inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-medium transition-opacity hover:opacity-85 outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              href={backHref}
            >
              <ArrowLeftIcon className="size-4" />
              {backLabel}
            </Link>
            {links.slice(0, 2).map((item) => (
              <Link
                className="bg-card hover:bg-accent inline-flex h-10 items-center gap-1.5 rounded-xl border px-4 text-sm font-medium transition-colors"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ---------- Editorial Default Variant ---------- */
  return (
    <section
      className={cn(
        "@container mx-auto flex w-full max-w-6xl items-center px-4 py-10 @sm:px-8 @lg:py-16",
        className
      )}
    >
      <div className="grid w-full items-center gap-8 @lg:grid-cols-[0.95fr_1.05fr] @lg:gap-12">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-start gap-5"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
              <CompassIcon className="size-3.5" />
              Error {code}
            </span>
            <span className="text-muted-foreground font-mono text-xs">
              Route unmapped
            </span>
          </div>

          <div className="space-y-2.5">
            <h1 className="text-3xl font-bold tracking-tight text-balance @sm:text-5xl">
              {title}
            </h1>
            <p className="text-muted-foreground max-w-lg text-sm leading-relaxed text-pretty @sm:text-base">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              className="bg-foreground text-background inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-medium transition-opacity hover:opacity-85 outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              href={backHref}
            >
              <HomeIcon className="size-4" />
              {backLabel}
            </Link>

            <button
              className="bg-card hover:bg-accent text-foreground inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              onClick={() => window.history.back()}
              type="button"
            >
              <ArrowLeftIcon className="size-4" />
              Go back
            </button>
            {extraAction}
          </div>

          {links.length > 0 && (
            <div className="mt-2 grid w-full gap-2.5 border-t pt-5 @sm:grid-cols-3">
              {links.map((item) => (
                <Link
                  className="bg-card hover:bg-accent group rounded-2xl border p-3.5 transition-colors shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]"
                  href={item.href}
                  key={item.href}
                >
                  <span className="flex items-center justify-between text-xs font-semibold tracking-tight">
                    {item.label}
                    <ArrowRightIcon className="text-muted-foreground size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  {item.description && (
                    <span className="text-muted-foreground mt-1 block text-[11px] leading-snug">
                      {item.description}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          animate={{ opacity: 1, scale: 1 }}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <ArtworkFrame
            alt="Sculptural architectural 404 doorway artwork"
            className="aspect-[4/3] w-full"
            darkImage={darkImage}
            image={image}
            reduceMotion={reduceMotion}
          />
        </motion.div>
      </div>
    </section>
  );
};
