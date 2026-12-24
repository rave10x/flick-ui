"use client";

import { useState } from "react";

export interface DarkroomDevelopProps {
  className?: string;
  image: string;
  /** Seconds the print takes to develop. */
  seconds?: number;
}

/** A print in a developing tray. Press Develop and the image slowly appears, first in grey, then in colour. Opacity transitions only. */
export const DarkroomDevelop = ({ className, image, seconds = 5 }: DarkroomDevelopProps) => {
  const [round, setRound] = useState(0);
  const [started, setStarted] = useState(false);

  const develop = () => {
    if (started) {
      setStarted(false);
      setRound((value) => value + 1);
      return;
    }
    setStarted(true);
  };

  const ease = "cubic-bezier(0.4, 0, 0.2, 1)";

  return (
    <div className={`flex flex-col items-center gap-6 ${className ?? ""}`}>
      <div className="relative aspect-[4/3] w-full max-w-xl overflow-hidden rounded-sm bg-[#fffdf7] p-3 pb-7 shadow-[0_3px_5px_#0002,0_24px_46px_-14px_#0005]" key={round}>
        <div className="relative size-full overflow-hidden bg-stone-200">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            className="absolute inset-0 size-full object-cover grayscale contrast-125"
            decoding="async"
            draggable={false}
            src={image}
            style={{ opacity: started ? 1 : 0, transition: `opacity ${seconds * 0.7}s ${ease}` }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            className="absolute inset-0 size-full object-cover"
            decoding="async"
            draggable={false}
            src={image}
            style={{ opacity: started ? 1 : 0, transition: `opacity ${seconds * 0.5}s ${ease} ${seconds * 0.55}s` }}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-stone-100"
            style={{ opacity: started ? 0 : 0.85, transition: `opacity ${seconds}s ${ease}` }}
          />
        </div>
      </div>
      <button
        className="h-11 cursor-pointer rounded-full bg-blue-600 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_3px_rgb(0_0_0/0.06),0_2px_3px_rgb(15_23_42/0.09)] px-8 text-sm font-semibold text-white outline-none transition-colors hover:bg-blue-500 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
        onClick={develop}
        type="button"
      >
        {started ? "Start over" : "Develop"}
      </button>
    </div>
  );
};
