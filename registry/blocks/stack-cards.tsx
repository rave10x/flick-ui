"use client";

import { motion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useRef } from "react";

export interface StackCard {
  image?: string;
  text: string;
  title: string;
}

const CARDS: StackCard[] = [
  { text: "Every pouch is sealed dry, so the crunch is still there when it reaches you.", title: "Sealed for crunch" },
  { text: "Pick 250 g, 500 g or 1 kg. Each size has its own price and stock.", title: "Three pack sizes" },
  { text: "Order on WhatsApp or pay on delivery. We confirm every order personally.", title: "Order your way" },
  { text: "Tell us the occasion and we pack it as a gift, with a note.", title: "Packed as a gift" },
];

const TONES = ["bg-blue-950", "bg-sky-950", "bg-teal-950", "bg-slate-900"];

const Card = ({
  card,
  count,
  index,
  progress,
}: {
  card: StackCard;
  count: number;
  index: number;
  progress: MotionValue<number>;
}) => {
  const scale = useTransform(progress, [index / count, 1], [1, 1 - (count - 1 - index) * 0.04]);

  return (
    <div
      className="sticky h-[78svh]"
      style={{ top: `calc(var(--flick-sticky-top, 0px) + 1.5rem + ${index * 1.25}rem)` }}
    >
      <motion.article
        className={`${TONES[index % TONES.length]} grid size-full origin-top overflow-hidden rounded-[1.75rem] text-white shadow-xl md:grid-cols-2`}
        style={{ scale }}
      >
        <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
          <h3 className="text-[clamp(1.75rem,1rem+3vw,3.5rem)] leading-none font-bold tracking-[-0.03em] text-balance">
            {card.title}
          </h3>
          <p className="max-w-sm text-base text-white/75">{card.text}</p>
        </div>
        <div className="relative hidden md:block">
          {card.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img alt="" className="absolute inset-0 size-full object-cover" loading="lazy" src={card.image} />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/40 to-transparent" />
          )}
        </div>
      </motion.article>
    </div>
  );
};

/** Cards that stack as you scroll, each one shrinking slightly as the next arrives. */
export default function StackCards({ cards = CARDS }: { cards?: StackCard[] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ offset: ["start start", "end end"], target: ref });

  return (
    <section className="mx-auto w-full max-w-[88rem] px-6 py-20 md:px-10" ref={ref}>
      <h2 className="mb-10 text-[clamp(2.25rem,1.2rem+4vw,4.5rem)] leading-none font-bold tracking-[-0.035em]">
        Why people reorder
      </h2>
      <div className="flex flex-col gap-[14svh]">
        {cards.map((card, index) => (
          <Card card={card} count={cards.length} index={index} key={card.title} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
