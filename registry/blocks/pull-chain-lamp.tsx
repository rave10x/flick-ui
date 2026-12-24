"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useState } from "react";

interface Props {
  image?: string;
}

const MOTH = [
  [0, -10], [38, -52], [74, -6], [34, 36], [-30, 28], [-64, -22], [-28, -58], [0, -10],
];

/** A dark room and a lamp on a bead chain. Pull the chain and let go to switch the light on: the glow floods the room, the page appears, and a moth arrives. Pull again to put it out. */
export default function PullChainLamp({ image }: Props) {
  const [on, setOn] = useState(false);
  const pull = useMotionValue(0);
  const chainHeight = useTransform(pull, (v) => 120 + v);

  const release = () => {
    if (pull.get() > 36) {
      setOn((v) => !v);
    }
    animate(pull, 0, { damping: 6, stiffness: 220, type: "spring" });
  };

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#303e6759,transparent_70%)] relative overflow-hidden bg-[#07080c] px-4 py-14 sm:px-8 sm:py-20" style={{ minHeight: "36rem" }}>
      {/* glow */}
      <motion.div animate={{ opacity: on ? 1 : 0 }} aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 70% at 50% 0%, rgb(255 196 98 / 0.55), rgb(255 160 60 / 0.18) 45%, transparent 75%)" }} transition={{ duration: 0.5 }} />

      {/* lamp */}
      <div className="relative z-10 mx-auto flex w-fit flex-col items-center">
        <span className="h-10 w-px bg-stone-500" />
        <motion.div animate={{ filter: on ? "drop-shadow(0 0 40px rgb(255 190 90 / 0.9))" : "drop-shadow(0 0 0 rgb(0 0 0 / 0))" }} className="relative">
          <div className="h-20 w-40 rounded-t-[80px] bg-gradient-to-b from-[#3d4a3b] to-[#27322a]" style={{ clipPath: "polygon(22% 0, 78% 0, 100% 100%, 0 100%)" }} />
          <motion.div animate={{ opacity: on ? 1 : 0.15 }} className="mx-auto -mt-1 h-3 w-24 rounded-b-full bg-[#ffd98a]" />
        </motion.div>
        {/* chain */}
        <div className="relative -mt-2 w-5 self-start" style={{ marginLeft: 28 }}>
          <motion.div aria-hidden className="mx-auto w-2 origin-top" style={{ backgroundImage: "radial-gradient(circle, #b9b09a 0 2.5px, transparent 3px)", backgroundSize: "8px 9px", height: chainHeight }} />
          <motion.button
            aria-label={on ? "Pull the chain to turn the light off" : "Pull the chain to turn the light on"}
            className="absolute left-1/2 z-20 grid h-10 w-6 -translate-x-1/2 cursor-grab touch-none place-items-center rounded-b-full bg-gradient-to-b from-[#e8c15a] to-[#a97a1d] shadow-md outline-none focus-visible:ring-4 focus-visible:ring-amber-300 active:cursor-grabbing"
            drag="y"
            dragConstraints={{ bottom: 70, top: 0 }}
            dragElastic={0.1}
            dragMomentum={false}
            onClick={(event) => {
              if (event.detail === 0) {
                setOn((v) => !v);
              }
            }}
            onDragEnd={release}
            style={{ top: 118, y: pull }}
            type="button"
          />
        </div>
      </div>

      {/* moth */}
      <motion.span
        animate={on ? { opacity: 1, x: MOTH.map((p) => p[0]), y: MOTH.map((p) => p[1]) } : { opacity: 0, x: 220, y: 260 }}
        aria-hidden
        className="pointer-events-none absolute top-[7.5rem] left-1/2 z-20 text-xl"
        transition={on ? { duration: 7, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY } : { duration: 0.8 }}
      >
        🦋
      </motion.span>

      {/* the room */}
      <motion.div animate={{ opacity: on ? 1 : 0.06 }} className="relative z-10 mx-auto mt-16 grid max-w-[900px] items-center gap-8 md:grid-cols-[1fr_auto]" transition={{ duration: 0.6 }}>
        <div className="text-[#fff3dc]">
          <p className="font-mono text-[11px] tracking-[0.25em] text-amber-300 uppercase">Night shift · 2:14 am</p>
          <h2 className="mt-3 font-serif italic" style={{ fontSize: "clamp(2.75rem, 1.5rem + 6vw, 6rem)", lineHeight: 0.92 }}>Let there be light.</h2>
          <p className="mt-5 max-w-md text-lg opacity-80">Everything good gets written after midnight, with one lamp on and the chain still swinging.</p>
        </div>
        <div className="mx-auto w-56 rotate-3 bg-[#fff8ea] p-3 pb-10 shadow-[0_24px_40px_-14px_rgb(0_0_0/0.8)]">
          <div className="aspect-[4/5] bg-gradient-to-br from-amber-300 to-rose-500">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" className="size-full object-cover" draggable={false} src={image} />
            ) : null}
          </div>
          <p className="mt-3 text-center font-serif text-sm text-stone-700 italic">found it on the desk</p>
        </div>
      </motion.div>

      <p className="pointer-events-none absolute bottom-5 left-1/2 z-10 -translate-x-1/2 font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">{on ? "Pull again to switch off" : "Pull the chain · let go"}</p>
    </section>
  );
}
