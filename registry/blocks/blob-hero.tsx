"use client";

import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";

const N = 8;

/** A closed smooth curve through N points. Every blob has the same structure, so motion can morph between them. */
const blob = (radii: number[]) => {
  const pts = radii.map((r, i) => {
    const angle = (i / N) * Math.PI * 2;
    return [200 + Math.cos(angle) * r, 200 + Math.sin(angle) * r];
  });
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < N; i++) {
    const p0 = pts[(i + N - 1) % N];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % N];
    const p3 = pts[(i + 2) % N];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
  }
  return `${d}Z`;
};

const SHAPES = [
  blob([170, 188, 160, 182, 168, 190, 158, 180]),
  blob([186, 160, 184, 166, 190, 158, 182, 170]),
  blob([160, 182, 190, 158, 176, 186, 166, 188]),
  blob([170, 188, 160, 182, 168, 190, 158, 180]),
];

interface BlobHeroProps {
  eyebrow?: string;
  image?: string;
  title?: string;
}

/** A hero whose photo sits inside a slowly morphing SVG blob, with chips floating around it. */
export default function BlobHero({ eyebrow = "Slow travel", image, title = "Go somewhere that changes you" }: BlobHeroProps) {
  const reduceMotion = useReducedMotion();
  const id = useId().replace(/:/g, "");
  const morph = reduceMotion
    ? undefined
    : { d: SHAPES, transition: { duration: 16, ease: "easeInOut" as const, repeat: Number.POSITIVE_INFINITY } };

  return (
    <section className="[background-image:radial-gradient(ellipse_at_72%_40%,#9564ef21,transparent_70%)] overflow-hidden bg-white py-16 text-slate-900 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2">
        <div className="flex flex-col items-start gap-5">
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="font-mono text-xs tracking-[0.18em] text-blue-600 uppercase"
            initial={{ opacity: 0, y: 12 }}
          >
            {eyebrow}
          </motion.p>
          <motion.h2
            animate={{ opacity: 1, y: 0 }}
            className="text-[clamp(2.25rem,1.2rem+4vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance"
            initial={{ opacity: 0, y: 18 }}
            transition={{ delay: 0.08, duration: 0.6 }}
          >
            {title}
          </motion.h2>
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md text-lg text-pretty text-slate-600"
            initial={{ opacity: 0, y: 18 }}
            transition={{ delay: 0.16, duration: 0.6 }}
          >
            Small groups, local guides and enough free time to get properly lost.
          </motion.p>
          <motion.a
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 inline-flex h-11 items-center rounded-full bg-slate-900 px-6 text-sm font-medium text-white motion-safe:transition-colors hover:bg-slate-700"
            href="#"
            initial={{ opacity: 0, y: 18 }}
            transition={{ delay: 0.24, duration: 0.6 }}
          >
            See the trips
          </motion.a>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md">
          <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 400 400">
            <motion.path
              animate={morph}
              d={SHAPES[1]}
              fill="none"
              stroke="#2563eb"
              strokeDasharray="4 8"
              strokeOpacity={0.5}
              strokeWidth={1.5}
              style={{ rotate: 12, transformOrigin: "200px 200px", scale: 1.04 }}
            />
          </svg>
          <svg className="absolute inset-0 size-full" role="img" viewBox="0 0 400 400">
            <title>Photo inside a morphing shape</title>
            <defs>
              <clipPath id={id}>
                <motion.path animate={morph} d={SHAPES[0]} />
              </clipPath>
            </defs>
            {image ? (
              <image clipPath={`url(#${id})`} height="400" href={image} preserveAspectRatio="xMidYMid slice" width="400" />
            ) : (
              <rect clipPath={`url(#${id})`} fill="#1d4ed8" height="400" width="400" />
            )}
          </svg>
          <motion.span
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            className="absolute top-[10%] -left-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium shadow-lg ring-1 shadow-slate-900/10 ring-slate-900/5 sm:-left-6"
            transition={{ duration: 5, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
          >
            4.9 ★ from 2,100 trips
          </motion.span>
          <motion.span
            animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
            className="absolute right-0 bottom-[14%] rounded-full bg-slate-900 px-3.5 py-1.5 text-sm font-medium text-white shadow-lg sm:-right-4"
            transition={{ delay: 0.8, duration: 6, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
          >
            12 guides on call
          </motion.span>
        </div>
      </div>
    </section>
  );
}
