"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion, wrap } from "motion/react";
import { useRef } from "react";

export interface WallPhoto {
  alt?: string;
  src?: string;
  title: string;
}

const PHOTOS: WallPhoto[] = [
  { title: "Cappadocia" },
  { title: "Kyoto" },
  { title: "Paris" },
  { title: "Istanbul" },
  { title: "Agra" },
  { title: "Chicago" },
];

const TONES = ["from-blue-700 to-slate-900", "from-sky-700 to-slate-900", "from-teal-700 to-slate-900", "from-slate-600 to-slate-900"];

const Row = ({ direction, offset, photos, speed }: { direction: 1 | -1; offset: number; photos: WallPhoto[]; speed: number }) => {
  const reduceMotion = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const rate = useRef(1);
  const x = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !track.current) {
      return;
    }
    // Ease to a stop on hover and back up to speed on leave, instead of snapping.
    rate.current += ((paused.current ? 0 : 1) - rate.current) * 0.08;
    const half = track.current.scrollWidth / 2;
    if (half > 0) {
      x.set(wrap(-half, 0, x.get() + direction * speed * rate.current * (delta / 1000)));
    }
  });

  // The list is doubled so the loop has no seam.
  const doubled = [...photos.slice(offset), ...photos.slice(0, offset)];
  return (
    <div onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)}>
      <motion.div className="flex w-max" ref={track} style={{ x }}>
        {[...doubled, ...doubled].map((photo, index) => (
          <figure
            className="group relative mr-4 h-40 w-60 shrink-0 overflow-hidden rounded-2xl shadow-lg sm:h-48 sm:w-72"
            key={`${photo.title}-${index}`}
          >
            {photo.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt={photo.alt ?? photo.title}
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                draggable={false}
                loading="lazy"
                src={photo.src}
              />
            ) : (
              <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
            )}
            <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-slate-950/80 to-transparent p-3 text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {photo.title}
            </figcaption>
          </figure>
        ))}
      </motion.div>
    </div>
  );
};

/** Three rows of photos drifting in opposite directions. Hover a row and it eases to a stop. */
export default function MarqueeWall({
  eyebrow = "Wall of places",
  heading = "Every trip, always moving",
  photos = PHOTOS,
}: {
  eyebrow?: string;
  heading?: string;
  photos?: WallPhoto[];
}) {
  return (
    <section className="overflow-hidden bg-[#141315] [mask-image:linear-gradient(90deg,transparent,black_7%,black_93%,transparent)] py-20 text-white">
      <div className="mx-auto mb-10 max-w-2xl px-6 text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-sky-300 uppercase">{eyebrow}</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.052em]">
          {heading}
        </h2>
      </div>
      <div
        className="flex flex-col gap-4"
        style={{ maskImage: "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)" }}
      >
        <Row direction={-1} offset={0} photos={photos} speed={38} />
        <Row direction={1} offset={2} photos={photos} speed={30} />
        <Row direction={-1} offset={4} photos={photos} speed={46} />
      </div>
    </section>
  );
}
