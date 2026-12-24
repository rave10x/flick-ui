"use client";

import { createScope, createTimeline, stagger } from "animejs";
import { useEffect, useRef } from "react";

export interface CollagePhoto {
  alt?: string;
  src?: string;
}

interface ScrollCollageProps {
  heading?: string;
  photos?: CollagePhoto[];
}

/** Seeks a paused timeline to match how far the section has been scrolled. Cheap: one rAF per scroll burst, no layout reads while scrolling. */
const syncToScroll = (section: HTMLElement, timeline: { duration: number; seek: (time: number) => unknown }) => {
  let top = 0;
  let range = 1;
  let frame = 0;
  const measure = () => {
    top = section.getBoundingClientRect().top + window.scrollY;
    range = Math.max(1, section.offsetHeight - window.innerHeight);
  };
  const update = () => {
    frame = 0;
    const progress = Math.min(1, Math.max(0, (window.scrollY - top) / range));
    timeline.seek(progress * timeline.duration);
  };
  const onScroll = () => {
    if (!frame) {
      frame = requestAnimationFrame(update);
    }
  };
  const onResize = () => {
    measure();
    update();
  };
  measure();
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
  };
};

/** Final place of each photo (percent of the stage) and where it starts (viewport units). */
const SLOTS = [
  { box: "left-[4%] top-[8%] h-[44%] w-[26%]", from: [-45, -30, -14], rotate: -3 },
  { box: "left-[32%] top-[5%] h-[30%] w-[20%]", from: [0, -60, 10], rotate: 2 },
  { box: "left-[54%] top-[9%] h-[40%] w-[18%]", from: [10, -55, -8], rotate: -2 },
  { box: "left-[74%] top-[6%] h-[34%] w-[22%]", from: [50, -25, 12], rotate: 3 },
  { box: "left-[18%] top-[56%] h-[36%] w-[30%]", from: [-50, 40, 9], rotate: 2 },
  { box: "left-[52%] top-[54%] h-[38%] w-[26%]", from: [45, 45, -10], rotate: -3 },
];

const TONES = ["from-blue-700 to-slate-900", "from-sky-700 to-slate-900", "from-teal-700 to-slate-900", "from-slate-600 to-slate-900"];

/** Photos fly in from every side and assemble into a collage as you scroll. Built with an anime.js timeline synced to scroll. */
export default function ScrollCollage({ heading = "All together now", photos = [] }: ScrollCollageProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const section = root.current;
    if (!section) {
      return;
    }
    let stop = () => {};
    const scope = createScope({ root }).add(() => {
      const timeline = createTimeline({ autoplay: false, defaults: { ease: "outQuad" } });
      SLOTS.forEach((slot, index) => {
        timeline.add(
          `[data-photo="${index}"]`,
          {
            duration: 1000,
            opacity: [0, 1],
            rotate: [slot.from[2], slot.rotate],
            scale: [0.6, 1],
            translateX: [`${slot.from[0]}vw`, "0vw"],
            translateY: [`${slot.from[1]}vh`, "0vh"],
          },
          index * 120
        );
      });
      timeline.add("[data-heading]", { duration: 600, opacity: [0, 1], translateY: ["30px", "0px"] }, 1300);
      timeline.add("[data-photo] img", { delay: stagger(60), duration: 700, scale: [1.3, 1] }, 0);
      stop = syncToScroll(section, timeline);
    });
    return () => {
      stop();
      scope.revert();
    };
  }, []);

  return (
    <section className="relative h-[300svh] bg-[#181616] text-white" ref={root}>
      <div className="sticky top-(--flick-sticky-top,0px) h-[calc(100svh-var(--flick-sticky-top,0px))] overflow-hidden">
        <div className="relative mx-auto h-full max-w-6xl">
          {SLOTS.map((slot, index) => (
            <div
              className={`absolute overflow-hidden rounded-2xl shadow-[0_2px_4px_#0001,0_24px_44px_-14px_#12182652] ${slot.box}`}
              data-photo={index}
              key={index}
              style={{ opacity: 0 }}
            >
              {photos[index]?.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt={photos[index].alt ?? ""} className="size-full object-cover" loading="lazy" src={photos[index].src} />
              ) : (
                <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
              )}
            </div>
          ))}
          <h2
            className="absolute inset-x-0 bottom-8 text-center drop-shadow-lg text-[clamp(1.75rem,1rem+3vw,3.5rem)] font-bold tracking-[-0.03em]"
            data-heading
            style={{ opacity: 0 }}
          >
            {heading}
          </h2>
        </div>
      </div>
    </section>
  );
}
