"use client";

import { motion } from "motion/react";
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

  return (
    <div
      className={`relative mx-auto h-72 w-full max-w-xl ${className ?? ""}`}
      onPointerLeave={() => setHovered(null)}
    >
      {images.map((image, index) => {
        const baseX = (index - (count - 1) / 2) * 92;
        const push = hovered === null || hovered === index ? 0 : index < hovered ? -52 : 52;
        const active = hovered === index;
        return (
          <motion.div
            animate={{
              rotate: active ? 0 : ROTATIONS[index % ROTATIONS.length],
              scale: 1,
              x: baseX + push,
              y: active ? -14 : 0,
            }}
            className="absolute top-1/2 left-1/2 -mt-24 -ml-24 size-48 cursor-pointer overflow-hidden rounded-2xl border-[5px] border-white shadow-xl"
            initial={{ rotate: 0, scale: 0, x: 0, y: 0 }}
            key={image.src}
            onPointerEnter={() => setHovered(index)}
            style={{ zIndex: active ? 20 : index }}
            transition={{
              damping: 11,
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
