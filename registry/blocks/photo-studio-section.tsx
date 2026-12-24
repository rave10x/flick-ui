"use client";

import { motion, useSpring, useTransform } from "motion/react";
import { useState } from "react";

import InstantCameraMockup from "./instant-camera-mockup";

const PACKAGES = [
  { name: "Quick", note: "15 minutes", prints: 3, price: 25 },
  { name: "Portrait", note: "45 minutes", prints: 8, price: 60 },
  { name: "Full session", note: "2 hours", prints: 20, price: 140 },
];

/** A booking-style section beside a camera that works. Choosing a package rolls the price and the number of prints. */
export default function PhotoStudioSection({ images }: { images?: string[] }) {
  const [pick, setPick] = useState(1);
  const price = useSpring(PACKAGES[pick].price, { damping: 24, stiffness: 140 });
  price.set(PACKAGES[pick].price);
  const shown = useTransform(price, (value) => `$${Math.round(value)}`);
  const prints = useSpring(PACKAGES[pick].prints, { damping: 24, stiffness: 140 });
  prints.set(PACKAGES[pick].prints);
  const printsShown = useTransform(prints, (value) => String(Math.round(value)));

  return (
    <section className="[background-image:radial-gradient(ellipse_at_72%_40%,#9e764738,transparent_70%)] overflow-hidden bg-[#e9e2d3] px-6 py-20 text-stone-900 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
        <div>
          <p className="font-mono text-xs tracking-[0.18em] text-orange-700 uppercase">Studio · Instant prints</p>
          <h2 className="mt-4 font-serif text-[clamp(2.25rem,1.4rem+4vw,4rem)] leading-[1.02] text-balance">Photos you can hold before you leave</h2>
          <p className="mt-4 max-w-md text-stone-600">Book a session, walk out with prints. Try the camera: press the red button, then drag the prints around.</p>

          <div className="mt-8 space-y-2.5">
            {PACKAGES.map((item, index) => (
              <button aria-pressed={pick === index} className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 relative flex w-full cursor-pointer items-center justify-between rounded-2xl px-5 py-4 text-left" key={item.name} onClick={() => setPick(index)} type="button">
                {pick === index ? (
                  <motion.span className="absolute inset-0 rounded-2xl bg-white shadow-[0_16px_30px_-18px_rgb(41_37_36/0.6)] ring-2 ring-orange-500" layoutId="studio-pick" transition={{ damping: 28, stiffness: 400, type: "spring" }} />
                ) : (
                  <span className="absolute inset-0 rounded-2xl bg-white/40 ring-1 ring-stone-900/10" />
                )}
                <span className="relative">
                  <span className="block font-semibold">{item.name}</span>
                  <span className="block text-sm text-stone-500">{item.note} · {item.prints} prints</span>
                </span>
                <span className="relative font-serif text-xl tabular-nums">${item.price}</span>
              </button>
            ))}
          </div>

          <div className="mt-7 flex items-center justify-between gap-6 rounded-2xl bg-stone-900 px-6 py-5 text-stone-50">
            <div>
              <p className="text-xs tracking-widest text-stone-300 uppercase">You get</p>
              <p className="mt-1 text-sm"><motion.span className="font-serif text-2xl tabular-nums">{printsShown}</motion.span> prints</p>
            </div>
            <div className="text-right">
              <p className="text-xs tracking-widest text-stone-300 uppercase">Total</p>
              <motion.p className="mt-1 font-serif text-3xl tabular-nums">{shown}</motion.p>
            </div>
            <motion.a className="inline-flex h-11 items-center rounded-full bg-orange-500 px-5 text-sm font-semibold text-stone-950" href="#" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Book it</motion.a>
          </div>
        </div>

        <InstantCameraMockup bare images={images} />
      </div>
    </section>
  );
}
