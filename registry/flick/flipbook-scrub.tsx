"use client";

import { useRef } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react";

export interface FlipbookScrubProps {
  className?: string;
  /** Pass several photos to flip through. Pass one and it becomes a push-in zoom burst. */
  frames: string[];
  /** How many zoom frames to generate from a single photo. */
  zoomFrames?: number;
}

/** Slide across the image to scrub through a burst of frames, like a flipbook. Touches opacity only. */
export const FlipbookScrub = ({ className, frames, zoomFrames = 18 }: FlipbookScrubProps) => {
  const single = frames.length === 1;
  const list = single
    ? Array.from({ length: zoomFrames }, (_, index) => ({ scale: 1 + index * 0.035, src: frames[0] }))
    : frames.map((src) => ({ scale: 1, src }));
  const count = list.length;
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const readout = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const current = useRef(0);
  const root = useRef<HTMLDivElement>(null);

  const show = (index: number) => {
    const next = Math.min(count - 1, Math.max(0, index));
    if (next === current.current) {
      return;
    }
    const previous = images.current[current.current];
    const target = images.current[next];
    if (previous) {
      previous.style.opacity = "0";
    }
    if (target) {
      target.style.opacity = "1";
    }
    current.current = next;
    root.current?.setAttribute("aria-valuenow", String(next + 1));
    if (readout.current) {
      readout.current.textContent = `${String(next + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
    }
    if (bar.current) {
      bar.current.style.transform = `scaleX(${(next + 1) / count})`;
    }
  };

  const move = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    show(Math.floor(((event.clientX - rect.left) / rect.width) * count));
  };

  return (
    <div
      aria-label="Frame scrubber. Slide across, or use the arrow keys."
      aria-valuemax={count}
      aria-valuemin={1}
      aria-valuenow={1}
      className={`relative aspect-[16/10] w-full max-w-2xl cursor-ew-resize touch-pan-y overflow-hidden rounded-2xl bg-slate-950 shadow-xl outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${className ?? ""}`}
      onKeyDown={(event: ReactKeyboardEvent) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          show(current.current + 1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          show(current.current - 1);
        }
      }}
      onPointerMove={move}
      ref={root}
      role="slider"
      tabIndex={0}
    >
      {list.map((frame, index) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt=""
          className="absolute inset-0 size-full object-cover will-change-[opacity]"
          decoding="async"
          draggable={false}
          key={`${frame.src}-${index}`}
          loading={index === 0 ? "eager" : "lazy"}
          ref={(node) => {
            images.current[index] = node;
          }}
          src={frame.src}
          style={{ opacity: index === 0 ? 1 : 0, transform: frame.scale === 1 ? undefined : `scale(${frame.scale})` }}
        />
      ))}
      <span className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center gap-3 text-xs font-medium text-white">
        <span className="rounded-md border border-white/20 bg-slate-950/80 px-2.5 py-1 font-mono tabular-nums backdrop-blur" ref={readout}>
          {`01 / ${String(count).padStart(2, "0")}`}
        </span>
        <span className="h-2 flex-1 overflow-hidden bg-black/25 [mask-image:repeating-linear-gradient(90deg,black_0_3px,transparent_3px_6px)]">
          <span className="block h-full origin-left bg-white" ref={bar} style={{ transform: `scaleX(${1 / count})` }} />
        </span>
      </span>
    </div>
  );
};
