"use client";

import { animate, stagger } from "animejs";
import { useEffect, useRef } from "react";

export interface RippleGridProps {
  className?: string;
  cols?: number;
  image: string;
  rows?: number;
}

/** A photo cut into tiles. Click anywhere and a ripple of shrinking, spinning tiles spreads from that spot. */
export const RippleGrid = ({ className, cols = 10, image, rows = 6 }: RippleGridProps) => {
  const root = useRef<HTMLDivElement>(null);
  const playing = useRef(false);

  const ripple = (origin: number) => {
    const tiles = root.current?.querySelectorAll<HTMLElement>("[data-tile]");
    if (!tiles || playing.current) {
      return;
    }
    playing.current = true;
    animate(tiles, {
      delay: stagger(45, { from: origin, grid: [cols, rows] }),
      duration: 760,
      ease: "inOutQuad",
      onComplete: () => {
        playing.current = false;
      },
      opacity: [1, 0.2, 1],
      rotate: [0, 90, 0],
      scale: [1, 0.42, 1],
    });
  };

  useEffect(() => {
    const timer = setTimeout(() => ripple(Math.floor((rows * cols) / 2)), 400);
    return () => clearTimeout(timer);
    // Play one intro ripple on mount.
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      aria-label="Photo grid. Click to send a ripple through it."
      className={`aspect-[16/10] w-full max-w-2xl cursor-pointer overflow-hidden rounded-3xl bg-blue-950 shadow-xl outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${className ?? ""}`}
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const col = Math.min(cols - 1, Math.floor(((event.clientX - rect.left) / rect.width) * cols));
        const row = Math.min(rows - 1, Math.floor(((event.clientY - rect.top) / rect.height) * rows));
        ripple(row * cols + col);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          ripple(Math.floor((rows * cols) / 2));
        }
      }}
      ref={root}
      role="button"
      style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
      tabIndex={0}
    >
      {Array.from({ length: rows * cols }, (_, index) => {
        const col = index % cols;
        const row = Math.floor(index / cols);
        return (
          <div
            data-tile
            key={index}
            style={{
              backgroundImage: `url(${image})`,
              backgroundPosition: `${(col / (cols - 1)) * 100}% ${(row / (rows - 1)) * 100}%`,
              backgroundSize: `${cols * 100}% ${rows * 100}%`,
            }}
          />
        );
      })}
    </div>
  );
};
