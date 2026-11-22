"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";

export interface StoryStep {
  image?: string;
  text: string;
  title: string;
}

const STEPS: StoryStep[] = [
  { text: "The seed grows in still, shallow ponds, where the plant flowers and fruits above the water.", title: "Grown in still water" },
  { text: "Seeds are gathered from the pond bed by hand once the fruit has ripened and dropped.", title: "Gathered from the pond" },
  { text: "Dried seeds are heated until the hard shell cracks and the kernel puffs into a light, white nut.", title: "Roasted and popped" },
  { text: "Popped makhana is kept dry and packed in 250 g, 500 g and 1 kg pouches.", title: "Packed to ship" },
];

const TONES = [
  "from-blue-700 to-slate-900",
  "from-sky-700 to-slate-900",
  "from-teal-700 to-slate-900",
  "from-slate-600 to-slate-900",
];

/** A pinned story. The section stays on screen while the chapters change as you scroll. */
export default function ScrollStory({ steps = STEPS }: { steps?: StoryStep[] }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ offset: ["start start", "end end"], target: ref });

  useMotionValueEvent(scrollYProgress, "change", (progress) =>
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(progress * steps.length))))
  );

  const step = steps[active];

  return (
    <section
      className="relative bg-slate-950 text-white"
      ref={ref}
      style={{ height: `${steps.length * 100}vh` }}
    >
      <div className="sticky top-(--flick-sticky-top,0px) h-[calc(100svh-var(--flick-sticky-top,0px))]">
        <div className="mx-auto grid size-full max-w-[88rem] items-center gap-8 px-6 py-8 md:px-10 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 flex flex-col gap-8 lg:order-1">
            <div className="min-h-56">
              <AnimatePresence mode="wait">
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  initial={{ opacity: 0, y: 24 }}
                  key={active}
                  transition={{ duration: 0.35 }}
                >
                  <h2 className="text-[clamp(2.25rem,1.2rem+4.2vw,5rem)] leading-none font-bold tracking-[-0.035em] text-balance">
                    {step.title}
                  </h2>
                  <p className="mt-5 max-w-md text-lg text-white/75">{step.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <ol aria-label="Chapters" className="flex gap-2">
              {steps.map((item, index) => (
                <li className="flex-1" key={item.title}>
                  <span className="block h-1 overflow-hidden rounded-full bg-white/15">
                    <motion.span
                      animate={{ width: index <= active ? "100%" : "0%" }}
                      className="block h-full bg-sky-400"
                      transition={{ duration: 0.4 }}
                    />
                  </span>
                  <span className="sr-only">{item.title}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative order-1 mx-auto aspect-[4/5] max-h-[60svh] w-full max-w-md overflow-hidden rounded-[1.75rem] lg:order-2 lg:max-h-[75svh]">
            {steps.map((item, index) => (
              <motion.div
                animate={{ opacity: index === active ? 1 : 0, scale: index === active ? 1 : 1.08 }}
                className="absolute inset-0"
                initial={false}
                key={item.title}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt="" className="size-full object-cover" loading="lazy" src={item.image} />
                ) : (
                  <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
