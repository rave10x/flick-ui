"use client";

import { useEffect, useRef, useState } from "react";

export interface ApertureRevealProps {
  className?: string;
  /** Open by itself the first time it scrolls into view. */
  auto?: boolean;
  blades?: number;
  image: string;
}

const REACH = 160;

/** A camera iris. The blades slide apart to reveal the photo, and close again on the next click. Transforms only. */
export const ApertureReveal = ({ auto = true, blades = 7, className, image }: ApertureRevealProps) => {
  const root = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const seen = useRef(false);

  useEffect(() => {
    const node = root.current;
    if (!node || !auto) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !seen.current) {
          seen.current = true;
          setTimeout(() => setOpen(true), 500);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [auto]);

  const step = 360 / blades;
  const half = (step / 2 + 4) * (Math.PI / 180);

  return (
    <button
      aria-label={open ? "Close the aperture" : "Open the aperture"}
      aria-pressed={open}
      className={`relative block aspect-[16/10] w-full max-w-2xl cursor-pointer overflow-hidden rounded-2xl bg-slate-950 shadow-xl outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${className ?? ""}`}
      onClick={() => setOpen((value) => !value)}
      ref={root}
      type="button"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className="size-full object-cover" decoding="async" draggable={false} loading="lazy" src={image} />
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 100 100">
        {Array.from({ length: blades }, (_, index) => {
          const angle = index * step;
          const left = `${50 - REACH * Math.sin(half)},${50 - REACH * Math.cos(half)}`;
          const right = `${50 + REACH * Math.sin(half)},${50 - REACH * Math.cos(half)}`;
          return (
            <polygon
              fill={index % 2 ? "#1b2330" : "#111822"}
              key={index}
              points={`50,50 ${left} ${right}`}
              stroke="#414958"
              strokeWidth="0.4"
              style={{
                transform: `rotate(${angle + (open ? 28 : 0)}deg) translateY(${open ? -150 : 0}px)`,
                transformOrigin: "50px 50px",
                transition: "transform 900ms cubic-bezier(0.7, 0, 0.2, 1)",
                transitionDelay: `${index * 35}ms`,
              }}
            />
          );
        })}
      </svg>
    </button>
  );
};
