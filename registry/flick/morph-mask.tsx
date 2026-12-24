"use client";

import { animate, svg } from "animejs";
import { useId, useRef, useState } from "react";

export interface MorphMaskProps {
  className?: string;
  /** One or more photos. Each click morphs the shape and moves to the next photo. */
  images: string[];
}

const SHAPES = [
  "M200 50 C282.8 50 350 117.2 350 200 C350 282.8 282.8 350 200 350 C117.2 350 50 282.8 50 200 C50 117.2 117.2 50 200 50 Z",
  "M200 40 C290 30 360 110 350 200 C340 290 270 360 190 350 C100 340 40 280 50 190 C60 100 120 50 200 40 Z",
  "M110 50 C170 50 230 50 290 50 C323 50 350 77 350 110 C350 170 350 230 350 290 C350 323 323 350 290 350 C230 350 170 350 110 350 C77 350 50 323 50 290 C50 230 50 170 50 110 C50 77 77 50 110 50 Z",
  "M200 40 C260 120 350 170 350 240 C350 310 290 360 200 360 C110 360 50 310 50 240 C50 170 140 120 200 40 Z",
];

/** A photo seen through a shape that morphs smoothly into a new shape on every click. */
export const MorphMask = ({ className, images }: MorphMaskProps) => {
  const id = useId().replace(/:/g, "");
  const clip = useRef<SVGPathElement>(null);
  const targets = useRef<(SVGPathElement | null)[]>([]);
  const group = useRef<SVGGElement>(null);
  const [index, setIndex] = useState(0);

  const morph = () => {
    const nextShape = (index + 1) % SHAPES.length;
    const target = targets.current[nextShape];
    if (clip.current && target) {
      animate(clip.current, { d: svg.morphTo(target), duration: 720, ease: "inOutExpo" });
    }
    if (group.current) {
      animate(group.current, { duration: 720, ease: "inOutExpo", rotate: `+=${nextShape % 2 === 0 ? 6 : -6}`, transformOrigin: "200px 200px" });
    }
    setIndex(nextShape);
  };

  const photo = index % images.length;

  return (
    <button
      aria-label="Morph the shape"
      className={`block size-80 max-w-full drop-shadow-[0_16px_14px_rgb(15_23_42/0.22)] cursor-pointer rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${className ?? ""}`}
      onClick={morph}
      type="button"
    >
      <svg className="size-full overflow-visible" viewBox="0 0 400 400">
        <defs>
          <clipPath id={`${id}-clip`}>
            <path d={SHAPES[0]} ref={clip} />
          </clipPath>
        </defs>
        <g aria-hidden="true" style={{ visibility: "hidden" }}>
          {SHAPES.map((d, shape) => (
            <path
              d={d}
              key={d}
              ref={(node) => {
                targets.current[shape] = node;
              }}
            />
          ))}
        </g>
        <g clipPath={`url(#${id}-clip)`}>
          <g ref={group}>
            {images.map((src, i) => (
              <image
                height="400"
                href={src}
                key={src}
                preserveAspectRatio="xMidYMid slice"
                style={{ opacity: i === photo ? 1 : 0, transition: "opacity 700ms ease" }}
                width="400"
              />
            ))}
          </g>
        </g>
      </svg>
    </button>
  );
};
