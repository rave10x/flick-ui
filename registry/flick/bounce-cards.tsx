"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

export interface BounceImage {
  alt?: string;
  src: string;
}

export interface BounceCardsProps {
  className?: string;
  images: BounceImage[];
}

const ROTATIONS = [9, 4, -3, -8, 5];

/** Photos bounce in as a fanned pile. Hover one and it rises while the others step aside. */
export const BounceCards = ({ className, images }: BounceCardsProps) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const count = images.length;
  const reduce = useReducedMotion();

  return (
    <div
      className={`relative mx-auto @container h-72 w-full max-w-xl ${className ?? ""}`}
      onPointerLeave={() => setHovered(null)}
    >
      {images.map((image, index) => {
        const step = Math.min(48, 155 / Math.max(count - 1, 1));
        const baseX = (index - (count - 1) / 2) * step;
        const push = hovered === null || hovered === index ? 0 : index < hovered ? -18 : 18;
        const active = hovered === index;
        return (
          <motion.div
            animate={{
              rotate: active ? 0 : ROTATIONS[index % ROTATIONS.length],
              scale: 1,
              x: `${baseX + push}%`,
              y: active ? -20 : 0,
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 aspect-square w-[min(34cqw,12rem)] cursor-pointer overflow-hidden rounded-2xl border-4 border-white shadow-[0_2px_4px_#0002,0_16px_30px_-12px_#0005]"
            initial={reduce ? false : { rotate: 0, scale: 0.78, x: "0%", y: 0 }}
            key={image.src}
            onPointerEnter={() => setHovered(index)}
            style={{ zIndex: active ? 20 : index }}
            transition={reduce ? { duration: 0 } : {
              damping: 17,
              delay: hovered === null ? index * 0.1 : 0,
              stiffness: 170,
              type: "spring",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={image.alt ?? ""} className="size-full object-cover" draggable={false} src={image.src} />
          </motion.div>
        );
      })}
    </div>
  );
};
