"use client";

import { animate, stagger, utils } from "animejs";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent } from "react";

export interface MosaicRevealProps {
  className?: string;
  cols?: number;
  /** At least two photos. Each click flips the tiles to the next one. */
  images: string[];
  rows?: number;
}

/** A photo cut into tiles. Click it and the tiles flip over in a wave to reveal the next photo. */
export const MosaicReveal = ({ className, cols = 8, images, rows = 5 }: MosaicRevealProps) => {
  const root = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const [current, setCurrent] = useState(0);
  const next = (current + 1) % images.length;

  const flip = (origin: number) => {
    const cards = root.current?.querySelectorAll<HTMLElement>("[data-card]");
    if (!cards || busy.current) {
      return;
    }
    busy.current = true;
    animate(cards, {
      delay: stagger(60, { from: origin, grid: [cols, rows] }),
      duration: 650,
      ease: "inOutQuart",
      onComplete: () => {
        flushSync(() => setCurrent((value) => (value + 1) % images.length));
        utils.set(cards, { rotateY: 0 });
        busy.current = false;
      },
      rotateY: [0, 180],
    });
  };

  const fromPointer = (event: ReactMouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const col = Math.min(cols - 1, Math.floor(((event.clientX - rect.left) / rect.width) * cols));
    const row = Math.min(rows - 1, Math.floor(((event.clientY - rect.top) / rect.height) * rows));
    flip(row * cols + col);
  };

  const face = (src: string, col: number, row: number) => ({
    backgroundImage: `url(${src})`,
    backgroundPosition: `${cols > 1 ? (col / (cols - 1)) * 100 : 0}% ${rows > 1 ? (row / (rows - 1)) * 100 : 0}%`,
    backgroundSize: `${cols * 100}% ${rows * 100}%`,
  });

  return (
    <div
      aria-label="Photo mosaic. Press to reveal the next photo."
      className={`relative aspect-[16/10] w-full max-w-2xl cursor-pointer overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/10 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${className ?? ""}`}
      onClick={fromPointer}
      onKeyDown={(event: ReactKeyboardEvent) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          flip(Math.floor((rows * cols) / 2));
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
          <div className="relative" key={index} style={{ perspective: 540 }}>
            <div className="absolute inset-0" data-card style={{ transformStyle: "preserve-3d" }}>
              <div className="absolute -inset-px [backface-visibility:hidden]" style={face(images[current], col, row)} />
              <div
                className="absolute -inset-px [backface-visibility:hidden]"
                style={{ ...face(images[next], col, row), transform: "rotateY(180deg)" }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
