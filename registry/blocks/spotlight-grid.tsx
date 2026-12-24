"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";

export interface SpotPhoto {
  alt?: string;
  src?: string;
}

const TONES = ["from-blue-500 to-indigo-700", "from-teal-500 to-emerald-700", "from-amber-500 to-orange-700", "from-rose-500 to-pink-700", "from-violet-500 to-indigo-700", "from-lime-500 to-green-700", "from-cyan-500 to-sky-700", "from-fuchsia-500 to-purple-700"];

const Grid = ({ photos, color }: { photos: SpotPhoto[]; color: boolean }) => (
  <div className="grid size-full grid-cols-2 gap-3 p-3 sm:grid-cols-4">
    {photos.map((photo, index) => (
      <div className="overflow-hidden rounded-xl" key={index}>
        {photo.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt={color ? "" : (photo.alt ?? "")} className="size-full object-cover" draggable={false} loading="lazy" src={photo.src} />
        ) : (
          <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
        )}
      </div>
    ))}
  </div>
);

/** A dim, grey grid that lights up in colour under a soft spotlight. With no pointer it sweeps by itself. */
export default function SpotlightGrid({
  heading = "Shine a light on it",
  photos,
  subheading = "Move your pointer across the grid.",
}: {
  heading?: string;
  photos?: SpotPhoto[];
  subheading?: string;
}) {
  const items = photos ?? Array.from({ length: 8 }, () => ({}));
  const reduceMotion = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const rawX = useMotionValue(200);
  const rawY = useMotionValue(160);
  const x = useSpring(rawX, { damping: 30, stiffness: 160 });
  const y = useSpring(rawY, { damping: 30, stiffness: 160 });
  const mask = useMotionTemplate`radial-gradient(circle 170px at ${x}px ${y}px, #000 0%, rgb(0 0 0 / 0.9) 45%, transparent 100%)`;

  useEffect(() => {
    if (active || reduceMotion) {
      return;
    }
    const width = stage.current?.clientWidth ?? 600;
    const sweepX = animate(rawX, [width * 0.15, width * 0.85, width * 0.15], { duration: 9, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY });
    const sweepY = animate(rawY, [90, 260, 90], { duration: 6.5, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY });
    return () => {
      sweepX.stop();
      sweepY.stop();
    };
  }, [active, rawX, rawY, reduceMotion]);

  return (
    <section className="[background-image:radial-gradient(#ffffff12_0.9px,transparent_1px)] [background-size:32px_32px] bg-slate-950 px-4 py-16 text-white sm:px-6 sm:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <h2 className="text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">{heading}</h2>
        <p className="mt-3 text-white/60">{subheading}</p>
      </div>
      <div
        className="relative mx-auto h-[26rem] max-w-4xl overflow-hidden rounded-3xl border border-white/10 sm:h-[22rem]"
        onPointerEnter={() => setActive(true)}
        onPointerLeave={() => setActive(false)}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          rawX.set(event.clientX - rect.left);
          rawY.set(event.clientY - rect.top);
        }}
        ref={stage}
      >
        <div className="absolute inset-0 opacity-45 [filter:grayscale(1)_brightness(0.7)]">
          <Grid color={false} photos={items} />
        </div>
        <motion.div aria-hidden className="absolute inset-0" style={{ maskImage: mask, WebkitMaskImage: mask }}>
          <Grid color photos={items} />
        </motion.div>
        <motion.div aria-hidden className="pointer-events-none absolute size-[340px] rounded-full border border-white/20" style={{ left: x, marginLeft: -170, marginTop: -170, top: y }} />
      </div>
    </section>
  );
}
