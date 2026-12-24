"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

export interface Stop {
  image?: string;
  text: string;
  title: string;
}

const STOPS: Stop[] = [
  { text: "Land early, drop the bags and walk the river before the crowds.", title: "Paris" },
  { text: "Temples at sunrise, then a long lunch in the old town.", title: "Kyoto" },
  { text: "Rooftops, ferries and tea on the Bosphorus.", title: "Istanbul" },
  { text: "The last stop, timed for the light on the marble.", title: "Agra" },
];

const TONES = ["from-blue-700 to-slate-900", "from-sky-700 to-slate-900", "from-teal-700 to-slate-900", "from-slate-600 to-slate-900"];

const xAt = (index: number) => (index % 2 === 0 ? 0.44 : 0.56);

/** A smooth route through one point per stop, in pixels. */
const buildPath = (width: number, height: number, count: number) => {
  const row = height / count;
  const px = (index: number) => width * xAt(index);
  const py = (index: number) => row * index + row / 2;
  let d = `M ${width / 2} 0 C ${width / 2} ${row * 0.25}, ${px(0)} ${py(0) - row * 0.3}, ${px(0)} ${py(0)}`;
  for (let i = 1; i < count; i += 1) {
    d += ` C ${px(i - 1)} ${py(i - 1) + row * 0.4}, ${px(i)} ${py(i) - row * 0.4}, ${px(i)} ${py(i)}`;
  }
  return `${d} L ${px(count - 1)} ${height}`;
};

export default function JourneyPath({ stops = STOPS }: { stops?: Stop[] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ offset: ["start 70%", "end 60%"], target: ref });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const list = useRef<HTMLOListElement>(null);
  const [size, setSize] = useState({ height: 0, width: 0 });

  useEffect(() => {
    const node = list.current;
    if (!node) {
      return;
    }
    const observer = new ResizeObserver(() =>
      setSize({ height: node.offsetHeight, width: node.offsetWidth })
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const d = size.height > 0 ? buildPath(size.width, size.height, stops.length) : "";

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:22px_22px] relative mx-auto w-full max-w-6xl px-6 py-20" ref={ref}>
      <h2 className="mb-6 text-[clamp(2.25rem,1.2rem+4vw,4.5rem)] leading-none font-bold tracking-[-0.05em]">
        The route
      </h2>
      <div className="relative">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden size-full md:block"
          viewBox={`0 0 ${size.width || 1} ${size.height || 1}`}
        >
          <path className="stroke-border" d={d} fill="none" strokeDasharray="4 8" strokeLinecap="round" strokeWidth="2" />
          <motion.path
            className="stroke-blue-500"
            d={d}
            fill="none"
            strokeLinecap="round"
            strokeWidth="3"
            style={{ pathLength: draw }}
          />
        </svg>
        <ol className="relative" ref={list}>
          {stops.map((stop, index) => (
            <li className="grid min-h-[34rem] items-center gap-6 md:grid-cols-2" key={stop.title}>
              <motion.div
                className={`${index % 2 === 0 ? "md:order-1 md:pr-16" : "md:order-2 md:pl-16"}`}
                initial={{ opacity: 0, y: 40 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ amount: 0.4, once: true }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <h3 className="text-3xl font-bold tracking-tight">{stop.title}</h3>
                <p className="text-muted-foreground mt-2 max-w-sm text-lg">{stop.text}</p>
              </motion.div>
              <motion.div
                className={`aspect-[4/3] overflow-hidden rounded-[1.75rem] ${index % 2 === 0 ? "md:order-2" : "md:order-1"}`}
                initial={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ amount: 0.3, once: true }}
                whileInView={{ opacity: 1, scale: 1 }}
              >
                {stop.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt="" className="size-full object-cover" loading="lazy" src={stop.image} />
                ) : (
                  <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
                )}
              </motion.div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
