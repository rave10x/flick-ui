"use client";

import { animate, utils } from "animejs";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export interface ImageTrailProps {
  children?: ReactNode;
  className?: string;
  /** Photos used for the trail, in order. */
  images: string[];
  /** Pixels the pointer must move before the next photo drops. */
  spacing?: number;
}

/** Moving the pointer leaves a trail of photos that pop in, drift and fade away. */
export const ImageTrail = ({ children, className, images, spacing = 90 }: ImageTrailProps) => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let last = { x: -999, y: -999 };
    let count = 0;
    const spawned = new Set<HTMLElement>();

    const drop = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (Math.hypot(x - last.x, y - last.y) < spacing) {
        return;
      }
      last = { x, y };
      const img = document.createElement("img");
      img.src = images[count % images.length];
      img.alt = "";
      count += 1;
      Object.assign(img.style, {
        borderRadius: "12px",
        border: "3px solid white",
        boxShadow: "0 4px 6px #0002, 0 14px 24px -8px #0004",
        height: "150px",
        left: `${x - 55}px`,
        objectFit: "cover",
        pointerEvents: "none",
        position: "absolute",
        top: `${y - 75}px`,
        width: "110px",
        zIndex: String(count),
      });
      node.appendChild(img);
      spawned.add(img);
      animate(img, {
        duration: 600,
        ease: "outExpo",
        opacity: [0, 1],
        rotate: [utils.random(-14, 14), utils.random(-8, 8)],
        scale: [0.72, 1],
        translateY: [20, 0],
      });
      animate(img, {
        delay: 540,
        duration: 500,
        ease: "inQuad",
        onComplete: () => {
          img.remove();
          spawned.delete(img);
        },
        opacity: 0,
        scale: 0.7,
        translateY: -16,
      });
    };

    node.addEventListener("pointermove", drop);
    return () => {
      node.removeEventListener("pointermove", drop);
      for (const img of spawned) {
        img.remove();
      }
    };
  }, [images, spacing]);

  return (
    <div className={`relative isolate overflow-hidden ${className ?? ""}`} ref={root}>
      {children}
    </div>
  );
};
