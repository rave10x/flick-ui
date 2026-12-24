"use client";

import { useState } from "react";

export interface DealSpreadProps {
  className?: string;
  /** Photos dealt face up. Use 4 to 7 for a good fan. */
  photos: string[];
}

/** A face-down deck. Press Deal and every card flips and fans out; press again to gather them. CSS transitions only. */
export const DealSpread = ({ className, photos }: DealSpreadProps) => {
  const [dealt, setDealt] = useState(false);
  const count = photos.length;

  return (
    <div className={`flex flex-col items-center gap-8 ${className ?? ""}`}>
      <div className="relative h-72 w-full max-w-2xl">
        {photos.map((src, index) => {
          const t = count > 1 ? index / (count - 1) - 0.5 : 0;
          const spread = dealt
            ? `translate(${t * 78 * count * 0.55}%, ${Math.abs(t) * 40}px) rotate(${t * 34}deg)`
            : `translate(${index * 0.6}px, ${-index * 0.8}px) rotate(0deg)`;
          return (
            <div
              className="absolute top-1/2 left-1/2 -mt-28 -ml-20 h-56 w-40 [perspective:900px]"
              key={src}
              style={{
                transform: spread,
                transition: "transform 510ms cubic-bezier(0.22, 1, 0.36, 1)",
                transitionDelay: `${(dealt ? index : count - index) * 60}ms`,
                zIndex: index,
              }}
            >
              <div
                className="relative size-full [transform-style:preserve-3d]"
                style={{
                  transform: dealt ? "rotateY(0deg)" : "rotateY(180deg)",
                  transition: "transform 510ms cubic-bezier(0.22, 1, 0.36, 1)",
                  transitionDelay: `${(dealt ? index : count - index) * 60}ms`,
                }}
              >
                <div className="absolute inset-0 overflow-hidden rounded-xl border-4 border-white shadow-xl [backface-visibility:hidden]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" className="size-full object-cover" decoding="async" draggable={false} loading="lazy" src={src} />
                </div>
                <div className="absolute inset-0 rounded-xl border-4 border-white bg-blue-800 bg-[repeating-linear-gradient(45deg,#ffffff30_0_1px,transparent_1px_7px),repeating-linear-gradient(-45deg,#ffffff30_0_1px,transparent_1px_7px)] shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <div className="absolute inset-3 rounded-md border-[3px] border-double border-white/80" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <button
        className="h-11 cursor-pointer rounded-full bg-blue-600 px-8 text-sm font-semibold text-white outline-none transition-colors hover:bg-blue-500 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
        onClick={() => setDealt((value) => !value)}
        type="button"
      >
        {dealt ? "Gather" : "Deal"}
      </button>
    </div>
  );
};
