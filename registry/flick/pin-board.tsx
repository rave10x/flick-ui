"use client";

import { animate, createDraggable, createSpring } from "animejs";
import { useEffect, useRef } from "react";

export interface PinBoardPhoto {
  caption: string;
  src: string;
}

export interface PinBoardProps {
  className?: string;
  /** Grid size, in pixels, that photos snap to when released. */
  grid?: number;
  photos: PinBoardPhoto[];
}

const SPOTS = [
  { left: "6%", rotate: -6, top: "10%" },
  { left: "34%", rotate: 4, top: "38%" },
  { left: "58%", rotate: -3, top: "8%" },
  { left: "72%", rotate: 7, top: "44%" },
  { left: "12%", rotate: 5, top: "56%" },
  { left: "44%", rotate: -5, top: "62%" },
];

/** A pinboard. Drag a photo anywhere; on release it springs onto the nearest grid point. */
export const PinBoard = ({ className, grid = 24, photos }: PinBoardProps) => {
  const board = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = board.current;
    if (!node) {
      return;
    }
    let top = 1;
    const items = Array.from(node.querySelectorAll<HTMLElement>("[data-pin]"));
    const draggables = items.map((item) => {
      const inner = item.querySelector<HTMLElement>("[data-inner]");
      return createDraggable(item, {
        container: node,
        onGrab: () => {
          top += 1;
          item.style.zIndex = String(top);
          if (inner) {
            animate(inner, { duration: 250, ease: "outQuad", rotate: 0, scale: 1.07 });
          }
        },
        onRelease: () => {
          if (inner) {
            animate(inner, { duration: 500, ease: "outElastic", scale: 1 });
          }
        },
        releaseEase: createSpring({ damping: 14, stiffness: 180 }),
        snap: grid,
      });
    });
    return () => {
      for (const draggable of draggables) {
        draggable.revert();
      }
    };
  }, [grid, photos]);

  return (
    <div
      aria-label="Pinboard. Drag the photos."
      className={`bg-muted relative h-[30rem] w-full max-w-3xl overflow-hidden rounded-2xl border ${className ?? ""}`}
      ref={board}
      role="group"
    >
      {photos.map((photo, index) => {
        const spot = SPOTS[index % SPOTS.length];
        return (
          <div
            className="absolute w-40 cursor-grab touch-none active:cursor-grabbing sm:w-48"
            data-pin
            key={photo.src}
            style={{ left: spot.left, top: spot.top }}
          >
            <figure
              className="rounded-[3px] bg-white p-2 pb-7 shadow-[0_2px_4px_#0002,0_12px_22px_-8px_#0004]"
              data-inner
              style={{ transform: `rotate(${spot.rotate}deg)` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={photo.caption} className="aspect-square w-full object-cover" draggable={false} src={photo.src} />
              <span aria-hidden className="pointer-events-none absolute -top-1 left-1/2 size-4 rounded-full bg-[radial-gradient(circle_at_35%_25%,#ffc5ad,#e34528_45%,#98270f)] shadow-[1px_3px_3px_#0005]" />
              <figcaption className="absolute inset-x-0 bottom-1.5 text-center text-xs font-medium text-slate-700">
                {photo.caption}
              </figcaption>
            </figure>
          </div>
        );
      })}
    </div>
  );
};
