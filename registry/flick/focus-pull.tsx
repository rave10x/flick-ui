"use client";

import { useEffect, useRef, useState } from "react";
import type { WheelEvent as ReactWheelEvent } from "react";

export interface FocusPullProps {
  className?: string;
  image: string;
}

const MIN = 120;
const MAX = 380;

/** A blurred photo with a sharp lens that follows you. Scroll over it to change the aperture. Transforms only. */
export const FocusPull = ({ className, image }: FocusPullProps) => {
  const root = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const sharp = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const target = useRef({ x: 0, y: 0 });
  const [size, setSize] = useState(220);
  const [box, setBox] = useState({ height: 0, width: 0 });

  const place = (x: number, y: number) => {
    const left = x - size / 2;
    const top = y - size / 2;
    if (lens.current) {
      lens.current.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    }
    if (sharp.current) {
      sharp.current.style.transform = `translate3d(${-left}px, ${-top}px, 0)`;
    }
  };

  useEffect(() => {
    const node = root.current;
    if (!node) {
      return;
    }
    const observer = new ResizeObserver(() => {
      setBox({ height: node.clientHeight, width: node.clientWidth });
      target.current = { x: node.clientWidth / 2, y: node.clientHeight / 2 };
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    place(target.current.x || box.width / 2, target.current.y || box.height / 2);
  }, [box, size]); // eslint-disable-line react-hooks/exhaustive-deps

  const move = (clientX: number, clientY: number) => {
    const rect = root.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }
    target.current = { x: clientX - rect.left, y: clientY - rect.top };
    if (!frame.current) {
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        place(target.current.x, target.current.y);
      });
    }
  };

  const fStop = (1.4 + ((size - MIN) / (MAX - MIN)) * 6.6).toFixed(1);

  return (
    <div
      className={`relative aspect-[16/10] w-full max-w-2xl touch-none overflow-hidden rounded-2xl bg-slate-950 ${className ?? ""}`}
      onPointerMove={(event) => move(event.clientX, event.clientY)}
      onWheel={(event: ReactWheelEvent) => setSize((value) => Math.min(MAX, Math.max(MIN, value - event.deltaY * 0.3)))}
      ref={root}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className="size-full scale-110 object-cover blur-lg" decoding="async" draggable={false} src={image} />
      <div
        className="pointer-events-none absolute top-0 left-0 overflow-hidden rounded-full shadow-[0_0_0_2px_rgb(255_255_255/0.7),0_20px_50px_rgb(0_0_0/0.5)] will-change-transform"
        ref={lens}
        style={{ height: size, width: size }}
      >
        <div className="absolute top-0 left-0 will-change-transform" ref={sharp} style={{ height: box.height, width: box.width }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-full object-cover" decoding="async" draggable={false} src={image} />
        </div>
        <span aria-hidden className="absolute inset-2 rounded-full border border-dashed border-white/50" />
        <span aria-hidden className="absolute top-1/2 left-1/2 size-5 -translate-1/2 rounded-[3px] border border-amber-300 shadow-sm" />
      </div>
      <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-slate-950/70 px-3 py-1 font-mono text-xs text-white tabular-nums backdrop-blur">
        f/{fStop}
      </span>
    </div>
  );
};
