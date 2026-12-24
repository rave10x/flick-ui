"use client";

import { motion, useMotionValue } from "motion/react";
import { useRef, useState } from "react";

export interface TablePhoto {
  alt?: string;
  caption: string;
  src?: string;
}

const PHOTOS: TablePhoto[] = [
  { caption: "Packing day" },
  { caption: "Golden hour" },
  { caption: "The falls" },
  { caption: "Sunset, 6 pm" },
  { caption: "Up the ridge" },
  { caption: "Cabin light" },
];

const SPOTS = [
  { left: "6%", rotate: -7, top: "8%" },
  { left: "30%", rotate: 4, top: "34%" },
  { left: "54%", rotate: -3, top: "6%" },
  { left: "70%", rotate: 8, top: "40%" },
  { left: "14%", rotate: 5, top: "52%" },
  { left: "44%", rotate: -6, top: "58%" },
];

const TONES = ["from-blue-700 to-slate-800", "from-sky-700 to-slate-800", "from-teal-700 to-slate-800"];

const Polaroid = ({
  index,
  onFront,
  photo,
  constraints,
  z,
}: {
  constraints: React.RefObject<HTMLDivElement | null>;
  index: number;
  onFront: () => void;
  photo: TablePhoto;
  z: number;
}) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spot = SPOTS[index % SPOTS.length];

  return (
    <motion.figure
      className="absolute w-44 cursor-grab touch-none rounded-sm bg-white p-2.5 pb-8 shadow-[0_2px_3px_#12121240,0_12px_24px_-6px_#12121255] outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:cursor-grabbing sm:w-52"
      drag
      dragConstraints={constraints}
      dragElastic={0.12}
      dragMomentum={false}
      initial={{ rotate: spot.rotate }}
      onDragStart={onFront}
      onFocus={onFront}
      onKeyDown={(event) => {
        const moves: Record<string, [number, number]> = {
          ArrowDown: [0, 24],
          ArrowLeft: [-24, 0],
          ArrowRight: [24, 0],
          ArrowUp: [0, -24],
        };
        const move = moves[event.key];
        if (move) {
          event.preventDefault();
          x.set(x.get() + move[0]);
          y.set(y.get() + move[1]);
        }
      }}
      style={{ left: spot.left, top: spot.top, x, y, zIndex: z }}
      tabIndex={0}
      whileDrag={{ rotate: 0, scale: 1.06 }}
    >
      <div className="aspect-square overflow-hidden bg-slate-200">
        {photo.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt={photo.alt ?? photo.caption} className="size-full object-cover" draggable={false} loading="lazy" src={photo.src} />
        ) : (
          <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
        )}
      </div>
      <figcaption className="absolute inset-x-0 bottom-2 text-center text-xs font-medium text-slate-700">
        {photo.caption}
      </figcaption>
    </motion.figure>
  );
};

/** Photos scattered like prints on a table. Drag any of them, and the one you touch comes to the front. */
export default function PhotoTable({ photos = PHOTOS }: { photos?: TablePhoto[] }) {
  const table = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState(() => photos.map((_, index) => index));

  const bringToFront = (index: number) =>
    setOrder((current) => [...current.filter((item) => item !== index), index]);

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20">
      <h2 className="mb-8 text-[clamp(2.25rem,1.2rem+4vw,4.5rem)] leading-none font-bold tracking-[-0.05em]">
        From the trip
      </h2>
      <div className="bg-[#817562] [background-image:repeating-linear-gradient(86deg,#ffffff08_0_1px,transparent_1px_5px)] relative h-[34rem] overflow-hidden rounded-[1.75rem] border" ref={table}>
        {photos.map((photo, index) => (
          <Polaroid
            constraints={table}
            index={index}
            key={photo.caption}
            onFront={() => bringToFront(index)}
            photo={photo}
            z={order.indexOf(index) + 1}
          />
        ))}
      </div>
    </section>
  );
}
