"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";

export interface PolaroidPhoto {
  alt?: string;
  caption: string;
  src?: string;
}

const PHOTOS: PolaroidPhoto[] = [
  { caption: "Cappadocia, 6am" },
  { caption: "Over the wing" },
  { caption: "Kyoto, back street" },
  { caption: "Golden hour" },
  { caption: "Istanbul rooftops" },
];

/** Where each print lands (percent of the table) and how it is turned. */
const SLOTS = [
  { left: "6%", rotate: -7, top: "10%" },
  { left: "30%", rotate: 4, top: "4%" },
  { left: "54%", rotate: -3, top: "14%" },
  { left: "17%", rotate: 6, top: "42%" },
  { left: "44%", rotate: -5, top: "44%" },
];

const TONES = ["from-blue-700 to-slate-900", "from-sky-700 to-slate-900", "from-teal-700 to-slate-900", "from-slate-600 to-slate-900"];

/** Instant prints taped to a table. They drop in, and you can drag any of them to the top of the pile. */
export default function PolaroidPile({ photos = PHOTOS }: { photos?: PolaroidPhoto[] }) {
  const reduceMotion = useReducedMotion();
  const table = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState(() => photos.map((_, index) => index));

  const raise = (index: number) => setOrder((current) => [...current.filter((item) => item !== index), index]);

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:19px_19px] overflow-hidden bg-stone-100 px-6 py-16 text-stone-900 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Pinned memories</h2>
        <p className="mt-3 text-stone-500">Drag any print to the top of the pile.</p>
      </div>
      <div
        className="relative mx-auto mt-10 h-[30rem] w-full max-w-3xl rounded-3xl border border-stone-200 bg-[radial-gradient(circle,rgb(120_113_108/0.18)_1px,transparent_1px)] [background-size:20px_20px]"
        ref={table}
      >
        {photos.map((photo, index) => {
          const slot = SLOTS[index % SLOTS.length];
          return (
            <motion.figure
              animate={{ opacity: 1, rotate: slot.rotate, y: 0 }}
              className="absolute w-36 cursor-grab bg-white p-2.5 pb-9 shadow-[0_18px_40px_-18px_rgb(41_37_36/0.55)] active:cursor-grabbing sm:w-52 sm:p-3 sm:pb-12"
              drag
              dragConstraints={table}
              dragElastic={0.1}
              dragMomentum={false}
              initial={reduceMotion ? false : { opacity: 0, rotate: slot.rotate + (index % 2 ? 24 : -24), y: -360 }}
              key={photo.caption}
              onDragStart={() => raise(index)}
              onPointerDown={() => raise(index)}
              style={{ left: slot.left, top: slot.top, zIndex: order.indexOf(index) + 1 }}
              transition={{ damping: 16, delay: reduceMotion ? 0 : 0.15 + index * 0.14, stiffness: 120, type: "spring" }}
              whileDrag={{ scale: 1.06 }}
              whileHover={{ scale: 1.03 }}
            >
              <svg aria-hidden className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 -rotate-2" viewBox="0 0 64 24">
                <path d="M2 3 L6 1 L10 3 L14 1 L18 3 L22 1 L26 3 L30 1 L34 3 L38 1 L42 3 L46 1 L50 3 L54 1 L58 3 L62 1 V21 L58 23 L54 21 L50 23 L46 21 L42 23 L38 21 L34 23 L30 21 L26 23 L22 21 L18 23 L14 21 L10 23 L6 21 L2 23 Z" fill="rgb(253 224 71 / 0.75)" />
              </svg>
              <div className="aspect-square w-full overflow-hidden bg-stone-200">
                {photo.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt={photo.alt ?? photo.caption} className="size-full object-cover" draggable={false} loading="lazy" src={photo.src} />
                ) : (
                  <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
                )}
              </div>
              <figcaption className="absolute inset-x-0 bottom-2 text-center font-serif text-sm text-stone-600 italic sm:bottom-3 sm:text-base">
                {photo.caption}
              </figcaption>
            </motion.figure>
          );
        })}
      </div>
    </section>
  );
}
