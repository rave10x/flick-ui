"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

const STICKERS = ["🔥", "⭐", "👾", "🍕", "🌈", "🐸", "💀", "🚀", "🦄", "☕", "🍄", "✌️"];
const OUTLINE = "drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff) drop-shadow(0 6px 5px rgb(0 0 0 / 0.35))";

interface Placed {
  id: number;
  emoji: string;
  x: number;
  y: number;
  rotate: number;
  size: number;
}

/** A laptop lid begging to be covered. Tap a sticker to slap it on, drag it where you want it, double-click to peel it off. */
export default function StickerBomb() {
  const lid = useRef<HTMLDivElement>(null);
  const [placed, setPlaced] = useState<Placed[]>([
    { emoji: "🚀", id: -3, rotate: -12, size: 56, x: 18, y: 28 },
    { emoji: "☕", id: -2, rotate: 10, size: 52, x: 70, y: 60 },
  ]);
  const count = useRef(0);

  const add = (emoji: string) => {
    count.current += 1;
    const n = count.current;
    setPlaced((old) => [...old, { emoji, id: n, rotate: Math.round(Math.sin(n * 7.3) * 30), size: 46 + Math.round(Math.abs(Math.cos(n * 3.1)) * 28), x: 8 + Math.round(Math.abs(Math.sin(n * 2.9)) * 76), y: 10 + Math.round(Math.abs(Math.cos(n * 5.3)) * 70) }]);
  };

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:18px_18px] bg-[#ffe9f3] px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[900px] text-center">
        <p className="font-mono text-[11px] tracking-[0.2em] text-stone-700 uppercase">Sticker bomb</p>
        <h2 className="mt-2 font-black tracking-[-0.052em] text-stone-900" style={{ fontSize: "clamp(2.25rem,1.3rem + 4vw,4.25rem)" }}>Make it yours.</h2>

        <div className="mx-auto mt-8 w-full max-w-[640px]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-t-[22px] bg-gradient-to-br from-stone-300 to-stone-400 shadow-[inset_0_0_0_6px_#a8a29e,0_30px_40px_-24px_rgb(0_0_0/0.5)]" ref={lid}>
            <span aria-hidden className="absolute top-1/2 left-1/2 size-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50" />
            <AnimatePresence>
              {placed.map((s) => (
                <motion.div
                  animate={{ opacity: 1, rotate: s.rotate, scale: 1 }}
                  className="absolute cursor-grab touch-none leading-none select-none active:cursor-grabbing"
                  drag
                  dragConstraints={lid}
                  dragMomentum={false}
                  exit={{ opacity: 0, rotate: s.rotate + 40, scale: 0.4, y: -30 }}
                  initial={{ opacity: 0, rotate: s.rotate - 60, scale: 2.2 }}
                  key={s.id}
                  onDoubleClick={() => setPlaced((old) => old.filter((o) => o.id !== s.id))}
                  style={{ filter: OUTLINE, fontSize: s.size, left: `${s.x}%`, top: `${s.y}%` }}
                  transition={{ damping: 11, stiffness: 260, type: "spring" }}
                  whileDrag={{ scale: 1.2 }}
                >
                  {s.emoji}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div aria-hidden className="mx-auto h-3 w-[110%] -translate-x-[4.5%] rounded-b-[14px] bg-gradient-to-b from-stone-400 to-stone-500" />
        </div>

        <div className="mx-auto mt-8 flex max-w-[560px] flex-wrap justify-center gap-2.5">
          {STICKERS.map((emoji) => (
            <motion.button aria-label={`Add ${emoji} sticker`} className="grid size-14 cursor-pointer place-items-center rounded-2xl bg-white text-3xl shadow-[0_5px_0_rgb(0_0_0/0.14)]" key={emoji} onClick={() => add(emoji)} type="button" whileHover={{ rotate: -8, y: -4 }} whileTap={{ scale: 0.85, y: 2 }}>
              {emoji}
            </motion.button>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-center gap-4 font-mono text-[11px] tracking-[0.2em] text-stone-600 uppercase">
          <span>Drag · double-click to peel</span>
          <button className="cursor-pointer rounded-full border border-stone-900/30 px-3 py-1.5 transition-transform active:scale-95" onClick={() => setPlaced([])} type="button">Clear lid</button>
        </div>
      </div>
    </section>
  );
}
