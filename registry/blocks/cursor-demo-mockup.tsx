"use client";

import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const W = 680;
const H = 420;
const THUMB = 64;

const TONES = ["from-amber-300 to-orange-500", "from-sky-300 to-blue-500", "from-emerald-300 to-teal-500"];

/** Where each image lands on the board (centre, in stage pixels). */
const SLOTS = [
  { rotate: -4, w: 150, x: 250, y: 150 },
  { rotate: 3, w: 130, x: 420, y: 130 },
  { rotate: -2, w: 170, x: 360, y: 250 },
];

interface Props {
  images?: string[];
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** A moodboard app that demos itself. A cursor drags three photos onto the board, then shares it. Nothing to click, so it works as a hero. */
export default function CursorDemoMockup({ images = [] }: Props) {
  const reduceMotion = useReducedMotion();
  const holder = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [placed, setPlaced] = useState<number[]>([]);
  const [lifted, setLifted] = useState<number | null>(null);
  const [popover, setPopover] = useState(false);
  const [copied, setCopied] = useState(false);
  const [press, setPress] = useState(false);
  const cx = useMotionValue(520);
  const cy = useMotionValue(380);

  useEffect(() => {
    const node = holder.current;
    if (!node) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / W)));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      return;
    }
    let cancelled = false;
    const move = (x: number, y: number, duration = 0.8) =>
      Promise.all([animate(cx, x, { duration, ease: [0.45, 0, 0.2, 1] }), animate(cy, y, { duration, ease: [0.45, 0, 0.2, 1] })]);
    const run = async () => {
      while (!cancelled) {
        setPlaced([]);
        setPopover(false);
        setCopied(false);
        await move(560, 360, 0.01);
        await sleep(600);
        for (let index = 0; index < 3; index++) {
          const thumbX = 60 + index * (THUMB + 14) + THUMB / 2;
          await move(thumbX, 360, 0.7);
          if (cancelled) {
            return;
          }
          setPress(true);
          setLifted(index);
          await sleep(150);
          await move(SLOTS[index].x, SLOTS[index].y, 0.9);
          setPress(false);
          setLifted(null);
          setPlaced((current) => [...current, index]);
          await sleep(350);
        }
        await move(612, 38, 0.9);
        setPress(true);
        await sleep(140);
        setPress(false);
        setPopover(true);
        await sleep(700);
        await move(560, 128, 0.7);
        setPress(true);
        await sleep(140);
        setPress(false);
        setCopied(true);
        await sleep(2600);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [cx, cy, reduceMotion]);

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:22px_22px] overflow-hidden bg-[#f4efe6] px-4 py-16 text-stone-900 sm:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-teal-700 uppercase">Animated mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Boards that build themselves</h2>
      </div>

      <div className="mx-auto w-full max-w-[680px]" ref={holder} style={{ height: H * scale }}>
        <div className="origin-top-left" ref={stage} style={{ height: H, transform: `scale(${scale})`, width: W }}>
          <div className="relative size-full overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-[0_50px_90px_-50px_rgb(41_37_36/0.6)]">
            <div className="flex h-14 items-center justify-between border-b px-5">
              <div className="flex items-center gap-3">
                <span className="size-7 rounded-lg bg-teal-700" />
                <span className="text-sm font-semibold">Coastal trip · moodboard</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[0, 1].map((slot) => (
                    <span className={`size-7 rounded-full border-2 border-white bg-gradient-to-br ${TONES[slot]}`} key={slot} />
                  ))}
                </div>
                <span className={`rounded-full px-4 py-1.5 text-xs font-semibold text-white transition-transform ${popover ? "scale-95 bg-teal-900" : "bg-teal-700"}`}>Share</span>
              </div>
            </div>

            <div className="absolute inset-x-0 top-14 bottom-[88px] bg-[radial-gradient(circle,rgb(120_113_108/0.22)_1px,transparent_1px)] [background-size:22px_22px]">
              {(reduceMotion ? [0, 1, 2] : placed).map((index) => (
                <motion.div
                  animate={{ opacity: 1, rotate: SLOTS[index].rotate, scale: 1 }}
                  className="absolute overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_18px_30px_-14px_rgb(41_37_36/0.5)]"
                  initial={{ opacity: 0.6, rotate: 0, scale: 1.08 }}
                  key={index}
                  style={{ left: SLOTS[index].x - SLOTS[index].w / 2, top: SLOTS[index].y - 56 - (SLOTS[index].w * 0.75 + 12) / 2, width: SLOTS[index].w }}
                  transition={{ damping: 14, stiffness: 260, type: "spring" }}
                >
                  {images[index] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt="" className="aspect-[4/3] w-full rounded-lg object-cover" draggable={false} src={images[index]} />
                  ) : (
                    <div className={`aspect-[4/3] w-full rounded-lg bg-gradient-to-br ${TONES[index]}`} />
                  )}
                </motion.div>
              ))}
            </div>

            <div className="absolute inset-x-0 bottom-0 flex h-[88px] items-center gap-3.5 border-t bg-stone-50 px-[60px]">
              {[0, 1, 2].map((index) => (
                <div className="overflow-hidden rounded-xl" key={index} style={{ height: THUMB, opacity: placed.includes(index) || lifted === index ? 0.35 : 1, width: THUMB }}>
                  {images[index] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt="" className="size-full object-cover" draggable={false} src={images[index]} />
                  ) : (
                    <div className={`size-full bg-gradient-to-br ${TONES[index]}`} />
                  )}
                </div>
              ))}
              <p className="ml-3 text-xs text-stone-400">Drag photos onto the board</p>
            </div>

            <motion.div
              animate={{ opacity: popover ? 1 : 0, scale: popover ? 1 : 0.92, y: popover ? 0 : -8 }}
              className="absolute top-[58px] right-4 w-56 origin-top-right rounded-2xl border bg-white p-4 shadow-[0_24px_40px_-20px_rgb(41_37_36/0.5)]"
              initial={false}
              transition={{ damping: 22, stiffness: 320, type: "spring" }}
            >
              <p className="text-sm font-semibold">Share this board</p>
              <p className="mt-1 truncate rounded-lg bg-stone-100 px-2.5 py-2 font-mono text-[11px] text-stone-500">boards.app/coastal-trip</p>
              <span className={`mt-3 flex h-9 items-center justify-center rounded-full text-xs font-semibold text-white transition-colors ${copied ? "bg-emerald-600" : "bg-teal-700"}`}>
                {copied ? "Link copied ✓" : "Copy link"}
              </span>
            </motion.div>

            <motion.div className="pointer-events-none absolute top-0 left-0 z-30" style={{ x: cx, y: cy }}>
              {lifted !== null && (
                <motion.div
                  animate={{ rotate: 5, scale: 1.12 }}
                  className="absolute -top-8 -left-8 w-24 overflow-hidden rounded-xl bg-white p-1 shadow-[0_2px_4px_#0001,0_24px_44px_-14px_#12182652]"
                  initial={{ rotate: 0, scale: 1 }}
                >
                  {images[lifted] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt="" className="aspect-[4/3] w-full rounded-lg object-cover" draggable={false} src={images[lifted]} />
                  ) : (
                    <div className={`aspect-[4/3] w-full rounded-lg bg-gradient-to-br ${TONES[lifted]}`} />
                  )}
                </motion.div>
              )}
              <motion.svg animate={{ scale: press ? 0.86 : 1 }} className="relative size-7 drop-shadow-md" fill="#111" stroke="#fff" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M4 3l16 7-7 2-2 7z" />
              </motion.svg>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
