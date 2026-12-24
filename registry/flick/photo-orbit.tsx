"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export interface PhotoOrbitProps {
  children?: ReactNode;
  className?: string;
  photos: string[];
  /** Seconds for one lap. */
  period?: number;
}

/** Photos circle a headline on a tilted ellipse, bigger and brighter at the front. One rAF loop, transforms only, pauses off-screen. */
export const PhotoOrbit = ({ children, className, period = 28, photos }: PhotoOrbitProps) => {
  const root = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const node = root.current;
    if (!node) {
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = node.clientWidth;
    let height = node.clientHeight;
    let angle = 0;
    let last = 0;
    let raf = 0;
    let visible = true;
    let hovered = false;

    const render = () => {
      const count = photos.length;
      for (let i = 0; i < count; i += 1) {
        const el = items.current[i];
        if (!el) {
          continue;
        }
        const a = angle + (i / count) * Math.PI * 2;
        const depth = (Math.sin(a) + 1) / 2;
        const x = Math.cos(a) * width * 0.42;
        const y = Math.sin(a) * height * 0.29;
        const scale = 0.55 + depth * 0.6;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
        el.style.opacity = String(0.62 + depth * 0.38);
        el.style.zIndex = String(Math.round(depth * 10));
      }
    };

    const tick = (time: number) => {
      const delta = last ? Math.min(64, time - last) : 0;
      last = time;
      if (visible && !hovered && !reduce) {
        angle += (delta / 1000) * ((Math.PI * 2) / period);
        render();
      }
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    const resize = new ResizeObserver(() => {
      width = node.clientWidth;
      height = node.clientHeight;
      render();
    });
    const enter = () => {
      hovered = true;
    };
    const leave = () => {
      hovered = false;
    };
    observer.observe(node);
    resize.observe(node);
    node.addEventListener("pointerenter", enter);
    node.addEventListener("pointerleave", leave);
    render();
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      resize.disconnect();
      node.removeEventListener("pointerenter", enter);
      node.removeEventListener("pointerleave", leave);
    };
  }, [period, photos]);

  return (
    <div className={`relative isolate flex h-[32rem] w-full items-center justify-center overflow-hidden ${className ?? ""}`} ref={root}>
      <div className="relative z-[20] text-center">{children}</div>
      {photos.map((src, index) => (
        <div
          className="absolute top-1/2 left-1/2 aspect-[3/4] w-28 overflow-hidden rounded-xl border-[3px] border-white shadow-[0_3px_6px_#0002,0_12px_18px_-8px_#0005] will-change-transform sm:w-32"
          key={src}
          ref={(node) => {
            items.current[index] = node;
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-full object-cover" decoding="async" draggable={false} loading="lazy" src={src} />
        </div>
      ))}
    </div>
  );
};
