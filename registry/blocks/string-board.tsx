"use client";

import { motion, useMotionValue, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface Props {
  images?: string[];
}

const NOTES = [
  { at: [0.1, 0.14], tilt: -4, title: "Day 1 · Arrive" },
  { at: [0.4, 0.5], tilt: 3, title: "Day 3 · Lost, happily" },
  { at: [0.72, 0.1], tilt: -2, title: "Day 5 · The ridge" },
  { at: [0.66, 0.58], tilt: 4, title: "Day 6 · Rain" },
  { at: [0.14, 0.58], tilt: -3, title: "Day 9 · Home" },
];
const LINKS: [number, number][] = [[0, 1], [1, 2], [2, 3], [1, 3], [3, 4], [1, 4]];
const TONES = ["from-orange-300 to-rose-500", "from-sky-300 to-indigo-500", "from-lime-300 to-emerald-600", "from-amber-200 to-orange-500", "from-pink-300 to-fuchsia-500"];

const Pin = ({ boardRef, card, dx, dy, image, index, onGrab, size, tone, w, z, note }: { boardRef: React.RefObject<HTMLDivElement | null>; card: number; dx: MotionValue<number>; dy: MotionValue<number>; image?: string; index: number; note: (typeof NOTES)[number]; onGrab: (id: number) => void; size: number; tone: string; w: MotionValue<number>; z: number }) => {
  const left = useTransform(w, (width) => Math.round(note.at[0] * (width - size)));
  return (
    <motion.div
      className="absolute cursor-grab bg-white p-2 pb-3 shadow-[0_18px_26px_-12px_rgb(0_0_0/0.5)] active:cursor-grabbing"
      drag
      dragConstraints={boardRef}
      dragElastic={0.1}
      dragMomentum={false}
      initial={{ opacity: 0, rotate: note.tilt - 8, scale: 0.85 }}
      key={card}
      onDragStart={() => onGrab(index)}
      onPointerDown={() => onGrab(index)}
      style={{ left, top: `${note.at[1] * 100}%`, width: size, x: dx, y: dy, zIndex: z }}
      transition={{ damping: 14, delay: index * 0.1, stiffness: 160, type: "spring" }}
      viewport={{ once: true }}
      whileDrag={{ rotate: 0, scale: 1.08 }}
      whileHover={{ rotate: note.tilt * -0.4 }}
      whileInView={{ opacity: 1, rotate: note.tilt, scale: 1 }}
    >
      <span aria-hidden className="absolute -top-2 left-1/2 size-4 -translate-x-1/2 rounded-full bg-red-600 shadow-[0_3px_5px_rgb(0_0_0/0.4)]" />
      <div className={`aspect-[4/5] overflow-hidden bg-gradient-to-br ${tone}`}>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt="" className="size-full object-cover" draggable={false} src={image} />
        ) : null}
      </div>
      <p className="mt-2 text-center font-serif text-[13px] leading-tight text-stone-800 italic">{note.title}</p>
    </motion.div>
  );
};

const Thread = ({ a, b, h, offsets, size, w }: { a: number; b: number; h: MotionValue<number>; offsets: { x: MotionValue<number>; y: MotionValue<number> }[]; size: number; w: MotionValue<number> }) => {
  const d = useTransform([w, h, offsets[a].x, offsets[a].y, offsets[b].x, offsets[b].y], (values) => {
    const [width, height, ax, ay, bx, by] = values as number[];
    const x1 = NOTES[a].at[0] * (width - size) + ax + size / 2;
    const y1 = NOTES[a].at[1] * height + ay + 6;
    const x2 = NOTES[b].at[0] * (width - size) + bx + size / 2;
    const y2 = NOTES[b].at[1] * height + by + 6;
    const sag = Math.min(70, Math.hypot(x2 - x1, y2 - y1) * 0.16);
    return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${((x1 + x2) / 2).toFixed(1)} ${(((y1 + y2) / 2) + sag).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  });
  return <motion.path d={d} fill="none" stroke="#b91c1c" strokeLinecap="round" strokeWidth="2.2" />;
};

/** A cork board of pinned photos joined by red string. Drag a photo and every thread tied to it pulls and sags with it. */
export default function StringBoard({ images = [] }: Props) {
  const board = useRef<HTMLDivElement>(null);
  const w = useMotionValue(900);
  const h = useMotionValue(520);
  const [size, setSize] = useState(160);
  const [order, setOrder] = useState<number[]>([]);
  const o0x = useMotionValue(0), o0y = useMotionValue(0), o1x = useMotionValue(0), o1y = useMotionValue(0), o2x = useMotionValue(0), o2y = useMotionValue(0), o3x = useMotionValue(0), o3y = useMotionValue(0), o4x = useMotionValue(0), o4y = useMotionValue(0);
  const offsets = [{ x: o0x, y: o0y }, { x: o1x, y: o1y }, { x: o2x, y: o2y }, { x: o3x, y: o3y }, { x: o4x, y: o4y }];

  useEffect(() => {
    const node = board.current;
    if (!node) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => {
      w.set(entry.contentRect.width);
      h.set(entry.contentRect.height);
      setSize(entry.contentRect.width < 560 ? 108 : 168);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [h, w]);

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#c58e5f40,transparent_70%)] bg-[#2a211b] px-4 py-14 text-[#f6efe0] sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-5">
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase opacity-70">Case file · Nine days</p>
          <h2 className="mt-2 font-serif text-[clamp(2rem,1.2rem+3vw,3.5rem)] leading-none italic">Connect the dots.</h2>
        </div>
        <div
          className="relative h-[34rem] overflow-hidden rounded-[22px] shadow-[inset_0_0_0_8px_#7c4a21,inset_0_0_60px_rgb(0_0_0/0.35)] sm:h-[36rem]"
          ref={board}
          style={{ background: "radial-gradient(circle at 20% 20%, #c8905a, #b07a45 60%, #9a6a3a)" }}
        >
          <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible" style={{ zIndex: 50 }}>
            {LINKS.map(([a, b]) => (
              <Thread a={a} b={b} h={h} key={`${a}-${b}`} offsets={offsets} size={size} w={w} />
            ))}
          </svg>
          {NOTES.map((note, index) => (
            <Pin boardRef={board} card={index} dx={offsets[index].x} dy={offsets[index].y} image={images[index % Math.max(images.length, 1)]} index={index} key={index} note={note} onGrab={(id) => setOrder((previous) => [...previous.filter((value) => value !== id), id])} size={size} tone={TONES[index]} w={w} z={order.indexOf(index) + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
