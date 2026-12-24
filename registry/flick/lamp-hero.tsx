"use client";

import { motion, useInView, useReducedMotion, useSpring } from "motion/react";
import { useRef } from "react";
import type { PointerEvent, ReactNode } from "react";

export interface LampHeroProps {
  /** Beam and tube colour. Any CSS colour. */
  color?: string;
  className?: string;
  /** Supporting line under the heading. */
  description?: ReactNode;
  eyebrow?: ReactNode;
  /** Buttons or links under the description. */
  children?: ReactNode;
  /** The heading. It rises into the light once the section scrolls into view. */
  title: ReactNode;
}

/** A tiny seeded generator so the dust is the same on the server and the client. */
const seeded = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

const DUST = Array.from({ length: 26 }, (_, i) => ({
  delay: seeded(i + 40) * 6,
  duration: 5 + seeded(i + 80) * 5,
  left: 28 + seeded(i + 1) * 44,
  size: 1 + seeded(i + 120) * 2,
  top: 8 + seeded(i + 200) * 80,
}));

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * A hero lit by a glowing tube. When it scrolls into view the tube warms up, the two halves of the beam
 * swing open like barn doors, dust drifts through the light, and the heading rises into it. The beam
 * also leans gently toward the pointer.
 */
export const LampHero = ({ children, className, color = "#62caff", description, eyebrow, title }: LampHeroProps) => {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35, once: true });
  const on = inView || reduce;
  const lean = useSpring(0, { damping: 18, mass: 0.8, stiffness: 90 });

  const move = (event: PointerEvent<HTMLElement>) => {
    if (reduce) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    lean.set(((event.clientX - rect.left) / rect.width - 0.5) * 7);
  };

  const wedge = (side: -1 | 0 | 1) => (
    <motion.div
      animate={{ opacity: on ? (side === 0 ? 0.6 : 1) : 0, rotate: on ? side * 21 : side * 1.5 }}
      aria-hidden
      className="absolute top-0 left-1/2 h-[26rem] w-[17rem] -translate-x-1/2 blur-[18px]"
      initial={false}
      style={{
        background: "linear-gradient(to bottom, color-mix(in oklab, var(--lamp) 72%, transparent), color-mix(in oklab, var(--lamp) 18%, transparent) 55%, transparent 90%)",
        clipPath: "polygon(50% 0, 100% 100%, 0 100%)",
        transformOrigin: "50% 0",
      }}
      transition={reduce ? { duration: 0 } : { damping: 13, delay: 0.25, mass: 1.1, stiffness: 46, type: "spring" }}
    />
  );

  return (
    <section
      className={`relative isolate flex min-h-[34rem] w-full flex-col items-center overflow-hidden rounded-3xl bg-[#060911] px-6 pt-44 pb-20 text-center text-white ${className ?? ""}`}
      onPointerMove={move}
      ref={ref}
      style={{ "--lamp": color } as React.CSSProperties}
    >
      {/* the beam, pivoting at the tube */}
      <motion.div aria-hidden className="pointer-events-none absolute top-[8.5rem] left-1/2 h-0 w-0" style={{ rotate: lean }}>
        {wedge(0)}
        {wedge(1)}
        {wedge(-1)}
        {/* a steady core of light */}
        <motion.div
          animate={{ opacity: on ? 0.9 : 0, scaleY: on ? 1 : 0.2 }}
          className="absolute top-0 left-1/2 h-[19rem] w-24 -translate-x-1/2 blur-2xl"
          initial={false}
          style={{ background: "linear-gradient(to bottom, color-mix(in oklab, var(--lamp) 80%, white), transparent)", transformOrigin: "50% 0" }}
          transition={{ delay: 0.2, duration: 1.2, ease: EASE }}
        />
      </motion.div>

      {/* dust in the light */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[8.5rem] h-[24rem] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]">
        {!reduce &&
          DUST.map((d, i) => (
            <motion.span
              animate={on ? { opacity: [0, 0.85, 0], y: [0, -26, -52] } : { opacity: 0 }}
              className="absolute rounded-full bg-white"
              key={i}
              style={{ height: d.size, left: `${d.left}%`, top: `${d.top}%`, width: d.size }}
              transition={{ delay: d.delay, duration: d.duration, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
            />
          ))}
      </div>

      {/* the tube */}
      <div aria-hidden className="absolute top-[8.5rem] left-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={{ opacity: on ? 1 : 0.15, scaleX: on ? 1 : 0.18 }}
          className="relative h-1.5 w-[26rem] max-w-[80vw] rounded-full"
          initial={false}
          style={{ background: "color-mix(in oklab, var(--lamp) 55%, white)", boxShadow: "0 0 18px 2px var(--lamp), 0 0 70px 14px color-mix(in oklab, var(--lamp) 60%, transparent), 0 0 150px 40px color-mix(in oklab, var(--lamp) 30%, transparent)" }}
          transition={{ duration: 1.1, ease: EASE }}
        />
      </div>

      <div className="relative z-10 flex max-w-3xl flex-col items-center gap-5">
        {eyebrow && (
          <motion.p
            animate={on ? { opacity: 1, y: 0 } : {}}
            className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-sm text-white/80 backdrop-blur"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            transition={{ delay: 0.7, duration: 0.7, ease: EASE }}
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h2
          animate={on ? { filter: "blur(0px) brightness(1)", opacity: 1, y: 0 } : {}}
          className="text-[clamp(2.4rem,6vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.055em] text-balance"
          initial={reduce ? false : { filter: "blur(10px) brightness(0.3)", opacity: 0, y: 90 }}
          style={{ backgroundClip: "text", backgroundImage: "linear-gradient(to bottom, #ffffff 25%, color-mix(in oklab, var(--lamp) 40%, #94a3b8))", color: "transparent", WebkitBackgroundClip: "text" }}
          transition={{ delay: 0.55, duration: 1.1, ease: EASE }}
        >
          {title}
        </motion.h2>
        {description && (
          <motion.p
            animate={on ? { opacity: 1, y: 0 } : {}}
            className="max-w-xl text-lg text-pretty text-white/65"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            transition={{ delay: 0.85, duration: 0.8, ease: EASE }}
          >
            {description}
          </motion.p>
        )}
        {children && (
          <motion.div
            animate={on ? { opacity: 1, y: 0 } : {}}
            className="mt-2 flex flex-wrap items-center justify-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            transition={{ delay: 1, duration: 0.8, ease: EASE }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
};
