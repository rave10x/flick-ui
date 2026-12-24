"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

export interface RailCard {
  href?: string;
  image?: string;
  tag?: string;
  text: string;
  title: string;
}

const CARDS: RailCard[] = [
  { text: "Soft light and a deep green sofa", title: "The reading room" },
  { text: "Air, space and one good lamp", title: "The quiet corner" },
  { text: "Warm tones and natural fibre", title: "The slow morning" },
  { text: "Art on every wall", title: "The gallery wall" },
  { text: "Open shelves, wooden worktops", title: "The working kitchen" },
];

const TONES = ["from-teal-800 to-slate-900", "from-blue-800 to-slate-900", "from-sky-700 to-slate-900", "from-slate-600 to-slate-900", "from-blue-700 to-sky-900"];

/** Vertical scroll pans a row of tall photo cards sideways while the section stays pinned. */
export default function HorizontalRail({
  cards = CARDS,
  heading = "Spaces we love",
}: {
  cards?: RailCard[];
  heading?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ offset: ["start start", "end end"], target: ref });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const node = track.current;
    if (!node) {
      return;
    }
    const observer = new ResizeObserver(() =>
      setDistance(Math.max(0, node.scrollWidth - window.innerWidth + 48))
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative bg-[#161411] [&_img]:saturate-[.88] text-white" ref={ref} style={{ height: `calc(${Math.max(distance, 400)}px + 100svh)` }}>
      <div className="sticky top-(--flick-sticky-top,0px) flex h-[calc(100svh-var(--flick-sticky-top,0px))] flex-col justify-center gap-8 overflow-hidden">
        <h2 className="px-6 text-[clamp(2.25rem,1.2rem+4vw,4.5rem)] leading-none font-bold tracking-[-0.05em] md:px-10">
          {heading}
        </h2>
        <motion.div className="flex w-max gap-5 px-6 md:px-10" ref={track} style={{ x }}>
          {cards.map((card, index) => (
            <article
              className="relative isolate h-[52svh] w-[72vw] shrink-0 overflow-hidden rounded-[1.75rem] md:w-[34vw] md:max-w-[34rem]"
              key={card.title}
            >
              {card.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="absolute inset-0 -z-20 size-full object-cover" loading="lazy" src={card.image} />
              ) : (
                <div className={`absolute inset-0 -z-20 bg-gradient-to-br ${TONES[index % TONES.length]}`} />
              )}
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="text-2xl font-semibold">{card.title}</h3>
                <p className="mt-1 text-sm text-white/80">{card.text}</p>
              </div>
            </article>
          ))}
        </motion.div>
        <div className="mx-6 h-0.5 overflow-hidden rounded-full bg-white/15 md:mx-10">
          <motion.div className="h-full bg-sky-400" style={{ width: bar }} />
        </div>
      </div>
    </section>
  );
}
