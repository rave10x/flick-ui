"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const PW = 270;
const PH = 380;

interface BookProps {
  bare?: boolean;
  images?: string[];
  title?: string;
}

const PAPER = "bg-[#f7f0e1] text-[#3b2f22]";

const Side = ({ children, left }: { children: ReactNode; left?: boolean }) => (
  <div className={`relative size-full overflow-hidden ${PAPER}`} style={{ borderRadius: left ? "6px 0 0 6px" : "0 6px 6px 0" }}>
    {children}
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${left ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-black/20 via-transparent via-[14%] to-transparent`} />
  </div>
);

const Photo = ({ className = "", index, src }: { className?: string; index: number; src?: string }) =>
  src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="" className={`object-cover ${className}`} draggable={false} src={src} />
  ) : (
    <div className={`bg-gradient-to-br ${["from-emerald-700 to-stone-800", "from-amber-600 to-stone-700", "from-sky-700 to-stone-800"][index % 3]} ${className}`} />
  );

/** A hardcover book you can open. Click it, or use the arrows: the cover swings open and every page turns in 3D. */
export default function BookMockup({ bare = false, images = [], title = "The Long Way Round" }: BookProps) {
  const reduceMotion = useReducedMotion();
  const holder = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [page, setPage] = useState(0);

  const leaves: { back: ReactNode; front: ReactNode }[] = [
    {
      back: (
        <Side left>
          <div className="flex size-full flex-col items-center justify-center gap-3 p-8 text-center">
            <svg className="size-14 text-[#8a6d3b]" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" /><path d="M24 8l4 16-4 16-4-16z" /><circle cx="24" cy="24" r="2.5" fill="currentColor" /></svg>
            <p className="font-serif text-xs tracking-[0.3em] uppercase">Ex libris</p>
            <p className="font-serif text-lg italic">Mara Ellison</p>
          </div>
        </Side>
      ),
      front: (
        <div className="relative size-full overflow-hidden rounded-r-md bg-gradient-to-br from-[#1f4d3d] to-[#12342a] text-[#e8c872] shadow-[inset_4px_0_8px_rgb(0_0_0/0.35)]">
          <div className="absolute inset-4 rounded-sm border border-[#e8c872]/60" />
          <svg aria-hidden className="absolute top-14 left-1/2 w-28 -translate-x-1/2" fill="none" stroke="currentColor" strokeWidth="1.3" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="50" /><circle cx="60" cy="60" r="38" strokeDasharray="2 5" />
            <path d="M60 14l8 40 38 6-38 6-8 40-8-40-38-6 38-6z" />
          </svg>
          <div className="absolute inset-x-0 bottom-16 px-8 text-center">
            <p className="font-serif text-3xl leading-tight">{title}</p>
            <p className="mt-3 font-serif text-xs tracking-[0.3em] uppercase text-[#e8c872]/80">A travel diary</p>
          </div>
        </div>
      ),
    },
    {
      back: (
        <Side left>
          <Photo className="size-full" index={0} src={images[0]} />
          <p className="absolute right-4 bottom-4 left-4 rounded bg-[#f7f0e1]/90 px-3 py-2 text-center font-serif text-xs italic">Cappadocia, before sunrise</p>
        </Side>
      ),
      front: (
        <Side>
          <div className="p-9">
            <p className="font-serif text-xs tracking-[0.3em] uppercase text-[#8a6d3b]">Chapter one</p>
            <p className="mt-3 font-serif text-2xl leading-tight">Leaving early</p>
            <p className="mt-5 font-serif text-[13px] leading-relaxed"><span className="float-left mr-2 font-serif text-5xl leading-[0.8] text-[#8a6d3b]">T</span>he train left before the town had woken, and I sat with a paper cup and a notebook I had promised myself I would fill. Nobody tells you the first page is the hardest, or that it hardly matters what you write on it.</p>
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-serif text-[11px]">1</p>
          </div>
        </Side>
      ),
    },
    {
      back: (
        <Side left>
          <div className="p-9">
            <p className="font-serif text-xs tracking-[0.3em] uppercase text-[#8a6d3b]">Route</p>
            <svg className="mt-4 w-full" fill="none" viewBox="0 0 200 220">
              <path d="M20 200 C 40 140, 120 160, 100 100 S 150 30, 180 20" stroke="#8a6d3b" strokeDasharray="4 5" strokeLinecap="round" strokeWidth="2" />
              {[[20, 200], [100, 100], [180, 20]].map(([x, y]) => <circle cx={x} cy={y} fill="#3b2f22" key={x} r="5" />)}
            </svg>
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-serif text-[11px]">2</p>
          </div>
        </Side>
      ),
      front: (
        <Side>
          <div className="flex size-full flex-col justify-center p-9 text-center">
            <p className="font-serif text-xl leading-relaxed italic">“We travel not to escape life, but so life does not escape us.”</p>
            <span className="mx-auto mt-6 h-px w-12 bg-[#8a6d3b]" />
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-serif text-[11px]">3</p>
          </div>
        </Side>
      ),
    },
    {
      back: (
        <Side left>
          <div className="p-9">
            <p className="font-serif text-xs tracking-[0.3em] uppercase text-[#8a6d3b]">Kyoto</p>
            <Photo className="mt-4 aspect-[4/5] w-full rounded-sm" index={1} src={images[1]} />
            <p className="mt-3 font-serif text-xs italic">The last lantern on Hanamikoji.</p>
          </div>
        </Side>
      ),
      front: (
        <Side>
          <Photo className="size-full" index={2} src={images[2]} />
          <p className="absolute right-4 bottom-4 left-4 rounded bg-[#f7f0e1]/90 px-3 py-2 text-center font-serif text-xs italic">Home, finally.</p>
        </Side>
      ),
    },
  ];
  const last = leaves.length;

  useEffect(() => {
    const node = holder.current;
    if (!node) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / (PW * 2 + 40))));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const go = (by: number) => setPage((current) => Math.min(last, Math.max(0, current + by)));
  const shift = page === 0 ? -PW / 2 : page === last ? PW / 2 : 0;

  return (
    <section className={bare ? "" : "[background-image:radial-gradient(ellipse_at_50%_40%,#97532d70,transparent_70%)] overflow-hidden bg-[#2a2420] px-4 py-16 text-[#f7f0e1] sm:py-24"}>
      {!bare && (
<div className="mx-auto mb-8 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-[#e8c872] uppercase">Interactive mock-up</p>
        <h2 className="mt-3 font-serif text-[clamp(2.2rem,1.3rem+4vw,4rem)] leading-[1.05] tracking-[-0.01em]">Open the book</h2>
        <p className="mt-2 text-sm text-[#f7f0e1]/60">Click the right side to turn forward, the left side to go back.</p>
      </div>
      )}

      <div className="mx-auto w-full max-w-[600px]" ref={holder} style={{ height: (PH + 60) * scale }}>
        <div className="origin-top-left" style={{ height: PH + 60, transform: `scale(${scale})`, width: PW * 2 + 40 }}>
          <div className="relative h-full" style={{ perspective: 2200 }}>
            <motion.div
              animate={{ rotateX: page === 0 && !reduceMotion ? 8 : 0, rotateY: page === 0 && !reduceMotion ? -14 : 0, x: shift }}
              className="absolute top-8"
              style={{ height: PH, left: PW + 20, width: PW }}
              transition={{ damping: 24, stiffness: 70, type: "spring" }}
            >
              <div className="absolute -inset-x-1 -inset-y-1 grid place-items-center rounded-md bg-gradient-to-br from-[#1f4d3d] to-[#12342a] text-[#e8c872]/70 shadow-[0_40px_60px_-20px_rgb(0_0_0/0.8)]">
                <svg aria-hidden className="w-16" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 120 120"><circle cx="60" cy="60" r="46" /><path d="M60 22l5 33 33 5-33 5-5 33-5-33-33-5 33-5z" /></svg>
              </div>
              {leaves.map((leaf, index) => {
                const flipped = index < page;
                return (
                  <motion.div
                    animate={{ rotateY: flipped ? -180 : 0, zIndex: flipped ? index : last - index }}
                    className="absolute inset-0 cursor-pointer"
                    key={index}
                    onClick={() => go(flipped ? -1 : 1)}
                    style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                    transition={{ rotateY: { duration: reduceMotion ? 0 : 1, ease: [0.645, 0.045, 0.355, 1] }, zIndex: { delay: 0.5, duration: 0 } }}
                  >
                    <div className="absolute inset-0 [backface-visibility:hidden]">{leaf.front}</div>
                    <div className="absolute inset-0 [backface-visibility:hidden]" style={{ transform: "rotateY(180deg)" }}>{leaf.back}</div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-4">
        <button aria-label="Previous page" className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 disabled:opacity-30" disabled={page === 0} onClick={() => go(-1)} type="button">‹</button>
        <div className="flex gap-1.5">
          {Array.from({ length: last + 1 }, (_, dot) => (
            <button aria-label={`Spread ${dot + 1}`} className={`h-1.5 cursor-pointer rounded-full transition-all ${dot === page ? "w-6 bg-[#e8c872]" : "w-1.5 bg-white/30"}`} key={dot} onClick={() => setPage(dot)} type="button" />
          ))}
        </div>
        <button aria-label="Next page" className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 disabled:opacity-30" disabled={page === last} onClick={() => go(1)} type="button">›</button>
      </div>
    </section>
  );
}
