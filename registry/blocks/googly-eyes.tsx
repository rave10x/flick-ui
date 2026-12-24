"use client";

import { animate, motion, useMotionValue, useSpring } from "motion/react";
import type { MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

const CREATURES = [
  { body: "#ff6b6b", eyes: 2, size: 150, shape: "50% 50% 46% 46%" },
  { body: "#ffd23f", eyes: 1, size: 190, shape: "50%" },
  { body: "#4ecdc4", eyes: 3, size: 170, shape: "44% 44% 50% 50% / 60% 60% 40% 40%" },
  { body: "#8f7bff", eyes: 2, size: 140, shape: "30% 70% 60% 40% / 50% 40% 60% 50%" },
  { body: "#ff9f1c", eyes: 2, size: 180, shape: "50% 50% 30% 30%" },
  { body: "#2ec4b6", eyes: 1, size: 130, shape: "50%" },
];

const Eye = ({ px, py, size, blink }: { blink: boolean; px: MotionValue<number>; py: MotionValue<number>; size: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  // Underdamped springs make the pupil slosh around like a real googly eye.
  const sx = useSpring(dx, { damping: 7, mass: 0.6, stiffness: 180 });
  const sy = useSpring(dy, { damping: 7, mass: 0.6, stiffness: 180 });
  const reach = size * 0.22;
  const aim = () => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }
    const angle = Math.atan2(py.get() - (rect.top + rect.height / 2), px.get() - (rect.left + rect.width / 2));
    const dist = Math.min(1, Math.hypot(py.get() - (rect.top + rect.height / 2), px.get() - (rect.left + rect.width / 2)) / 160);
    dx.set(Math.cos(angle) * reach * dist);
    dy.set(Math.sin(angle) * reach * dist);
  };
  useEffect(() => {
    const stop = px.on("change", aim);
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [px]);
  return (
    <motion.span animate={{ scaleY: blink ? 0.08 : 1 }} className="relative grid place-items-center rounded-full bg-white shadow-[inset_0_-4px_0_rgb(0_0_0/0.12),0_3px_0_rgb(0_0_0/0.2)]" ref={ref} style={{ height: size, width: size }} transition={{ duration: 0.1 }}>
      <motion.span className="block rounded-full bg-[#1a1a1a]" style={{ height: size * 0.5, width: size * 0.5, x: sx, y: sy }} />
    </motion.span>
  );
};

const Creature = ({ c, px, py }: { c: (typeof CREATURES)[number]; px: MotionValue<number>; py: MotionValue<number> }) => {
  const [blink, setBlink] = useState(false);
  const squish = useMotionValue(1);
  const eyeSize = c.eyes === 1 ? c.size * 0.5 : c.eyes === 2 ? c.size * 0.3 : c.size * 0.24;
  return (
    <motion.button
      aria-label="Poke the creature"
      className="grid cursor-pointer place-items-center shadow-[inset_0_-14px_0_rgb(0_0_0/0.14),0_20px_24px_-14px_rgb(0_0_0/0.45)] outline-none focus-visible:ring-4 focus-visible:ring-white"
      onClick={() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 180);
        animate(squish, [1, 0.8, 1.12, 1], { duration: 0.5 });
      }}
      style={{ background: c.body, borderRadius: c.shape, height: c.size, scaleY: squish, width: c.size }}
      type="button"
      whileHover={{ rotate: [0, -4, 4, 0], transition: { duration: 0.5 } }}
    >
      <span className="flex items-center gap-1.5">
        {Array.from({ length: c.eyes }, (_, i) => (
          <Eye blink={blink} key={i} px={px} py={py} size={eyeSize} />
        ))}
      </span>
    </motion.button>
  );
};

/** A crowd of blobs with googly eyes. Every pupil sloshes after your pointer; poke one and it blinks and squishes. */
export default function GooglyEyes() {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  return (
    <section
      className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:20px_20px] relative overflow-hidden bg-[#fff4d6] px-4 py-14 sm:px-8 sm:py-20"
      onPointerMove={(event) => {
        py.set(event.clientY);
        px.set(event.clientX);
      }}
    >
      <div className="mx-auto max-w-[1100px] text-center">
        <p className="font-mono text-[11px] tracking-[0.2em] text-stone-700 uppercase">Staring contest</p>
        <h2 className="mt-2 font-black tracking-[-0.052em] text-stone-900" style={{ fontSize: "clamp(2.5rem,1.4rem + 5vw,5rem)" }}>They are watching you.</h2>
        <div className="mt-10 flex flex-wrap items-end justify-center gap-5 sm:gap-8">
          {CREATURES.map((c, index) => (
            <Creature c={c} key={index} px={px} py={py} />
          ))}
        </div>
        <p className="mt-10 font-mono text-[11px] tracking-[0.2em] text-stone-600 uppercase">Move around · poke one</p>
      </div>
    </section>
  );
}
