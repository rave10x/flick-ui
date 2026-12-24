"use client";

import { motion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useRef } from "react";

export interface ZoomImage {
  alt?: string;
  src?: string;
}

const LAYOUT = [
  { box: "h-[25vh] w-[25vw]", scale: 4 },
  { box: "-top-[30vh] left-[5vw] h-[30vh] w-[35vw]", scale: 5 },
  { box: "-top-[10vh] -left-[25vw] h-[45vh] w-[20vw]", scale: 6 },
  { box: "left-[27.5vw] h-[25vh] w-[25vw]", scale: 5 },
  { box: "top-[27.5vh] left-[5vw] h-[25vh] w-[20vw]", scale: 6 },
  { box: "top-[27.5vh] -left-[22.5vw] h-[25vh] w-[30vw]", scale: 8 },
  { box: "top-[22.5vh] left-[25vw] h-[15vh] w-[15vw]", scale: 9 },
];

const TONES = ["from-blue-700 to-slate-900", "from-sky-700 to-slate-900", "from-teal-700 to-slate-900", "from-slate-600 to-slate-900"];

const Layer = ({
  image,
  index,
  progress,
}: {
  image?: ZoomImage;
  index: number;
  progress: MotionValue<number>;
}) => {
  const { box, scale: target } = LAYOUT[index];
  const scale = useTransform(progress, [0, 1], [1, target]);

  return (
    <motion.div className="absolute top-0 flex size-full items-center justify-center" style={{ scale }}>
      <div className={`relative overflow-hidden rounded-xl ${box}`}>
        {image?.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt={image.alt ?? ""} className="size-full object-cover" loading="lazy" src={image.src} />
        ) : (
          <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
        )}
      </div>
    </motion.div>
  );
};

/** Scrolling zooms the centre photo outward, so the surrounding photos sweep past the viewer. */
export default function ZoomParallax({ images = [] }: { images?: ZoomImage[] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ offset: ["start start", "end end"], target: ref });

  return (
    <section className="relative h-[300svh] bg-[#161718] [&_img]:rounded-2xl" ref={ref}>
      <div className="sticky top-(--flick-sticky-top,0px) h-[calc(100svh-var(--flick-sticky-top,0px))] overflow-hidden">
        {LAYOUT.map((_, index) => (
          <Layer image={images[index]} index={index} key={index} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
