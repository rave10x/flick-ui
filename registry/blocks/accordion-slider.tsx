"use client";

import { motion } from "motion/react";
import { useState } from "react";

export interface Slide {
  image?: string;
  text: string;
  title: string;
}

const SLIDES: Slide[] = [
  { text: "Quiet paths and tall trees", title: "Forest" },
  { text: "Still water, clear sky", title: "Lake" },
  { text: "Long roads and red rock", title: "Desert" },
  { text: "Thin air, wide views", title: "Alps" },
  { text: "Salt, wind and a low sun", title: "Coast" },
];

const TONES = ["from-teal-800 to-slate-900", "from-sky-700 to-slate-900", "from-blue-800 to-slate-900", "from-slate-600 to-slate-900", "from-blue-700 to-sky-900"];

/** Photo strips. The one you hover or focus opens wide and the rest narrow. */
export default function AccordionSlider({ slides = SLIDES }: { slides?: Slide[] }) {
  const [active, setActive] = useState(0);

  return (
    <section className="mx-auto w-full max-w-[88rem] px-6 py-20 md:px-10">
      <div className="flex h-[34rem] flex-col gap-2 md:flex-row">
        {slides.map((slide, index) => {
          const open = active === index;
          return (
            <motion.button
              animate={{ flexGrow: open ? 5 : 1 }}
              aria-expanded={open}
              className="group relative isolate min-h-0 min-w-0 basis-0 cursor-pointer overflow-hidden rounded-[1.25rem] shadow-sm text-left text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              initial={false}
              key={slide.title}
              onClick={() => setActive(index)}
              onFocus={() => setActive(index)}
              onPointerEnter={() => setActive(index)}
              transition={{ damping: 34, stiffness: 240, type: "spring" }}
              type="button"
            >
              {slide.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="absolute inset-0 -z-20 size-full object-cover" loading="lazy" src={slide.image} />
              ) : (
                <div className={`absolute inset-0 -z-20 bg-gradient-to-br ${TONES[index % TONES.length]}`} />
              )}
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 md:p-5">
                <span className="absolute right-4 bottom-4 font-mono text-xs opacity-80 md:static">{String(index + 1).padStart(2, "0")}</span>
                <h3 className={open ? "text-3xl font-semibold tracking-tight md:text-5xl" : "truncate text-lg font-medium md:mt-4 md:[writing-mode:vertical-rl]"}>{slide.title}</h3>
                <motion.p
                  animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                  className="overflow-hidden text-sm whitespace-nowrap text-white/80"
                  initial={false}
                  transition={{ duration: 0.18 }}
                >
                  {slide.text}
                </motion.p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
