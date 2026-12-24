"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

const COLORS = ["#f43f5e", "#f59e0b", "#22c55e", "#38bdf8", "#a855f7", "#facc15"];

/** Fixed pseudo-random bursts, so server and client agree. */
const BITS = Array.from({ length: 34 }, (_, index) => {
  const angle = ((index * 47) % 360) * (Math.PI / 180);
  const power = 110 + ((index * 71) % 130);
  return { color: COLORS[index % COLORS.length], dx: Math.cos(angle) * power, rise: Math.abs(Math.sin(angle)) * power + 60, round: index % 3 === 0, spin: ((index * 83) % 720) - 360 };
});

/** A wrapped present. Hover and it wiggles, press and it squashes, click and the lid flies off, the bow flutters, confetti bursts and a card rises out. */
export default function GiftBoxMockup({ bare = false, image }: { bare?: boolean; image?: string }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [burst, setBurst] = useState(0);

  const toggle = () => {
    setOpen((value) => {
      if (!value) {
        setBurst((count) => count + 1);
      }
      return !value;
    });
  };

  return (
    <section className={bare ? "" : "[background-image:radial-gradient(ellipse_at_50%_40%,#ec749742,transparent_70%),linear-gradient(#fff1f2,#ffe4e6)] overflow-hidden  px-4 py-16 text-rose-950 sm:py-24"}>
      {!bare && (
<div className="mx-auto mb-4 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-rose-600 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">A little surprise</h2>
        <p className="mt-2 text-sm text-rose-900/60">{open ? "Click the box to wrap it up again." : "Hover, then click to open."}</p>
      </div>
      )}

      <div className="relative mx-auto h-[430px] w-full max-w-[460px]">
        <AnimatePresence>
          {open && (
            <motion.div animate={{ opacity: 1, y: 0 }} className="absolute top-[28px] left-1/2 z-10 w-[220px] -ml-[110px]" exit={{ opacity: 0, y: 150 }} initial={{ opacity: 0, y: 200 }} transition={{ damping: 14, delay: 0.25, stiffness: 90, type: "spring" }}>
              <div className="rotate-[-3deg] rounded-xl bg-white p-3 shadow-[0_24px_40px_-16px_rgb(159_18_57/0.5)]">
                {image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt="" className="aspect-[4/3] w-full rounded-md object-cover" draggable={false} src={image} />
                ) : (
                  <div className="aspect-[4/3] rounded-md bg-gradient-to-br from-rose-300 to-amber-300" />
                )}
                <p className="mt-3 text-center font-serif text-xl italic">Happy birthday, Ana</p>
                <p className="mb-1 text-center text-xs text-rose-900/60">Dinner is on us tonight</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          aria-label={open ? "Close the gift" : "Open the gift"}
          className="absolute bottom-6 left-1/2 z-20 h-[250px] w-[250px] -ml-[125px] cursor-pointer outline-none"
          onClick={toggle}
          type="button"
          whileHover={open || reduceMotion ? undefined : { rotate: [0, -2.5, 2.5, -2, 0], transition: { duration: 0.6 } }}
          whileTap={{ scaleX: 1.04, scaleY: 0.95 }}
        >
          <div className="absolute inset-x-3 bottom-0 h-[170px] overflow-hidden rounded-b-xl bg-gradient-to-b from-rose-500 to-rose-600 shadow-[0_30px_40px_-18px_rgb(159_18_57/0.6)]">
            <div className="absolute inset-y-0 left-1/2 w-12 -translate-x-1/2 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-300" />
            <div className="absolute inset-x-0 top-0 h-3 bg-black/10" />
          </div>
          <motion.div animate={open ? { opacity: 1, rotate: 22, x: 120, y: -150 } : { opacity: 1, rotate: 0, x: 0, y: 0 }} className="absolute inset-x-0 bottom-[150px] h-[56px]" transition={{ damping: 11, stiffness: 120, type: "spring" }}>
            <div className="relative size-full overflow-visible rounded-md bg-gradient-to-b from-rose-400 to-rose-500 shadow-md">
              <div className="absolute inset-y-0 left-1/2 w-12 -translate-x-1/2 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-300" />
              <svg aria-hidden className="absolute -top-[34px] left-1/2 w-[110px] -translate-x-1/2" viewBox="0 0 110 60">
                <motion.g animate={reduceMotion ? undefined : { rotate: open ? [0, -6, 6, -4, 0] : [0, -2, 2, 0] }} style={{ originX: "55px", originY: "50px" }} transition={{ duration: open ? 0.9 : 3, repeat: open ? 0 : Number.POSITIVE_INFINITY }}>
                  <path d="M55 50 C 28 56, 6 40, 14 20 C 22 4, 46 22, 55 50z" fill="#fcd34d" />
                  <path d="M55 50 C 82 56, 104 40, 96 20 C 88 4, 64 22, 55 50z" fill="#fbbf24" />
                  <circle cx="55" cy="50" fill="#f59e0b" r="9" />
                </motion.g>
              </svg>
            </div>
          </motion.div>
        </motion.button>

        {!reduceMotion && [0, 1, 2].map((star) => (
          <motion.svg animate={{ opacity: [0, 1, 0], scale: [0.4, 1, 0.4] }} aria-hidden className="absolute size-5 text-amber-400" fill="currentColor" key={star} style={{ left: `${18 + star * 32}%`, top: `${54 + (star % 2) * 14}%` }} transition={{ delay: star * 0.9, duration: 2.4, repeat: Number.POSITIVE_INFINITY }} viewBox="0 0 24 24">
            <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
          </motion.svg>
        ))}

        {open && !reduceMotion && (
          <div aria-hidden className="pointer-events-none absolute bottom-[160px] left-1/2 z-30" key={burst}>
            {BITS.map((bit, index) => (
              <motion.span
                animate={{ opacity: [1, 1, 0], rotate: bit.spin, x: bit.dx, y: [0, -bit.rise, 260] }}
                className="absolute block"
                initial={{ opacity: 1, x: 0, y: 0 }}
                key={index}
                style={{ background: bit.color, borderRadius: bit.round ? 999 : 2, height: bit.round ? 7 : 11, width: bit.round ? 7 : 6 }}
                transition={{ duration: 1.9, ease: "easeOut", times: [0, 0.38, 1] }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
