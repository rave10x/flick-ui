"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

const PAGE_W = 1000;
const SCREEN_H = 600;

interface LaptopProps {
  images?: string[];
}

const TONES = ["from-stone-300 to-stone-500", "from-orange-200 to-orange-400", "from-stone-400 to-stone-600"];

const Photo = ({ className = "", index, parallax, src }: { className?: string; index: number; parallax?: MotionValue<number>; src?: string }) => (
  <div className={`overflow-hidden ${className}`}>
    {src ? (
      <motion.img alt="" className="size-[115%] max-w-none object-cover" draggable={false} src={src} style={{ y: parallax }} />
    ) : (
      <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
    )}
  </div>
);

/** A laptop showing a studio portfolio that scrolls itself: pauses on each section, with the photos drifting slower than the page. */
export default function LaptopScrollMockup({ images = [] }: LaptopProps) {
  const reduceMotion = useReducedMotion();
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.7);
  const page = useRef<HTMLDivElement>(null);
  const y = useMotionValue(0);
  const drift = useTransform(y, (value) => value * -0.06);

  useEffect(() => {
    const node = frame.current;
    if (!node) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / PAGE_W));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      return;
    }
    let cancelled = false;
    const total = Math.max(0, (page.current?.offsetHeight ?? 3000) - SCREEN_H);
    const stops = [0, 0.22, 0.5, 0.78, 1].map((fraction) => -total * fraction);
    const run = async () => {
      let index = 0;
      while (!cancelled) {
        index = (index + 1) % stops.length;
        await new Promise((resolve) => setTimeout(resolve, index === 1 ? 1600 : 1900));
        if (cancelled) {
          return;
        }
        await animate(y, stops[index], { duration: index === 0 ? 1.8 : 1.3, ease: [0.65, 0, 0.35, 1] });
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [reduceMotion, y]);

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#91765138,transparent_70%)] overflow-hidden bg-[#efe9df] px-4 py-16 text-stone-900 sm:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-orange-700 uppercase">Animated mock-up</p>
        <h2 className="mt-3 font-serif text-[clamp(2.2rem,1.3rem+4vw,4rem)] leading-[1.05] tracking-[-0.02em]">Your site, shown at its best</h2>
      </div>

      <div className="mx-auto w-full max-w-3xl">
        <div className="rounded-t-[22px] border-[7px] border-b-0 border-stone-800 bg-stone-800 p-0 shadow-[0_50px_80px_-40px_rgb(41_37_36/0.7)]">
          <div className="relative overflow-hidden rounded-t-[12px] bg-[#faf6ef]" ref={frame} style={{ aspectRatio: `${PAGE_W} / ${SCREEN_H}` }}>
            <span className="absolute top-1.5 left-1/2 z-20 size-1.5 -translate-x-1/2 rounded-full bg-stone-700" />
            <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${scale})`, width: PAGE_W }}>
              <motion.div ref={page} style={{ y }}>
                <header className="flex items-center justify-between px-12 py-7 text-sm">
                  <span className="font-serif text-xl">Marlow &amp; Field</span>
                  <nav className="flex gap-8 text-stone-500"><span>Work</span><span>Studio</span><span>Journal</span><span className="text-stone-900">Say hello</span></nav>
                </header>
                <div className="grid grid-cols-[1.15fr_1fr] gap-10 px-12 pt-6 pb-16">
                  <div className="pt-6">
                    <p className="font-mono text-xs tracking-[0.16em] text-orange-700 uppercase">Brand and web studio</p>
                    <h3 className="mt-4 font-serif text-[76px] leading-[0.98] tracking-[-0.03em]">We make things people keep.</h3>
                    <p className="mt-6 max-w-sm text-lg text-stone-500">Identity, packaging and sites for places that care about the details.</p>
                  </div>
                  <Photo className="h-[430px] rounded-[28px]" index={0} parallax={drift} src={images[0]} />
                </div>
                <div className="flex gap-14 border-y border-stone-300 px-12 py-5 font-serif text-2xl whitespace-nowrap text-stone-400"><span>Kiln Coffee</span><span>Harbour &amp; Co</span><span>Nord Hotels</span><span>Ember</span></div>
                <div className="px-12 py-16">
                  <div className="flex items-end justify-between"><h3 className="font-serif text-5xl tracking-[-0.02em]">Selected work</h3><span className="font-mono text-sm text-stone-500">2019 – 2026</span></div>
                  <div className="mt-10 grid grid-cols-2 gap-8">
                    <div><Photo className="h-[330px] rounded-2xl" index={1} parallax={drift} src={images[1]} /><p className="mt-4 font-serif text-2xl">Kiln Coffee</p><p className="text-stone-500">Identity · Packaging</p></div>
                    <div className="mt-20"><Photo className="h-[330px] rounded-2xl" index={2} parallax={drift} src={images[2]} /><p className="mt-4 font-serif text-2xl">Nord Hotels</p><p className="text-stone-500">Website · Photography</p></div>
                  </div>
                </div>
                <div className="bg-stone-900 px-12 py-24 text-center text-stone-50">
                  <p className="mx-auto max-w-2xl font-serif text-5xl leading-tight tracking-[-0.02em]">“They gave our little café a look people travel for.”</p>
                  <p className="mt-6 font-mono text-sm tracking-widest text-stone-400 uppercase">Anna, owner of Kiln Coffee</p>
                </div>
                <div className="px-12 py-20 text-center"><p className="font-serif text-6xl tracking-[-0.03em]">Let&apos;s talk.</p><span className="mt-8 inline-block rounded-full bg-orange-600 px-8 py-4 text-lg font-medium text-white">hello@marlowfield.studio</span></div>
              </motion.div>
            </div>
          </div>
        </div>
        <div className="relative mx-auto h-4 w-[112%] -translate-x-[5.4%] rounded-b-[26px] bg-gradient-to-b from-stone-300 to-stone-400 shadow-[0_20px_30px_-12px_rgb(41_37_36/0.5)]">
          <span className="absolute top-0 left-1/2 h-1.5 w-28 -translate-x-1/2 rounded-b-xl bg-stone-500/60" />
        </div>
      </div>
    </section>
  );
}
