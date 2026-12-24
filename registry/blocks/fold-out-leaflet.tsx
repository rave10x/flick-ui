"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const W = 200;
const H = 300;
const PANELS = 4;

interface Props {
  images?: string[];
}

const Paper = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`relative size-full overflow-hidden bg-[#f6efe0] text-[#2a2118] ${className}`}>
    {children}
    <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/10 via-transparent via-[12%]" />
  </div>
);

const Photo = ({ className = "", src, tone }: { className?: string; src?: string; tone: string }) =>
  src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="" className={`object-cover ${className}`} draggable={false} src={src} />
  ) : (
    <div className={`${tone} ${className}`} />
  );

/** A pocket leaflet. Each panel hangs off the edge of the one before it and swings round its crease, so opening it unfolds the whole thing in a zig-zag. */
export default function FoldOutLeaflet({ images = [] }: Props) {
  const reduceMotion = useReducedMotion();
  const holder = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [open, setOpen] = useState(false);
  const [peek, setPeek] = useState(false);

  useEffect(() => {
    const node = holder.current;
    if (!node) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / (W * PANELS + 40))));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const fronts: ReactNode[] = [
    <Paper key="cover">
      <Photo className="absolute inset-0 size-full" src={images[0]} tone="bg-gradient-to-br from-rose-400 to-orange-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute inset-x-5 bottom-6 text-white">
        <p className="font-mono text-[9px] tracking-[0.25em] uppercase">City guide · N° 4</p>
        <p className="mt-1 font-serif text-4xl leading-[0.9] italic">Kyoto in four folds</p>
      </div>
    </Paper>,
    <Paper key="eat">
      <div className="p-5">
        <p className="font-mono text-[9px] tracking-[0.25em] text-[#9a3412] uppercase">Eat</p>
        <ul className="mt-4 space-y-3.5 font-serif text-[15px] italic">
          {["Okonomiyaki, Pontocho", "Matcha at Gion Tsujiri", "Tofu kaiseki, Nanzenji", "Late-night ramen, Kiyamachi"].map((line, index) => (
            <li className="flex gap-2 border-b border-[#2a2118]/15 pb-2" key={line}><span className="font-mono text-[10px] not-italic text-[#9a3412]">{index + 1}</span>{line}</li>
          ))}
        </ul>
      </div>
    </Paper>,
    <Paper key="map">
      <div className="p-5">
        <p className="font-mono text-[9px] tracking-[0.25em] text-[#9a3412] uppercase">Walk</p>
        <svg className="mt-3 w-full" fill="none" viewBox="0 0 160 190">
          <path d="M10 170 C 30 120, 70 150, 80 100 S 120 60, 150 20" stroke="#9a3412" strokeDasharray="4 5" strokeLinecap="round" strokeWidth="2" />
          {[[10, 170], [80, 100], [150, 20]].map(([x, y], index) => (
            <g key={index}><circle cx={x} cy={y} fill="#2a2118" r="5" /><text fill="#2a2118" fontFamily="serif" fontSize="9" fontStyle="italic" x={x + 8} y={y + 3}>{["Station", "Gion", "Temple"][index]}</text></g>
          ))}
        </svg>
        <p className="mt-2 font-serif text-[13px] italic">Two hours, mostly downhill.</p>
      </div>
    </Paper>,
    <Paper key="stay">
      <Photo className="h-[55%] w-full" src={images[1]} tone="bg-gradient-to-br from-emerald-500 to-teal-700" />
      <div className="p-5">
        <p className="font-mono text-[9px] tracking-[0.25em] text-[#9a3412] uppercase">Stay</p>
        <p className="mt-1 font-serif text-xl leading-tight italic">A ryokan with a garden you can hear.</p>
      </div>
    </Paper>,
  ];

  const backs = ["bg-[#e8dcc3]", "bg-[#e2d4b6]", "bg-[#e8dcc3]", "bg-[#e2d4b6]"];

  const render = (index: number): ReactNode => {
    if (index >= PANELS) {
      return null;
    }
    const fold = index % 2 === 1 ? 178 : -178;
    const angle = index === 0 ? 0 : open ? 0 : peek && index === 1 ? fold * 0.9 : fold;
    return (
      <motion.div
        animate={{ rotateY: angle }}
        className="absolute top-0"
        initial={false}
        key={index}
        style={{ height: H, left: index === 0 ? 0 : "100%", transformOrigin: "left center", transformStyle: "preserve-3d", translateZ: index === 0 ? 0 : -1, width: W }}
        transition={{ damping: 20, delay: reduceMotion ? 0 : (open ? index : PANELS - index) * 0.09, stiffness: 70, type: "spring" }}
      >
        <div className="absolute inset-0 shadow-[0_18px_30px_-16px_rgb(42_33_24/0.55)] [backface-visibility:hidden]">{fronts[index]}</div>
        <div className={`absolute inset-0 [backface-visibility:hidden] ${backs[index]}`} style={{ transform: "rotateY(180deg)" }} />
        {render(index + 1)}
      </motion.div>
    );
  };

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:26px_26px] overflow-hidden bg-[#ccd5c6] px-4 py-14 text-[#2a2118] sm:py-20">
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] uppercase">Interactive mock-up</p>
        <h2 className="mt-3 font-serif text-[clamp(2.25rem,1.4rem+4vw,4rem)] leading-[1.02] italic">Open it out</h2>
        <p className="mt-2 text-sm opacity-70">{open ? "Click to fold it back up." : "Click the cover to unfold."}</p>
      </div>

      <div className="mx-auto w-full max-w-[860px]" ref={holder} style={{ height: (H + 50) * scale }}>
        <div className="origin-top-left" style={{ height: H + 50, transform: `scale(${scale})`, width: W * PANELS + 40 }}>
          <div className="relative size-full" style={{ perspective: 2400 }}>
            <motion.div
              animate={{ x: open ? 20 : (W * PANELS) / 2 - W / 2 + 20, y: 0 }}
              className="absolute top-6 cursor-pointer"
              onClick={() => setOpen((value) => !value)}
              onPointerEnter={() => setPeek(true)}
              onPointerLeave={() => setPeek(false)}
              style={{ height: H, transformStyle: "preserve-3d", width: W }}
              transition={{ damping: 22, stiffness: 70, type: "spring" }}
            >
              {render(0)}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
