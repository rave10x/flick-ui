"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export interface TextMaskHeroProps {
  /** The photo that fills the letters. */
  image?: string;
  text?: string;
  tagline?: string;
}

/** Giant letters filled with a photo. Scrolling zooms into them until the photo takes the whole screen. */
export default function TextMaskHero({
  image,
  tagline = "Scroll to step inside.",
  text = "WILD",
}: TextMaskHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ offset: ["start start", "end end"], target: ref });
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 26]);
  const letters = useTransform(scrollYProgress, [0.55, 0.85], [1, 0]);
  const photo = useTransform(scrollYProgress, [0.5, 0.85], [0, 1]);
  const hint = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  return (
    <section className="relative h-[320svh] bg-[#09090b]" ref={ref}>
      <div className="sticky top-(--flick-sticky-top,0px) h-[calc(100svh-var(--flick-sticky-top,0px))] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ opacity: photo }}>
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img alt="" className="size-full object-cover" src={image} />
          ) : (
            <div className="size-full bg-gradient-to-br from-blue-600 to-sky-900" />
          )}
        </motion.div>
        <motion.div className="absolute inset-0 flex items-center justify-center" style={{ opacity: letters, scale }}>
          <h1
            aria-label={text}
            className="bg-clip-text text-center text-[clamp(7rem,28vw,26rem)] leading-none font-black tracking-[-0.075em] text-transparent select-none"
            style={{
              backgroundImage: image
                ? `url(${image})`
                : "linear-gradient(135deg, #2563eb, #0ea5e9 55%, #0d9488)",
              backgroundPosition: "center",
              backgroundSize: "cover",
            }}
          >
            {text}
          </h1>
        </motion.div>
        <motion.p
          className="absolute inset-x-0 bottom-10 text-center text-sm font-medium text-white/70"
          style={{ opacity: hint }}
        >
          {tagline}
        </motion.p>
      </div>
    </section>
  );
}
