"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

export interface TiltedCardProps {
  alt?: string;
  caption?: string;
  className?: string;
  /** Largest tilt in degrees. */
  maxTilt?: number;
  src: string;
}

const SPRING = { damping: 28, mass: 1.2, stiffness: 120 };

/** A photo that tilts toward the pointer, with a small caption that follows it. */
export const TiltedCard = ({
  alt = "",
  caption,
  className,
  maxTilt = 14,
  src,
}: TiltedCardProps) => {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), SPRING);
  const rotateY = useSpring(useMotionValue(0), SPRING);
  const scale = useSpring(1, SPRING);
  const tipX = useMotionValue(0);
  const tipY = useMotionValue(0);
  const [hover, setHover] = useState(false);

  const move = (event: ReactPointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    if (!reduceMotion) {
      rotateX.set(-py * maxTilt * 2);
      rotateY.set(px * maxTilt * 2);
    }
    tipX.set(event.clientX - rect.left + 14);
    tipY.set(event.clientY - rect.top + 14);
  };

  return (
    <figure
      className={`relative mx-auto h-[26rem] w-72 [perspective:900px] ${className ?? ""}`}
      onPointerEnter={() => {
        setHover(true);
        scale.set(1.06);
      }}
      onPointerLeave={() => {
        setHover(false);
        rotateX.set(0);
        rotateY.set(0);
        scale.set(1);
      }}
      onPointerMove={move}
    >
      <motion.div
        className="size-full overflow-hidden rounded-3xl ring-1 ring-black/10 shadow-[0_8px_16px_-6px_#0002,0_32px_52px_-18px_#0005] will-change-transform"
        style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={alt} className="size-full object-cover" draggable={false} src={src} />
      </motion.div>
      {caption && (
        <motion.figcaption
          animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.8 }}
          className="bg-foreground text-background pointer-events-none absolute top-0 left-0 z-10 rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap shadow-lg"
          style={{ x: tipX, y: tipY }}
          transition={{ duration: 0.2 }}
        >
          {caption}
        </motion.figcaption>
      )}
    </figure>
  );
};
