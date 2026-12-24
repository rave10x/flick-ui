"use client";

import {
  animate,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from "react";

export interface FoilTestimonialBack {
  /** Small mono label at the top of the back face. */
  eyebrow?: string;
  /** Main headline on the back face (replaces the default metric block when provided). */
  headline?: string;
  /** Supporting story, context, or outcome details on the back face. */
  body?: string;
  /** Optional footer note at the bottom of the back face. */
  footer?: string;
}

export interface FoilTestimonialProps {
  /** Portrait shown top-left of the footer. */
  avatar: string;
  /** Optional custom content shown when the card is flipped. */
  back?: FoilTestimonialBack;
  className?: string;
  company?: string;
  /** A result to count up, shown on the front and large on the back. */
  metric?: { label: string; prefix?: string; suffix?: string; value: number };
  name: string;
  /** Wrap words in **double asterisks** to paint them with a highlighter after the quote lands. */
  quote: string;
  /** Whole stars, 0 to 5. */
  rating?: number;
  role: string;
}

const TILT = 9;
const TILT_SPRING = { damping: 22, mass: 0.7, stiffness: 160 };
const FLIP_SPRING = { damping: 20, mass: 0.9, stiffness: 120 };
const STEP = 0.028;
const DOT = 5;

interface Word {
  hl: boolean;
  text: string;
}

const parse = (quote: string): Word[] => {
  const words: Word[] = [];
  quote.split("**").forEach((part, index) => {
    for (const text of part.split(/\s+/).filter(Boolean)) {
      words.push({ hl: index % 2 === 1, text });
    }
  });
  return words;
};

const Star = ({ delay, filled, still }: { delay: number; filled: boolean; still: boolean }) => (
  <motion.svg
    animate={{ opacity: 1, rotate: 0, scale: 1 }}
    aria-hidden
    className={filled ? "text-primary" : "text-foreground/15"}
    height="16"
    initial={still ? false : { opacity: 0, rotate: -50, scale: 0 }}
    transition={{ damping: 9, delay, stiffness: 260, type: "spring" }}
    viewBox="0 0 24 24"
    width="16"
  >
    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" fill="currentColor" />
  </motion.svg>
);

/**
 * A testimonial printed on foil. It tilts toward the pointer while a holographic edge follows the
 * angle, the quote lands word by word, key phrases get highlighted, the portrait develops out of a
 * halftone screen, the stars pop in and the result counts up. Click to flip it over.
 */
export const FoilTestimonial = ({
  avatar,
  back,
  className,
  company,
  metric,
  name,
  quote,
  rating = 5,
  role,
}: FoilTestimonialProps) => {
  const reduce = useReducedMotion() ?? false;
  const [flipped, setFlipped] = useState(false);
  const [hover, setHover] = useState(false);

  const tiltX = useSpring(0, TILT_SPRING);
  const tiltY = useSpring(0, TILT_SPRING);
  const flip = useSpring(0, FLIP_SPRING);
  const mx = useSpring(50, TILT_SPRING);
  const my = useSpring(30, TILT_SPRING);
  const angle = useMotionValue(0);
  const lift = useSpring(1, TILT_SPRING);
  const dot = useMotionValue(reduce ? 3.7 : 0);
  const counter = useMotionValue(reduce ? (metric?.value ?? 0) : 0);

  const rotateY = useTransform(() => tiltY.get() + flip.get());
  const glare = useTransform(() => `radial-gradient(circle at ${mx.get()}% ${my.get()}%, rgb(255 255 255 / 0.38), transparent 46%)`);
  const edge = useTransform(() => `${angle.get()}deg`);
  const count = useTransform(() => Math.round(counter.get()).toLocaleString());
  const dotVar = useTransform(() => `${dot.get()}px`);

  const words = parse(quote);
  const quoteEnd = words.length * STEP + 0.35;

  /* Develop the portrait and count the result immediately on initial mount. */
  useEffect(() => {
    if (reduce) {
      return;
    }
    const develop = animate(dot, 3.7, { delay: 0.25, duration: 1.5, ease: [0.22, 1, 0.36, 1] });
    const tick = metric ? animate(counter, metric.value, { delay: quoteEnd, duration: 1.4, ease: [0.16, 1, 0.3, 1] }) : null;
    return () => {
      develop.stop();
      tick?.stop();
    };
  }, [reduce, dot, counter, metric, quoteEnd]);

  /* While nobody is touching it, the foil drifts slowly so the card never looks dead. */
  useAnimationFrame((time) => {
    if (!hover && !reduce) {
      angle.set((time / 45) % 360);
    }
  });

  const move = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    mx.set(px * 100);
    my.set(py * 100);
    angle.set((Math.atan2(py - 0.5, px - 0.5) * 180) / Math.PI + 90);
    if (!reduce) {
      tiltX.set((0.5 - py) * TILT * 2);
      tiltY.set((px - 0.5) * TILT * 2);
    }
  };

  const toggle = () => {
    const next = !flipped;
    setFlipped(next);
    if (reduce) {
      flip.jump(next ? 180 : 0);
    } else {
      flip.set(next ? 180 : 0);
    }
  };

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  };

  const metricText = metric ? (
    <>
      {metric.prefix}
      <motion.span>{count}</motion.span>
      {metric.suffix}
    </>
  ) : null;

  return (
    <div className={`relative mx-auto w-full max-w-[26rem] [perspective:1100px] ${className ?? ""}`}>
      <motion.div
        aria-label={`Testimonial from ${name}. Press to flip.`}
        aria-pressed={flipped}
        className="relative h-[23rem] w-full cursor-pointer outline-none will-change-transform focus-visible:ring-primary/50 focus-visible:ring-2 focus-visible:ring-offset-4 rounded-[1.75rem]"
        onKeyDown={onKey}
        onClick={toggle}
        onPointerEnter={() => {
          setHover(true);
          lift.set(1.025);
        }}
        onPointerLeave={() => {
          setHover(false);
          tiltX.set(0);
          tiltY.set(0);
          mx.set(50);
          my.set(30);
          lift.set(1);
        }}
        onPointerMove={move}
        role="button"
        style={{ rotateX: tiltX, rotateY, scale: lift, transformStyle: "preserve-3d" }}
        tabIndex={0}
      >
        {/* ---------- front ---------- */}
        <div
          className="bg-card absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.75rem] border p-7 shadow-[inset_0_1px_2px_#ffffff80,0_3px_8px_-4px_#0003,0_32px_60px_-30px_rgb(0_0_0/0.4)]"
          style={{
            WebkitBackfaceVisibility: "hidden",
            backfaceVisibility: "hidden",
            transform: "rotateY(0deg) translateZ(1px)",
          }}
        >
          <div className="flex flex-col gap-5">
            <div className="flex gap-1">
              {Array.from({ length: 5 }, (_, i) => (
                <Star delay={0.15 + i * 0.07} filled={i < rating} key={i} still={reduce} />
              ))}
            </div>
            <blockquote className="text-[1.125rem] tracking-[-0.018em] leading-relaxed text-pretty">
              {words.map((word, index) => (
                <span key={`${word.text}-${index}`}>
                  <span className="relative inline-block whitespace-pre">
                    {word.hl && (
                      <motion.span
                        animate={{ scaleX: 1 }}
                        aria-hidden
                        className="bg-primary/25 absolute -inset-x-0.5 inset-y-0.5 origin-left rounded-sm"
                        initial={{ scaleX: reduce ? 1 : 0 }}
                        transition={{ delay: quoteEnd + index * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                    <motion.span
                      animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                      className="relative inline-block"
                      initial={reduce ? false : { filter: "blur(6px)", opacity: 0, y: 10 }}
                      transition={{ delay: 0.3 + index * STEP, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {word.text}
                    </motion.span>
                  </span>{" "}
                </span>
              ))}
            </blockquote>
          </div>

          <div className="flex items-center gap-3">
            <motion.div
              className="relative size-12 shrink-0 overflow-hidden rounded-full border"
              style={{ "--r": dotVar } as never}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt=""
                className="size-full object-cover"
                draggable={false}
                src={avatar}
                style={{
                  WebkitMaskImage: "radial-gradient(circle at center, #000 var(--r), transparent calc(var(--r) + 0.6px))",
                  WebkitMaskSize: `${DOT}px ${DOT}px`,
                  maskImage: "radial-gradient(circle at center, #000 var(--r), transparent calc(var(--r) + 0.6px))",
                  maskSize: `${DOT}px ${DOT}px`,
                }}
              />
            </motion.div>
            <p className="min-w-0 flex-1 text-sm leading-tight">
              <b className="block truncate font-semibold">{name}</b>
              <span className="text-muted-foreground block truncate">
                {role}
                {company ? `, ${company}` : ""}
              </span>
            </p>
            {metric && (
              <span className="bg-primary/10 text-primary shrink-0 rounded-full px-2.5 py-1 font-mono text-xs font-semibold tabular-nums">
                {metricText}
              </span>
            )}
          </div>

          {/* glare and foil sit above the content */}
          <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-[1.75rem] mix-blend-soft-light" style={{ background: glare }} />
        </div>

        {/* holographic edge, drawn only on the border ring */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-px rounded-[1.75rem] opacity-100 mix-blend-normal dark:opacity-80"
          style={{
            "--a": edge,
            WebkitBackfaceVisibility: "hidden",
            WebkitMask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
            WebkitMaskComposite: "xor",
            backfaceVisibility: "hidden",
            background:
              "conic-gradient(from var(--a), #7dd3fc, #a7f3d0, #fde68a, #fbcfe8, #c4b5fd, #7dd3fc)",
            mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
            maskComposite: "exclude",
            padding: "2px",
            transform: "rotateY(0deg) translateZ(2px)",
          } as never}
        />

        {/* ---------- back ---------- */}
        <div
          className="bg-foreground text-background absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.75rem] p-7"
          style={{
            WebkitBackfaceVisibility: "hidden",
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg) translateZ(1px)",
          }}
        >
          <div aria-hidden className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(currentColor 1px, transparent 1.2px)", backgroundSize: "14px 14px" }} />
          <p className="relative font-mono text-[11px] tracking-[0.18em] uppercase opacity-60">
            {back?.eyebrow ?? "Verified result"}
          </p>
          <div className="relative">
            {back?.headline || back?.body ? (
              <>
                {back.headline && (
                  <p className="text-3xl leading-tight font-semibold tracking-tight">{back.headline}</p>
                )}
                {back.body && (
                  <p className={`${back.headline ? "mt-3" : ""} text-sm leading-relaxed opacity-80`}>{back.body}</p>
                )}
              </>
            ) : metric ? (
              <>
                <p className="text-6xl font-semibold tracking-tight tabular-nums">
                  {metric.prefix}
                  {metric.value.toLocaleString()}
                  {metric.suffix}
                </p>
                <p className="mt-2 max-w-[16rem] text-lg opacity-80">{metric.label}</p>
              </>
            ) : (
              <p className="text-2xl font-semibold">{name}</p>
            )}
          </div>
          <p className="relative text-sm opacity-60">
            {back?.footer ?? `${name}${company ? `, ${company}` : ""}. Tap to flip back.`}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export interface FoilTestimonialDeckProps {
  /** Milliseconds between automatic turns. 0 turns it off. Defaults to 4500ms. */
  autoPlay?: number;
  className?: string;
  items: Omit<FoilTestimonialProps, "className">[];
}

const DECK_SPRING = { damping: 26, mass: 0.9, stiffness: 170, type: "spring" } as const;

/**
 * Several testimonials as a deck. The front card is fully interactive, the others fan out behind it
 * in depth. Loops automatically by default; flick sideways, press the arrow keys, use the dots, or tap a side card.
 */
export const FoilTestimonialDeck = ({ autoPlay = 4500, className, items }: FoilTestimonialDeckProps) => {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const moved = useRef(0);
  const count = items.length;
  const half = Math.floor(count / 2);

  const go = useCallback((step: number) => setActive((current) => (current + step + count) % count), [count]);

  useEffect(() => {
    if (!autoPlay || paused || reduce || count < 2) {
      return;
    }
    const timer = setInterval(() => go(1), autoPlay);
    return () => clearInterval(timer);
  }, [autoPlay, paused, reduce, count, go]);

  if (!count) {
    return null;
  }

  return (
    <div
      aria-roledescription="carousel"
      className={`mx-auto w-full max-w-4xl outline-none ${className ?? ""}`}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          go(1);
        } else if (event.key === "ArrowLeft") {
          go(-1);
        }
      }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      role="region"
    >
      <motion.div
        className="relative h-[25rem] w-full overflow-hidden [perspective:1400px]"
        onClickCapture={(event) => {
          if (moved.current > 6) {
            event.stopPropagation();
          }
        }}
        onPan={(_, info) => {
          moved.current = Math.max(moved.current, Math.abs(info.offset.x));
        }}
        onPanEnd={(_, info) => {
          if (info.offset.x < -50 || info.velocity.x < -450) {
            go(1);
          } else if (info.offset.x > 50 || info.velocity.x > 450) {
            go(-1);
          }
        }}
        onPointerDownCapture={() => {
          moved.current = 0;
        }}
        style={{ touchAction: "pan-y" }}
      >
        {items.map((item, index) => {
          const offset = ((index - active + count + half) % count) - half;
          const distance = Math.abs(offset);
          const front = offset === 0;
          const hidden = distance > 2 || (count % 2 === 0 && offset === -half);
          return (
            <motion.div
              animate={{
                filter: front ? "none" : "blur(1.5px)",
                opacity: hidden ? 0 : 1 - distance * 0.2,
                rotateY: reduce ? 0 : -offset * 24,
                scale: 1 - Math.min(distance, 3) * 0.09,
                x: `${offset * 62}%`,
                z: reduce ? 0 : -distance * 130,
              }}
              aria-hidden={!front}
              className="absolute inset-x-0 top-1 mx-auto w-[min(26rem,84vw)]"
              initial={false}
              key={`${item.name}-${index}`}
              style={{ pointerEvents: hidden ? "none" : "auto", transformStyle: "preserve-3d", zIndex: 10 - distance }}
              transition={reduce ? { duration: 0 } : DECK_SPRING}
            >
              <FoilTestimonial {...item} />
              {!front && !hidden && (
                <button
                  aria-label={`Show testimonial from ${item.name}`}
                  className="absolute inset-0 z-20 cursor-pointer rounded-[1.75rem]"
                  onClick={() => setActive(index)}
                  type="button"
                />
              )}
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-3 flex items-center justify-center gap-4">
        <button
          aria-label="Previous testimonial"
          className="text-muted-foreground hover:bg-accent hover:text-foreground grid size-9 cursor-pointer place-items-center rounded-full border transition-colors"
          onClick={() => go(-1)}
          type="button"
        >
          <svg aria-hidden fill="none" height="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="16">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
        <div className="flex items-center gap-2">
          {items.map((item, index) => (
            <button
              aria-label={`Show testimonial from ${item.name}`}
              aria-current={index === active}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${index === active ? "bg-primary w-6" : "bg-foreground/20 hover:bg-foreground/40 w-2"}`}
              key={`${item.name}-${index}`}
              onClick={() => setActive(index)}
              type="button"
            />
          ))}
        </div>
        <button
          aria-label="Next testimonial"
          className="text-muted-foreground hover:bg-accent hover:text-foreground grid size-9 cursor-pointer place-items-center rounded-full border transition-colors"
          onClick={() => go(1)}
          type="button"
        >
          <svg aria-hidden fill="none" height="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="16">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
};
