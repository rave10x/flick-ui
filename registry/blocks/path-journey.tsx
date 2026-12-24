"use client";

import { createScope, createTimeline, svg } from "animejs";
import { useEffect, useRef } from "react";

export interface JourneyStop {
  image?: string;
  title: string;
}

interface PathJourneyProps {
  stops?: JourneyStop[];
}

const STOPS: JourneyStop[] = [
  { title: "Paris" },
  { title: "Kyoto" },
  { title: "Istanbul" },
  { title: "Agra" },
];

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

const ROUTE = "M 60 400 C 200 80, 330 470, 470 280 S 760 60, 940 250";
const W = 1000;
const H = 520;
const FRACTIONS = [0.04, 0.36, 0.66, 0.97];
const TONES = ["from-blue-700 to-slate-900", "from-sky-700 to-slate-900", "from-teal-700 to-slate-900", "from-slate-600 to-slate-900"];

/**
 * A route that draws itself while a marker travels along it, and a photo pops up at every stop.
 * One anime.js timeline (svg.createDrawable and svg.createMotionPath) synced to scroll.
 */
export default function PathJourney({ stops = STOPS }: PathJourneyProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    const route = section?.querySelector<SVGPathElement>("[data-route]");
    if (!section || !route) {
      return;
    }
    // Place each stop on the route, by length along it.
    const length = route.getTotalLength();
    stops.forEach((_, index) => {
      const point = route.getPointAtLength(length * FRACTIONS[index % FRACTIONS.length]);
      const card = section.querySelector<HTMLElement>(`[data-stop="${index}"]`);
      if (card) {
        card.style.left = `${(point.x / W) * 100}%`;
        card.style.top = `${(point.y / H) * 100}%`;
      }
    });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let stop = () => {};
    const scope = createScope({ root }).add(() => {
      const total = 4000;
      const timeline = createTimeline({ autoplay: false, defaults: { ease: "linear" } });
      timeline
        .add(svg.createDrawable("[data-draw]"), { draw: ["0 0", "0 1"], duration: total }, 0)
        .add("[data-marker]", { ...svg.createMotionPath(route), duration: total }, 0);
      stops.forEach((_, index) => {
        timeline.add(
          `[data-stop="${index}"] > div`,
          { duration: 500, ease: "outBack", opacity: [0, 1], scale: [0.6, 1], translateY: ["20px", "0px"] },
          Math.max(0, total * FRACTIONS[index % FRACTIONS.length] - 150)
        );
      });
      stop = syncToScroll(section, timeline);
    });
    return () => {
      stop();
      scope.revert();
    };
  }, [stops]);

  return (
    <section className="relative h-[320svh] bg-[#081528] [background-image:radial-gradient(#ffffff12_1px,transparent_1px)] [background-size:24px_24px] text-white" ref={root}>
      <div className="sticky top-(--flick-sticky-top,0px) flex h-[calc(100svh-var(--flick-sticky-top,0px))] items-center justify-center overflow-hidden px-6">
        <div className="relative w-full max-w-5xl" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox={`0 0 ${W} ${H}`}>
            <path d={ROUTE} data-route fill="none" stroke="rgba(148,163,184,0.35)" strokeDasharray="4 10" strokeLinecap="round" strokeWidth="3" />
            <path d={ROUTE} data-draw fill="none" stroke="#38bdf8" strokeLinecap="round" strokeWidth="5" />
            <g data-marker>
              <circle fill="rgba(56,189,248,0.25)" r="22" />
              <circle fill="#fff" r="9" stroke="#2563eb" strokeWidth="5" />
            </g>
          </svg>
          {stops.map((stop, index) => (
            <div
              className="absolute"
              data-stop={index}
              key={stop.title}
              style={{ transform: `translate(-50%, ${index % 2 === 0 ? "-125%" : "25%"})` }}
            >
              <div className="w-36 overflow-hidden rounded-xl bg-slate-900 shadow-[0_2px_4px_#0001,0_24px_44px_-14px_#12182652] ring-1 ring-white/10 sm:w-44" style={{ opacity: 0 }}>
                <div className="aspect-[4/3]">
                  {stop.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt="" className="size-full object-cover" loading="lazy" src={stop.image} />
                  ) : (
                    <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
                  )}
                </div>
                <p className="px-3 py-2 text-sm font-semibold">{stop.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
