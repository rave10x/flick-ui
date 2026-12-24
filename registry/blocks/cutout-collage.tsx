"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useRef, useState } from "react";

interface Props {
  images?: string[];
}

const SHAPES = [
  "polygon(4% 8%, 38% 0%, 71% 5%, 98% 2%, 100% 46%, 95% 93%, 62% 100%, 30% 95%, 2% 100%, 0% 52%)",
  "polygon(0% 12%, 28% 3%, 55% 10%, 100% 0%, 96% 44%, 100% 88%, 70% 96%, 36% 100%, 6% 92%)",
  "polygon(10% 0%, 90% 6%, 100% 36%, 94% 100%, 48% 94%, 0% 100%, 6% 50%)",
  "polygon(0% 0%, 100% 8%, 92% 54%, 100% 100%, 40% 92%, 8% 100%)",
];

const PIECES = [
  { depth: 10, left: 4, rotate: -6, shape: 0, top: 4, w: "clamp(8rem,20vw,15rem)" },
  { depth: 24, left: 30, rotate: 4, shape: 1, top: 14, w: "clamp(7rem,17vw,13rem)" },
  { depth: 16, left: 54, rotate: -3, shape: 2, top: 3, w: "clamp(6.5rem,15vw,12rem)" },
  { depth: 34, left: 74, rotate: 7, shape: 3, top: 12, w: "clamp(6.5rem,15vw,12rem)" },
];
const TONES = ["#f97316", "#2563eb", "#16a34a", "#db2777"];

const Piece = ({ depth, image, index, mx, my, piece, top, onGrab }: { depth: number; image?: string; index: number; mx: MotionValue<number>; my: MotionValue<number>; onGrab: (id: number) => void; piece: (typeof PIECES)[number]; top: number }) => {
  const px = useTransform(mx, (value) => value * depth);
  const py = useTransform(my, (value) => value * depth);
  const [held, setHeld] = useState(false);
  return (
    <motion.div className="absolute" style={{ left: `${piece.left}%`, top: `${piece.top}%`, x: px, y: py, zIndex: top }}>
      <motion.div
        animate={{ rotate: held ? 0 : piece.rotate, scale: held ? 1.06 : 1 }}
        className="cursor-grab touch-none active:cursor-grabbing"
        drag
        dragMomentum={false}
        onDragEnd={() => setHeld(false)}
        onDragStart={() => setHeld(true)}
        onPointerDown={() => onGrab(index)}
        style={{ filter: held ? "drop-shadow(0 26px 22px rgb(0 0 0 / 0.4))" : "drop-shadow(0 10px 10px rgb(0 0 0 / 0.3))", width: piece.w }}
        transition={{ damping: 16, stiffness: 240, type: "spring" }}
      >
        <div className="bg-white p-[6px]" style={{ clipPath: SHAPES[piece.shape] }}>
          <div className="aspect-[4/5] w-full" style={{ background: TONES[index], clipPath: SHAPES[piece.shape] }}>
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" className="size-full object-cover" draggable={false} src={image} />
            ) : null}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/** Torn paper cut-outs on a pasteboard. They drift at different depths as the pointer moves, lift when you pick one up, and whichever you touch comes to the front. */
export default function CutoutCollage({ images = [] }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { damping: 24, stiffness: 90 });
  const my = useSpring(rawY, { damping: 24, stiffness: 90 });
  const [order, setOrder] = useState<number[]>([0, 1, 2, 3]);
  const titleX = useTransform(mx, (value) => value * -8);

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:16px_16px] bg-[#d8cfbd] px-4 py-14 sm:px-6 sm:py-20">
      <div
        className="relative mx-auto h-[32rem] max-w-[1100px] overflow-hidden rounded-[22px] bg-[#efe8d8] shadow-[0_30px_50px_-30px_rgb(0_0_0/0.45)] sm:h-[38rem]"
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          rawX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
          rawY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
        }}
        ref={stage}
        style={{ backgroundImage: "radial-gradient(rgb(0 0 0/0.06) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
      >
        <motion.h2 aria-label="Cut it. Paste it." className="pointer-events-none absolute inset-x-6 bottom-6 font-black leading-[0.82] tracking-[-0.05em] text-stone-900 uppercase sm:inset-x-10" style={{ fontSize: "clamp(3.25rem,12vw,9.5rem)", x: titleX }}>
          Cut it.<br /><span className="text-transparent [-webkit-text-stroke:2px_#1c1917]">Paste it.</span>
        </motion.h2>
        <span className="absolute top-5 right-6 rotate-3 bg-[#ffe14d] px-3 py-1 font-mono text-[11px] tracking-[0.2em] uppercase shadow-[0_6px_10px_-4px_rgb(0_0_0/0.4)]">Pick one up</span>
        {PIECES.map((piece, index) => (
          <Piece
            depth={piece.depth}
            image={images[index % Math.max(images.length, 1)]}
            index={index}
            key={index}
            mx={mx}
            my={my}
            onGrab={(id) => setOrder((previous) => [...previous.filter((value) => value !== id), id])}
            piece={piece}
            top={order.indexOf(index) + 2}
          />
        ))}
      </div>
    </section>
  );
}
