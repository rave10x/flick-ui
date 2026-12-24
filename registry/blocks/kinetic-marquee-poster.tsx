"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useSpring, useTransform, wrap } from "motion/react";
import type { MotionValue } from "motion/react";
import { useRef } from "react";

interface Props {
  images?: string[];
}

const ROWS = [
  { dir: -1 as const, words: ["Make", "noise", "Make", "friends", "Make", "mess"], base: 70 },
  { dir: 1 as const, words: ["Slow", "is", "smooth", "smooth", "is", "fast"], base: 54 },
  { dir: -1 as const, words: ["Ship", "it", "Then", "ship", "it", "better"], base: 86 },
];

const TONES = ["from-pink-400 to-rose-600", "from-yellow-300 to-orange-500", "from-sky-300 to-blue-600"];

const Row = ({ dir, base, images, offset, words, kick }: { base: number; dir: -1 | 1; images: string[]; kick: MotionValue<number>; offset: number; words: string[] }) => {
  const reduceMotion = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const hold = useRef(false);
  const rate = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !track.current) {
      return;
    }
    // Moving the pointer pushes every row; letting go lets it settle back to its own pace.
    const target = hold.current ? 0 : 1 + Math.abs(kick.get()) * 0.012;
    rate.current += (target - rate.current) * 0.08;
    const half = track.current.scrollWidth / 2;
    x.set(wrap(-half, 0, x.get() + dir * base * rate.current * (delta / 1000)));
  });

  const items = [...words, ...words];
  return (
    <div onPointerEnter={() => (hold.current = true)} onPointerLeave={() => (hold.current = false)}>
      <motion.div className="flex w-max items-center" ref={track} style={{ x }}>
        {items.map((word, index) => {
          const outline = (index + offset) % 2 === 1;
          const picture = images[(index + offset) % Math.max(images.length, 1)];
          return (
            <span className="flex items-center" key={index}>
              <span className={`pr-[0.25em] text-[clamp(4rem,14vw,11rem)] leading-[0.95] font-black tracking-[-0.05em] uppercase ${outline ? "text-transparent [-webkit-text-stroke:2px_#f5efe0]" : "text-[#f5efe0]"}`}>{word}</span>
              <motion.span
                className="mr-[0.5em] inline-block h-[clamp(3rem,9vw,7rem)] w-[clamp(5rem,15vw,12rem)] shrink-0 overflow-hidden rounded-full"
                whileHover={{ rotate: index % 2 ? 6 : -6, scale: 1.12 }}
              >
                {picture ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt="" className="size-full object-cover" draggable={false} src={picture} />
                ) : (
                  <span className={`block size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
                )}
              </motion.span>
              <motion.svg animate={reduceMotion ? undefined : { rotate: 360 }} aria-hidden className="mr-[0.5em] size-[clamp(2rem,6vw,4.5rem)] shrink-0 text-[#d7ff3a]" fill="currentColor" transition={{ duration: 8, ease: "linear", repeat: Number.POSITIVE_INFINITY }} viewBox="0 0 24 24">
                <path d="M12 0l2.2 8.2L22 4.6l-4.6 7.4L22 19.4l-7.8-3.6L12 24l-2.2-8.2L2 19.4l4.6-7.4L2 4.6l7.8 3.6z" />
              </motion.svg>
            </span>
          );
        })}
      </motion.div>
    </div>
  );
};

/** Three rows of poster-size words that drift on their own, lean into the pointer's speed, speed up when you move and stop to be read when you rest on one. */
export default function KineticMarqueePoster({ images = [] }: Props) {
  const last = useRef({ t: 0, x: 0 });
  const kick = useMotionValue(0);
  const smooth = useSpring(kick, { damping: 24, stiffness: 120 });
  const skew = useTransform(smooth, (value) => Math.max(-14, Math.min(14, value * -0.05)));

  return (
    <section
      className="overflow-hidden bg-[#2032e3] [background-image:repeating-linear-gradient(0deg,#0001_0_1px,transparent_1px_4px)] py-14 sm:py-20"
      onPointerLeave={() => kick.set(0)}
      onPointerMove={(event) => {
        const now = performance.now();
        const dt = Math.max(1, now - last.current.t);
        kick.set(((event.clientX - last.current.x) / dt) * 40);
        last.current = { t: now, x: event.clientX };
      }}
    >
      <motion.div className="flex flex-col gap-1 sm:gap-3" style={{ skewX: skew }}>
        {ROWS.map((row, index) => (
          <Row base={row.base} dir={row.dir} images={images} key={index} kick={smooth} offset={index} words={row.words} />
        ))}
      </motion.div>
      <p className="mt-8 px-6 text-center font-mono text-[11px] tracking-[0.2em] text-[#f5efe0]/70 uppercase">Move to push · rest on a row to read it</p>
    </section>
  );
}
