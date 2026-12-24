"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const W = 760;
const H = 480;

interface ClusterProps {
  images?: string[];
}

/** One floating card. Nearer cards (larger depth) move further as the pointer moves, which is what sells the layers. */
const Layer = ({ children, className = "", delay = 0, depth, mx, my, style }: { children: ReactNode; className?: string; delay?: number; depth: number; mx: MotionValue<number>; my: MotionValue<number>; style?: React.CSSProperties }) => {
  const x = useTransform(mx, (value) => value * depth * 34);
  const y = useTransform(my, (value) => value * depth * 26);
  return (
    <motion.div className={`absolute ${className}`} style={{ ...style, x, y }}>
      <motion.div animate={{ y: [0, -9 - depth * 6, 0] }} transition={{ delay, duration: 5 + depth * 2, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}>
        {children}
      </motion.div>
    </motion.div>
  );
};

const Equalizer = () => (
  <span className="flex h-4 items-end gap-[3px]">
    {[0, 1, 2, 3].map((bar) => (
      <motion.span animate={{ height: ["30%", "100%", "45%", "85%", "30%"] }} className="w-[3px] rounded-full bg-emerald-500" key={bar} transition={{ delay: bar * 0.12, duration: 1.1, repeat: Number.POSITIVE_INFINITY }} />
    ))}
  </span>
);

/** A hero collage of small interface cards floating at different depths. They drift on their own and shift with the pointer. */
export default function FloatingUiCluster({ images = [] }: ClusterProps) {
  const reduceMotion = useReducedMotion();
  const holder = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [focus, setFocus] = useState(true);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { damping: 24, stiffness: 90 });
  const my = useSpring(rawY, { damping: 24, stiffness: 90 });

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
    const timer = setInterval(() => setFocus((value) => !value), 2600);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#9074fa30,transparent_70%),linear-gradient(#f6f3ff,#eef6ff)] overflow-hidden  px-4 py-16 text-slate-900 sm:py-24">
      <div className="mx-auto mb-4 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-indigo-600 uppercase">Animated mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">One calm place for the whole day</h2>
      </div>

      <div
        className="mx-auto w-full max-w-[760px]"
        onPointerLeave={() => { rawX.set(0); rawY.set(0); }}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          rawX.set((event.clientX - rect.left) / rect.width - 0.5);
          rawY.set((event.clientY - rect.top) / rect.height - 0.5);
        }}
        ref={holder}
        style={{ height: H * scale }}
      >
        <div className="relative origin-top-left" style={{ height: H, transform: `scale(${scale})`, width: W }}>
          <div aria-hidden className="absolute top-10 left-1/2 size-80 -translate-x-1/2 rounded-full bg-indigo-300/40 blur-3xl" />
          <div aria-hidden className="absolute right-10 bottom-4 size-60 rounded-full bg-sky-300/40 blur-3xl" />

          <Layer className="top-[70px] left-[250px] z-10" depth={0.3} mx={mx} my={my}>
            <div className="h-[330px] w-[260px] overflow-hidden rounded-[32px] bg-white p-2 shadow-[0_40px_70px_-30px_rgb(79_70_229/0.45)]">
              {images[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="size-full rounded-[24px] object-cover" draggable={false} src={images[0]} />
              ) : (
                <div className="size-full rounded-[24px] bg-gradient-to-br from-indigo-400 to-violet-600" />
              )}
            </div>
          </Layer>

          <Layer className="top-[40px] left-[40px] z-20" delay={0.4} depth={0.8} mx={mx} my={my}>
            <div className="w-[210px] rounded-2xl bg-white/90 p-4 shadow-[0_24px_40px_-20px_rgb(15_23_42/0.35)] ring-1 ring-slate-900/5 backdrop-blur">
              <p className="text-xs text-slate-500">Revenue this week</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">$12,480</p>
              <svg className="mt-2 h-12 w-full" fill="none" viewBox="0 0 180 48">
                <defs>
                  <linearGradient id="cluster-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity="0.28" /><stop offset="100%" stopColor="#6366f1" stopOpacity="0" /></linearGradient>
                </defs>
                <path d="M0 40 C20 38 30 24 50 28 S80 10 100 18 S140 30 160 8 L180 4 V48 H0Z" fill="url(#cluster-fill)" />
                <motion.path animate={{ pathLength: 1 }} d="M0 40 C20 38 30 24 50 28 S80 10 100 18 S140 30 160 8 L180 4" initial={{ pathLength: 0 }} stroke="#6366f1" strokeLinecap="round" strokeWidth="2.5" transition={{ duration: 1.6, ease: "easeOut" }} />
              </svg>
            </div>
          </Layer>

          <Layer className="top-[210px] left-[10px] z-30" delay={0.9} depth={1} mx={mx} my={my}>
            <div className="flex w-[210px] items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_24px_40px_-20px_rgb(15_23_42/0.4)] ring-1 ring-slate-900/5">
              <div className="size-11 shrink-0 overflow-hidden rounded-xl">
                {images[1] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt="" className="size-full object-cover" draggable={false} src={images[1]} />
                ) : (
                  <div className="size-full bg-gradient-to-br from-emerald-300 to-teal-500" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">Low Tide</p>
                <p className="truncate text-xs text-slate-500">Marlow</p>
              </div>
              <Equalizer />
            </div>
          </Layer>

          <Layer className="top-[60px] right-[30px] z-20" delay={0.2} depth={0.7} mx={mx} my={my}>
            <div className="flex w-[230px] items-start gap-3 rounded-2xl bg-white/90 p-3.5 shadow-[0_24px_40px_-20px_rgb(15_23_42/0.35)] ring-1 ring-slate-900/5 backdrop-blur">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-indigo-100 text-indigo-600">
                <svg className="size-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 12l5 5L21 6" /></svg>
              </span>
              <div>
                <p className="text-sm font-semibold">Order #1284 shipped</p>
                <p className="text-xs text-slate-500">Arrives Thursday</p>
              </div>
            </div>
          </Layer>

          <Layer className="top-[200px] right-[0px] z-30" delay={1.3} depth={0.95} mx={mx} my={my}>
            <div className="w-[200px] rounded-2xl bg-slate-900 p-4 text-white shadow-[0_28px_44px_-20px_rgb(15_23_42/0.6)]">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Focus mode</p>
                <motion.span animate={{ backgroundColor: focus ? "#6366f1" : "#475569" }} className="flex h-6 w-11 items-center rounded-full p-0.5">
                  <motion.span animate={{ x: focus ? 20 : 0 }} className="size-5 rounded-full bg-white" transition={{ damping: 22, stiffness: 420, type: "spring" }} />
                </motion.span>
              </div>
              <p className="mt-2 text-xs text-slate-400">{focus ? "Notifications paused for 2 hours." : "Everything comes through."}</p>
            </div>
          </Layer>

          <Layer className="right-[110px] bottom-[18px] z-20" delay={0.6} depth={0.6} mx={mx} my={my}>
            <div className="flex items-center gap-3 rounded-full bg-white px-4 py-2.5 shadow-[0_20px_36px_-18px_rgb(15_23_42/0.4)] ring-1 ring-slate-900/5">
              <span className="relative flex size-2.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-rose-400 opacity-75" /><span className="relative inline-flex size-2.5 rounded-full bg-rose-500" /></span>
              <span className="text-sm font-medium">Design review · 3:30 pm</span>
            </div>
          </Layer>

          <Layer className="bottom-[30px] left-[60px] z-10" delay={1.1} depth={0.45} mx={mx} my={my}>
            <div className="flex -space-x-3">
              {[2, 3, 4].map((slot, position) => (
                <span className="size-11 overflow-hidden rounded-full border-[3px] border-white shadow-md" key={slot}>
                  {images[slot] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt="" className="size-full object-cover" draggable={false} src={images[slot]} />
                  ) : (
                    <span className={`block size-full bg-gradient-to-br ${["from-rose-300 to-pink-500", "from-amber-300 to-orange-500", "from-sky-300 to-blue-500"][position]}`} />
                  )}
                </span>
              ))}
              <span className="grid size-11 place-items-center rounded-full border-[3px] border-white bg-slate-900 text-xs font-medium text-white shadow-md">+8</span>
            </div>
          </Layer>
        </div>
      </div>
    </section>
  );
}
