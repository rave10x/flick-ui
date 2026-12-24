"use client";

import { createScope, createTimeline, splitText, stagger } from "animejs";
import { useEffect, useRef } from "react";

interface AnimeHeroProps {
  /** Photo shown on the right. Falls back to a gradient. */
  image?: string;
  primary?: string;
  secondary?: string;
  text?: string;
  title?: string;
}

/** A hero choreographed as one anime.js timeline: photo wipe, headline letters, copy, then buttons. */
export default function AnimeHero({
  image,
  primary = "Start exploring",
  secondary = "See how it works",
  text = "One timeline, four moves, and everything lands exactly when it should.",
  title = "Move with intent.",
}: AnimeHeroProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const scope = createScope({ root }).add(() => {
      const heading = root.current?.querySelector<HTMLElement>("[data-title]");
      const copy = root.current?.querySelector<HTMLElement>("[data-copy]");
      if (!heading || !copy) {
        return;
      }
      const letters = splitText(heading, { chars: { wrap: "clip" } });
      const words = splitText(copy, { words: true });
      const tl = createTimeline({ defaults: { ease: "outExpo" } });
      tl.add("[data-photo]", { clipPath: ["inset(0 0 0 100%)", "inset(0 0 0 0%)"], duration: 1300 }, 0)
        .add("[data-photo] img, [data-photo] [data-fallback]", { duration: 1800, scale: [1.25, 1] }, 0)
        .add(letters.chars, { delay: stagger(28), duration: 900, translateY: ["105%", "0%"] }, 250)
        .add(words.words, { delay: stagger(40), duration: 700, opacity: [0, 1], translateY: ["0.6em", "0em"] }, 800)
        .add("[data-cta] > *", { delay: stagger(110), duration: 900, ease: "outBack", opacity: [0, 1], scale: [0.7, 1] }, 1250);
    });
    return () => scope.revert();
  }, []);

  return (
    <section className="[background-image:linear-gradient(#ffffff12_1px,transparent_1px),linear-gradient(90deg,#ffffff12_1px,transparent_1px)] [background-size:36px_36px] relative isolate overflow-hidden bg-slate-950 text-white" ref={root}>
      <div className="mx-auto grid min-h-[max(34rem,100svh)] w-full max-w-[88rem] items-center gap-10 px-6 py-20 md:px-10 lg:grid-cols-[1.05fr_1fr]">
        <div className="flex flex-col items-start gap-6">
          <h1
            className="text-[clamp(2.75rem,1rem+6.5vw,7rem)] leading-[0.95] font-bold tracking-[-0.052em] text-balance"
            data-title
          >
            {title}
          </h1>
          <p className="max-w-md text-lg text-white/75" data-copy>
            {text}
          </p>
          <div className="flex flex-wrap gap-3" data-cta>
            <a className="inline-flex h-12 items-center rounded-full bg-white px-7 text-sm font-semibold text-slate-950 motion-safe:transition-colors hover:bg-sky-100" href="#start">
              {primary}
            </a>
            <a className="inline-flex h-12 items-center rounded-full border border-white/40 px-7 text-sm font-semibold motion-safe:transition-colors hover:bg-white/10" href="#how">
              {secondary}
            </a>
          </div>
        </div>
        <div className="aspect-[4/5] max-h-[70svh] w-full overflow-hidden rounded-[1.75rem]" data-photo style={{ clipPath: "inset(0 0 0 0%)" }}>
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img alt="" className="size-full object-cover" src={image} />
          ) : (
            <div className="size-full bg-gradient-to-br from-blue-600 to-sky-900" data-fallback />
          )}
        </div>
      </div>
    </section>
  );
}
