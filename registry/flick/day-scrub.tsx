"use client";

import { useEffect, useRef } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react";

export interface DayScrubProps {
  className?: string;
  /** Photos in time order, e.g. day, sunset, dusk, night. */
  photos: string[];
}

const START_HOUR = 7;
const END_HOUR = 23;

const label = (t: number) => {
  const hour = START_HOUR + t * (END_HOUR - START_HOUR);
  const h = Math.floor(hour);
  const m = Math.floor((hour - h) * 60 / 15) * 15;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

/** Drag the sun across its arc to scrub one place from morning to night. Updates only opacity and one transform. */
export const DayScrub = ({ className, photos }: DayScrubProps) => {
  const layers = useRef<(HTMLImageElement | null)[]>([]);
  const sun = useRef<HTMLSpanElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const progress = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const apply = (t: number) => {
    progress.current = t;
    const last = photos.length - 1;
    layers.current.forEach((layer, index) => {
      if (layer) {
        layer.style.opacity = String(Math.max(0, 1 - Math.abs(t * last - index)));
      }
    });
    const el = box.current;
    if (sun.current && el) {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const x = 24 + t * (w - 48);
      const y = h - 28 - Math.sin(t * Math.PI) * (h * 0.38);
      sun.current.style.transform = `translate3d(${x - 16}px, ${y - 16}px, 0)`;
    }
    if (time.current) {
      time.current.textContent = label(t);
    }
    box.current?.setAttribute("aria-valuenow", String(Math.round(t * 100)));
  };

  useEffect(() => {
    apply(0);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fromPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    apply(Math.min(1, Math.max(0, (event.clientX - rect.left - 24) / (rect.width - 48))));
  };

  return (
    <div
      aria-label="Time of day. Drag the sun, or use the arrow keys."
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={0}
      className={`relative aspect-[16/10] w-full max-w-2xl cursor-ew-resize touch-none overflow-hidden rounded-2xl bg-slate-950 shadow-xl outline-none select-none focus-visible:ring-2 focus-visible:ring-blue-500 ${className ?? ""}`}
      onKeyDown={(event: ReactKeyboardEvent) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          apply(Math.min(1, progress.current + 0.05));
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          apply(Math.max(0, progress.current - 0.05));
        }
      }}
      onPointerDown={(event) => {
        dragging.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        fromPointer(event);
      }}
      onPointerMove={(event) => {
        if (dragging.current) {
          fromPointer(event);
        }
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      ref={box}
      role="slider"
      tabIndex={0}
    >
      {photos.map((src, index) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt=""
          className="absolute inset-0 size-full object-cover will-change-[opacity]"
          decoding="async"
          draggable={false}
          key={src}
          ref={(node) => {
            layers.current[index] = node;
          }}
          src={src}
          style={{ opacity: index === 0 ? 1 : 0 }}
        />
      ))}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path d="M 4 78 Q 50 -2 96 78" fill="none" stroke="rgba(255,255,255,0.45)" strokeDasharray="1.5 2.5" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="pointer-events-none absolute top-0 left-0 size-8 rounded-full bg-gradient-to-b from-white via-amber-100 to-orange-300 shadow-[0_0_30px_10px_rgb(253_224_71/0.55)] will-change-transform" ref={sun} />
      <span className="pointer-events-none absolute top-4 left-4 rounded-lg border border-white/25 bg-slate-950/65 px-3 py-1 font-mono text-sm text-white tabular-nums backdrop-blur" ref={time}>
        07:00
      </span>
    </div>
  );
};
