"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";

interface Shot {
  id: number;
  index: number;
  rotate: number;
  x: number;
}

const FILM = 8;
const TONES = ["from-sky-400 to-indigo-600", "from-amber-300 to-rose-500", "from-emerald-300 to-teal-600"];

/** An instant camera. Press the shutter: the lens blinks, the flash fires, a print slides out and slowly develops. Drag prints onto the table. */
export default function InstantCameraMockup({ bare = false, images = [] }: { bare?: boolean; images?: string[] }) {
  const reduceMotion = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const [shots, setShots] = useState<Shot[]>([]);
  const [flash, setFlash] = useState(0);
  const [left, setLeft] = useState(FILM);
  const [pressed, setPressed] = useState(false);
  const [top, setTop] = useState<Record<number, number>>({});
  const counter = useRef(0);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const lx = useSpring(useTransform(px, [-1, 1], [-7, 7]), { damping: 20, stiffness: 160 });
  const ly = useSpring(useTransform(py, [-1, 1], [-7, 7]), { damping: 20, stiffness: 160 });

  const shoot = () => {
    if (left === 0) {
      setLeft(FILM);
      setShots([]);
      return;
    }
    counter.current += 1;
    const id = counter.current;
    setLeft((value) => value - 1);
    setFlash((value) => value + 1);
    setPressed(true);
    setTimeout(() => setPressed(false), 160);
    setTimeout(() => {
      setShots((current) => [...current.slice(-5), { id, index: id % Math.max(images.length, 3), rotate: ((id * 37) % 14) - 7, x: ((id * 53) % 90) - 45 }]);
      setTop((current) => ({ ...current, [id]: id }));
    }, 380);
  };

  return (
    <section className={bare ? "" : "[background-image:radial-gradient(ellipse_at_50%_40%,#ffbf6959,transparent_70%)] overflow-hidden bg-[#e9e2d3] px-4 py-16 text-stone-900 sm:py-24"}>
      {!bare && (
<div className="mx-auto mb-6 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-orange-700 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 font-serif text-[clamp(2.2rem,1.3rem+4vw,4rem)] leading-[1.05]">Say cheese</h2>
        <p className="mt-2 text-sm text-stone-600">Press the red button, then drag the prints around.</p>
      </div>
      )}

      <div
        className="relative mx-auto h-[520px] w-full max-w-[640px] overflow-hidden rounded-3xl bg-[#d8cfba] shadow-inner"
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          px.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
          py.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
        }}
        ref={stage}
      >
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle,rgb(120_100_70/0.22)_1px,transparent_1px)] [background-size:22px_22px]" />

        {shots.map((shot) => (
          <motion.figure
            animate={{ opacity: 1, rotate: shot.rotate, y: 0 }}
            className="absolute top-[34px] left-1/2 -ml-[78px] w-[156px] cursor-grab bg-white p-2 pb-9 shadow-[0_14px_26px_-12px_rgb(41_37_36/0.6)] active:cursor-grabbing"
            drag
            dragConstraints={stage}
            dragElastic={0.1}
            dragMomentum={false}
            initial={{ opacity: 1, rotate: 0, y: 130 }}
            key={shot.id}
            onPointerDown={() => setTop((current) => ({ ...current, [shot.id]: Date.now() }))}
            style={{ x: shot.x * 0, zIndex: top[shot.id] ?? 1 }}
            transition={{ y: { duration: reduceMotion ? 0 : 2.2, ease: [0.3, 0.9, 0.3, 1] }, rotate: { delay: 2, duration: 0.6 } }}
            whileDrag={{ scale: 1.05 }}
          >
            <motion.div
              animate={{ filter: "brightness(1) saturate(1) blur(0px)" }}
              className="aspect-square w-full overflow-hidden bg-stone-800"
              initial={{ filter: reduceMotion ? "none" : "brightness(2.6) saturate(0) blur(7px)" }}
              transition={{ delay: 1.2, duration: reduceMotion ? 0 : 5, ease: "easeOut" }}
            >
              {images.length ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="size-full object-cover" draggable={false} src={images[shot.index % images.length]} />
              ) : (
                <div className={`size-full bg-gradient-to-br ${TONES[shot.index % TONES.length]}`} />
              )}
            </motion.div>
            <figcaption className="absolute inset-x-0 bottom-2 text-center font-serif text-xs text-stone-500 italic">Shot {shot.id}</figcaption>
          </motion.figure>
        ))}

        <div className="absolute bottom-5 left-1/2 z-[999] w-[300px] -translate-x-1/2">
          <motion.div animate={{ y: pressed ? 2 : 0 }} className="relative h-[238px] rounded-[34px] bg-gradient-to-b from-[#f7f3ea] to-[#e6dfce] shadow-[0_34px_50px_-22px_rgb(41_37_36/0.7),inset_0_-6px_0_rgb(0_0_0/0.06)]">
            <div className="absolute inset-x-0 top-0 h-5 rounded-t-[34px] bg-stone-300/70" />
            <div className="absolute inset-x-6 top-12 flex h-3 overflow-hidden rounded-full">
              {["#ef4444", "#f59e0b", "#facc15", "#22c55e", "#3b82f6"].map((color) => (
                <span className="flex-1" key={color} style={{ background: color }} />
              ))}
            </div>
            <div className="absolute top-[74px] left-1/2 size-[116px] -translate-x-1/2 rounded-full bg-gradient-to-b from-stone-700 to-stone-900 p-2.5 shadow-[0_8px_14px_-6px_rgb(0_0_0/0.6)]">
              <div className="relative size-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_30%_30%,#4b5563,#0f172a_60%,#020617)] ring-4 ring-stone-600">
                <motion.div className="absolute inset-3 rounded-full bg-[radial-gradient(circle_at_35%_30%,#6366f1_0%,#1e1b4b_45%,#020617_80%)]" style={{ x: lx, y: ly }} />
                <motion.div animate={{ scale: pressed ? [1, 0.2, 1] : 1 }} className="absolute inset-0 grid place-items-center" transition={{ duration: 0.3 }}>
                  <svg className="size-full" viewBox="0 0 100 100">
                    {[0, 60, 120, 180, 240, 300].map((angle) => (
                      <path d="M50 50 L50 6 A44 44 0 0 1 88 28Z" fill="rgb(2 6 23 / 0.5)" key={angle} transform={`rotate(${angle} 50 50)`} />
                    ))}
                  </svg>
                </motion.div>
                <span className="absolute top-3 left-4 size-4 rounded-full bg-white/60 blur-[2px]" />
              </div>
            </div>
            <div className="absolute top-8 right-7 h-9 w-14 rounded-md bg-gradient-to-br from-stone-100 to-stone-300 ring-1 ring-stone-400" />
            <div className="absolute top-[42px] left-7 grid size-5 place-items-center rounded-full bg-stone-800"><span className="size-2 rounded-full bg-sky-300/60" /></div>
            <motion.button
              aria-label={left ? "Take a photo" : "Load new film"}
              className="absolute top-[88px] right-6 size-12 cursor-pointer rounded-full bg-gradient-to-b from-red-400 to-red-600 outline-none focus-visible:ring-4 focus-visible:ring-red-300"
              onClick={shoot}
              style={{ boxShadow: pressed ? "0 1px 0 #7f1d1d" : "0 6px 0 #7f1d1d, 0 12px 14px -4px rgb(0 0 0 / 0.4)" }}
              type="button"
              whileTap={{ y: 5 }}
            />
            <p className="absolute bottom-3.5 left-1/2 -translate-x-1/2 font-mono text-[11px] tracking-widest text-stone-500 uppercase">{left ? `${left} shots left` : "Out of film · tap to reload"}</p>
          </motion.div>
        </div>

        <motion.div animate={{ opacity: [0, 0.95, 0] }} className="pointer-events-none absolute inset-0 z-[1000] bg-white" initial={{ opacity: 0 }} key={flash} transition={{ duration: 0.45, times: [0, 0.15, 1] }} />
      </div>
    </section>
  );
}
