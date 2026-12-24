"use client";

import { useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

export interface MagnetLinesProps {
  /** Resting angle in degrees. */
  baseAngle?: number;
  className?: string;
  columns?: number;
  lineHeight?: number;
  rows?: number;
}

/** A grid of small lines that all swing to point at the cursor. */
export const MagnetLines = ({
  baseAngle = -10,
  className,
  columns = 9,
  lineHeight = 34,
  rows = 9,
}: MagnetLinesProps) => {
  const lines = useRef<(HTMLSpanElement | null)[]>([]);

  const aim = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const cellW = rect.width / columns;
    const cellH = rect.height / rows;
    lines.current.forEach((line, index) => {
      if (!line) {
        return;
      }
      const cx = rect.left + (index % columns + 0.5) * cellW;
      const cy = rect.top + (Math.floor(index / columns) + 0.5) * cellH;
      const angle = (Math.atan2(event.clientY - cy, event.clientX - cx) * 180) / Math.PI;
      const distance = Math.hypot(event.clientX - cx, event.clientY - cy);
      const pull = Math.max(0, 1 - distance / (cellW * 3));
      line.style.transform = `rotate(${angle + 90}deg) scaleY(${1 - pull * .55})`;
      line.style.backgroundColor = pull > 0 ? `color-mix(in srgb, #386bff ${pull * 100}%, currentColor)` : "";
    });
  };

  const reset = () => {
    for (const line of lines.current) {
      if (line) {
        line.style.backgroundColor = "";
        line.style.transform = `rotate(${baseAngle}deg)`;
      }
    }
  };

  return (
    <div
      aria-hidden="true"
      className={`grid size-96 max-w-full ${className ?? ""}`}
      onPointerLeave={reset}
      onPointerMove={aim}
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
    >
      {Array.from({ length: rows * columns }, (_, index) => (
        <span className="flex items-center justify-center" key={index}>
          <span
            className="bg-foreground/70 block w-[3px] rounded-full motion-safe:transition-[transform,background-color] duration-150 ease-out"
            ref={(node) => {
              lines.current[index] = node;
            }}
            style={{ height: lineHeight, transform: `rotate(${baseAngle}deg)` }}
          />
        </span>
      ))}
    </div>
  );
};
