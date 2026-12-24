"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import type { PointerEvent, ReactNode } from "react";

export type SheenTone = "glass" | "gold" | "obsidian" | "titanium";

export interface SheenCardProps {
  children?: ReactNode;
  className?: string;
  /** Largest tilt in degrees. */
  tilt?: number;
  /** The material the card is made of. */
  tone?: SheenTone;
}

interface Material {
  base: string;
  glass?: boolean;
  grain: string;
  /** r g b of the light that reflects off it. */
  light: string;
  text: string;
}

const MATERIALS: Record<SheenTone, Material> = {
  glass: {
    base: "linear-gradient(135deg, rgb(255 255 255 / 0.16), rgb(255 255 255 / 0.04) 55%, rgb(255 255 255 / 0.1))",
    glass: true,
    grain: "rgb(255 255 255 / 0.02)",
    light: "255 255 255",
    text: "text-white",
  },
  gold: {
    base: "linear-gradient(122deg, #e5ca8a, #916934 30%, #f4d99c 46%, #c49b59 65%, #805526)",
    grain: "rgb(255 240 200 / 0.07)",
    light: "255 238 196",
    text: "text-[#2a1f0a]",
  },
  obsidian: {
    base: "linear-gradient(126deg, #323643, #0b0c10 36%, #1c202a 48%, #090a0e 74%, #282b32)",
    grain: "rgb(255 255 255 / 0.035)",
    light: "190 205 255",
    text: "text-white",
  },
  titanium: {
    base: "linear-gradient(135deg, #8f96a1 0%, #3a3f48 38%, #9ca3ae 62%, #2a2e35 100%)",
    grain: "rgb(255 255 255 / 0.06)",
    light: "255 255 255",
    text: "text-white",
  },
};

const SPRING = { damping: 24, mass: 0.7, stiffness: 150 };

/**
 * A polished metal or glass card. As the pointer tilts it, brushed streaks, a wide specular band and a
 * small hotspot slide across the surface the way light moves over real material. When nobody is
 * touching it, the light drifts on its own so the surface never goes flat.
 */
export const SheenCard = ({ children, className, tilt = 12, tone = "titanium" }: SheenCardProps) => {
  const reduce = useReducedMotion() ?? false;
  const material = MATERIALS[tone];
  const hovering = useRef(false);

  const mx = useSpring(useMotionValue(0.5), SPRING);
  const my = useSpring(useMotionValue(0.3), SPRING);
  const rotateX = useTransform(my, [0, 1], [tilt, -tilt]);
  const rotateY = useTransform(mx, [0, 1], [-tilt, tilt]);

  /* Idle light: a slow figure of eight, so the card is alive before anyone touches it. */
  useAnimationFrame((time) => {
    if (reduce || hovering.current) {
      return;
    }
    mx.set(0.5 + 0.34 * Math.sin(time / 1800));
    my.set(0.42 + 0.24 * Math.sin(time / 2600 + 1));
  });

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width);
    my.set((event.clientY - rect.top) / rect.height);
  };

  const L = material.light;
  /* the streaks slide the opposite way to the tilt, like reflections do */
  const streakShift = useTransform(mx, [0, 1], ["80%", "20%"]);
  const bandAt = useTransform(() => `${mx.get() * 100 + (my.get() - 0.5) * 34}%`);
  const band = useTransform(
    bandAt,
    (p) => `linear-gradient(106deg, transparent calc(${p} - 16%), rgb(${L} / 0.5) ${p}, transparent calc(${p} + 16%))`,
  );
  const spot = useTransform(
    () => `radial-gradient(circle at ${mx.get() * 100}% ${my.get() * 100}%, rgb(${L} / 0.6), rgb(${L} / 0.16) 16%, transparent 40%)`,
  );

  return (
    <div className={`mx-auto w-full max-w-sm [perspective:1100px] ${className ?? ""}`}>
      <motion.div
        className="relative aspect-[1.586] w-full overflow-hidden rounded-[1.4rem] shadow-[0_40px_70px_-34px_rgb(0_0_0/0.65),inset_0_1px_0_rgb(255_255_255/0.4),inset_0_-1px_0_rgb(0_0_0/0.45)]"
        onPointerEnter={() => {
          hovering.current = true;
        }}
        onPointerLeave={() => {
          hovering.current = false;
        }}
        onPointerMove={move}
        style={{ background: material.base, backdropFilter: material.glass ? "blur(18px) saturate(1.4)" : undefined, rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {/* brushed grain */}
        <div aria-hidden className="absolute inset-0" style={{ backgroundImage: `repeating-linear-gradient(108deg, ${material.grain} 0 1px, transparent 1px 3px)` }} />

        {/* streaks of reflected light */}
        <motion.div
          aria-hidden
          className="absolute inset-0 mix-blend-screen"
          style={{
            backgroundImage: `linear-gradient(115deg, transparent 18%, rgb(${L} / 0.2) 27%, transparent 35%, transparent 50%, rgb(${L} / 0.12) 57%, transparent 64%, rgb(${L} / 0.26) 80%, transparent 90%)`,
            backgroundPositionX: streakShift,
            backgroundSize: "230% 100%",
          }}
        />

        {/* the wide specular band */}
        <motion.div aria-hidden className="absolute inset-0 mix-blend-screen" style={{ background: band }} />

        {/* the hotspot under the pointer */}
        <motion.div aria-hidden className="absolute inset-0 mix-blend-screen" style={{ background: spot }} />

        {/* bevel */}
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[1.4rem] ring-1 ring-inset ring-white/15" />

        <div className={`relative z-10 flex size-full flex-col justify-between p-6 ${material.text}`} style={{ transform: "translateZ(28px)" }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
};
