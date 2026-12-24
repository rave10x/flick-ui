"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import type { PointerEvent as ReactPointerEvent } from "react";

import { cn } from "@/lib/utils";

export interface LoupeProps {
  alt: string;
  className?: string;
  /** Lens diameter in pixels. */
  size?: number;
  src: string;
  zoom?: number;
}

/** A magnifying lens that follows the pointer over an image. */
export const Loupe = ({
  alt,
  className,
  size = 150,
  src,
  zoom = 2.6,
}: LoupeProps) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const bgX = useMotionValue(0);
  const bgY = useMotionValue(0);
  const bgSize = useMotionValue("0px 0px");
  const bgPosition = useMotionTemplate`${bgX}px ${bgY}px`;
  const scale = useSpring(0, { damping: 22, stiffness: 340 });

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    x.set(px - size / 2);
    y.set(py - size / 2);
    bgX.set(-(px * zoom - size / 2));
    bgY.set(-(py * zoom - size / 2));
    bgSize.set(`${rect.width * zoom}px ${rect.height * zoom}px`);
    scale.set(1);
  };

  return (
    <div
      className={cn(
        "relative cursor-none touch-pan-y overflow-hidden rounded-2xl border",
        className
      )}
      onPointerLeave={() => scale.set(0)}
      onPointerMove={handleMove}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={alt} className="block h-auto w-full select-none" draggable={false} src={src} />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 rounded-full border-[3px] border-white/90 shadow-[inset_0_0_0_2px_#0004,inset_0_4px_9px_#ffffff70,0_14px_34px_rgb(0_0_0/0.36)] ring-1 ring-black/30"
        style={{
          backgroundColor: "white",
          backgroundImage: `url("${src}")`,
          backgroundPosition: bgPosition,
          backgroundRepeat: "no-repeat",
          backgroundSize: bgSize,
          height: size,
          scale,
          width: size,
          x,
          y,
        }}
      />
    </div>
  );
};
