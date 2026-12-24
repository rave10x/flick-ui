"use client";

import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

interface XrayProps {
  image?: string;
}

const Poster = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`absolute inset-0 overflow-hidden p-6 sm:p-10 ${className}`}>{children}</div>
);

/** A poster with two moods stacked on top of each other. A round lens follows the pointer and shows the louder one underneath, and presses wider when you hold. */
export default function XrayPoster({ image }: XrayProps) {
  const reduceMotion = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [down, setDown] = useState(false);
  const rawX = useMotionValue(260);
  const rawY = useMotionValue(200);
  const radius = useMotionValue(120);
  const x = useSpring(rawX, { damping: 26, stiffness: 140 });
  const y = useSpring(rawY, { damping: 26, stiffness: 140 });
  const mask = useMotionTemplate`radial-gradient(circle ${radius}px at ${x}px ${y}px, #000 calc(100% - 1px), transparent 100%)`;

  useEffect(() => {
    animate(radius, down ? 220 : 120, { damping: 16, stiffness: 160, type: "spring" });
  }, [down, radius]);

  // Until a pointer arrives the lens wanders on its own, so the poster is never still.
  useEffect(() => {
    if (active || reduceMotion) {
      return;
    }
    const width = stage.current?.clientWidth ?? 800;
    const a = animate(rawX, [width * 0.14, width * 0.5, width * 0.3, width * 0.14], { duration: 12, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY });
    const b = animate(rawY, [130, 250, 190, 130], { duration: 9, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY });
    return () => {
      a.stop();
      b.stop();
    };
  }, [active, rawX, rawY, reduceMotion]);

  return (
    <section className="[background-image:linear-gradient(#ffffff12_1px,transparent_1px),linear-gradient(90deg,#ffffff12_1px,transparent_1px)] [background-size:22px_22px] bg-stone-900 px-4 py-14 sm:px-6 sm:py-20">
      <div
        className="relative mx-auto h-[26rem] max-w-[1100px] cursor-none touch-none overflow-hidden rounded-[28px] sm:h-[30rem]"
        onPointerDown={() => setDown(true)}
        onPointerEnter={() => setActive(true)}
        onPointerLeave={() => {
          setActive(false);
          setDown(false);
        }}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          rawX.set(event.clientX - rect.left);
          rawY.set(event.clientY - rect.top);
        }}
        onPointerUp={() => setDown(false)}
        ref={stage}
      >
        {/* quiet */}
        <Poster className="bg-[#efe9dd] text-stone-900">
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase">Side A — the quiet one</p>
          <h2 className="mt-4 font-serif text-[clamp(3.5rem,13vw,10rem)] leading-[0.85] tracking-[-0.052em]">Say it<br /><span className="italic">softly.</span></h2>
          <p className="absolute bottom-8 left-6 max-w-[16rem] font-serif text-lg italic sm:left-10">A whisper carries further than you think.</p>
          <div className="absolute top-10 right-6 hidden h-52 w-40 overflow-hidden rounded-t-full sm:block">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" className="size-full object-cover grayscale-[0.7] sepia-[0.3]" draggable={false} src={image} />
            ) : (
              <div className="size-full bg-gradient-to-b from-stone-300 to-stone-400" />
            )}
          </div>
        </Poster>

        {/* loud, seen only through the lens */}
        <motion.div aria-hidden className="absolute inset-0" style={{ maskImage: mask, WebkitMaskImage: mask }}>
          <Poster className="bg-[#0b0b0f] text-[#d7ff3a]">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase">Side B — the loud one</p>
            <h2 className="mt-4 font-sans text-[clamp(3.5rem,13vw,10rem)] leading-[0.85] font-black tracking-[-0.06em] uppercase">Say it<br /><span className="[-webkit-text-stroke:2px_#d7ff3a] text-transparent">loud.</span></h2>
            <p className="absolute bottom-8 left-6 max-w-[16rem] font-sans text-lg font-bold tracking-tight uppercase sm:left-10">Turn it up until the walls answer.</p>
            <div className="absolute top-10 right-6 hidden h-52 w-40 overflow-hidden rounded-t-full sm:block">
              {image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="size-full object-cover saturate-[2.2] contrast-125 hue-rotate-[-20deg]" draggable={false} src={image} />
              ) : (
                <div className="size-full bg-gradient-to-b from-fuchsia-500 to-orange-400" />
              )}
            </div>
          </Poster>
        </motion.div>

        <motion.div aria-hidden className="pointer-events-none absolute top-0 left-0 rounded-full border-2 border-[#d7ff3a] mix-blend-difference" style={{ height: 24, width: 24, x, y, translateX: "-50%", translateY: "-50%" }} />
        <p className="pointer-events-none absolute right-5 bottom-4 font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase mix-blend-difference">Move · hold to widen</p>
      </div>
    </section>
  );
}
