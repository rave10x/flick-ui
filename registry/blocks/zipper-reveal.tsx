"use client";

import { motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

interface Props {
  image?: string;
}

const PULL = 64;

/** A denim jacket you unzip. Drag the metal pull down (or use the arrow keys) and the two halves part along a V, with every tooth drawn on the seam, to uncover what is inside. */
export default function ZipperReveal({ image }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const w = useMotionValue(900);
  const h = useMotionValue(480);
  const y = useMotionValue(0);

  useEffect(() => {
    const node = box.current;
    if (!node) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => {
      w.set(entry.contentRect.width);
      h.set(entry.contentRect.height);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [h, w]);

  const gap = (width: number, height: number, pos: number) => (pos / height) * width * 0.46;
  const left = useTransform([w, h, y], ([width, height, pos]) => {
    const g = gap(width as number, height as number, pos as number);
    const cx = (width as number) / 2;
    return `polygon(0 0, ${cx - g}px 0, ${cx}px ${pos}px, ${cx}px ${height}px, 0 ${height}px)`;
  });
  const right = useTransform([w, h, y], ([width, height, pos]) => {
    const g = gap(width as number, height as number, pos as number);
    const cx = (width as number) / 2;
    return `polygon(${cx + g}px 0, ${width}px 0, ${width}px ${height}px, ${cx}px ${height}px, ${cx}px ${pos}px)`;
  });
  const seamL = useTransform([w, h, y], ([width, height, pos]) => `M${(width as number) / 2 - gap(width as number, height as number, pos as number)} 0 L${(width as number) / 2} ${pos}`);
  const seamR = useTransform([w, h, y], ([width, height, pos]) => `M${(width as number) / 2 + gap(width as number, height as number, pos as number)} 0 L${(width as number) / 2} ${pos}`);
  const closed = useTransform([w, h, y], ([width, height, pos]) => `M${(width as number) / 2} ${pos} L${(width as number) / 2} ${height}`);
  const pullLeft = useTransform(w, (width) => width / 2 - PULL / 2);
  const dragMax = useTransform(h, (height) => height - PULL * 1.3);
  const reveal = useTransform([y, h], ([pos, height]) => Math.min(1, (pos as number) / ((height as number) * 0.8)));
  const textY = useTransform(reveal, [0, 1], [30, 0]);

  const fabric = { backgroundColor: "#2f4b73", backgroundImage: "repeating-linear-gradient(45deg, rgb(255 255 255 / 0.05) 0 2px, transparent 2px 5px), repeating-linear-gradient(-45deg, rgb(0 0 0 / 0.07) 0 2px, transparent 2px 5px)" };
  const teeth = { stroke: "#d6d9de", strokeDasharray: "5 4", strokeWidth: 9 } as const;

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:16px_16px] bg-[#e7dfd2] px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1000px]">
        <div className="mb-5">
          <p className="font-mono text-[11px] tracking-[0.25em] text-[#2f4b73] uppercase">Heavy-duty · brass zip</p>
          <h2 className="mt-2 font-black tracking-[-0.052em] text-[#1d2d44] uppercase" style={{ fontSize: "clamp(2.25rem, 1.2rem + 4vw, 4.5rem)", lineHeight: 0.9 }}>Unzip it.<br />See what&apos;s inside.</h2>
        </div>

        <div className="relative h-[30rem] overflow-hidden rounded-[26px] shadow-[0_30px_40px_-24px_rgb(0_0_0/0.55)]" ref={box}>
          {/* inside */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#ff7a59] via-[#ffb347] to-[#ffe08a]">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" className="absolute inset-0 size-full object-cover mix-blend-multiply opacity-60" draggable={false} src={image} />
            ) : null}
            <motion.div className="absolute inset-0 grid place-items-center text-center text-[#2b1408]" style={{ opacity: reveal, y: textY }}>
              <div>
                <p className="font-mono text-[11px] tracking-[0.25em] uppercase">Lining · limited run</p>
                <p className="font-black tracking-[-0.05em] uppercase" style={{ fontSize: "clamp(3.5rem, 12vw, 9rem)", lineHeight: 0.85 }}>Surprise.</p>
                <p className="mx-auto mt-3 max-w-xs font-serif text-xl italic">The good stuff was in the pocket all along.</p>
              </div>
            </motion.div>
          </div>

          {/* fabric halves */}
          <motion.div className="absolute inset-0" style={{ ...fabric, clipPath: left, filter: "drop-shadow(4px 0 6px rgb(0 0 0 / 0.5))" }} />
          <motion.div className="absolute inset-0" style={{ ...fabric, clipPath: right, filter: "drop-shadow(-4px 0 6px rgb(0 0 0 / 0.5))" }} />

          {/* stitching + teeth */}
          <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
            <motion.path d={seamL} fill="none" {...teeth} />
            <motion.path d={seamR} fill="none" {...teeth} strokeDashoffset="4.5" />
            <motion.path d={closed} fill="none" {...teeth} />
            <motion.path d={closed} fill="none" stroke="#9aa0a8" strokeDasharray="5 4" strokeDashoffset="4.5" strokeWidth="3" />
          </svg>

          {/* pull */}
          <motion.div
            aria-label="Zipper pull"
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={Math.round(reveal.get() * 100)}
            className="absolute top-0 z-10 flex cursor-grab touch-none flex-col items-center outline-none active:cursor-grabbing"
            drag="y"
            dragConstraints={{ bottom: 0, top: 0 }}
            dragElastic={0}
            dragMomentum={false}
            onDrag={(_, info) => {
              const rect = box.current?.getBoundingClientRect();
              if (rect) {
                y.set(Math.max(0, Math.min(dragMax.get(), info.point.y - rect.top - window.scrollY - 10)));
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                y.set(Math.min(dragMax.get(), y.get() + 40));
              } else if (event.key === "ArrowUp") {
                y.set(Math.max(0, y.get() - 40));
              }
            }}
            role="slider"
            style={{ left: pullLeft, top: y, width: PULL }}
            tabIndex={0}
          >
            <span className="h-9 w-12 rounded-md bg-gradient-to-b from-[#f1d98a] to-[#b8902e] shadow-[0_4px_6px_rgb(0_0_0/0.5)]" />
            <span className="-mt-1 h-14 w-7 rounded-b-[14px] border-2 border-[#8a6a1c] bg-gradient-to-b from-[#f1d98a] to-[#c19a3a] shadow-[0_8px_10px_rgb(0_0_0/0.45)]" />
          </motion.div>
          <p className="pointer-events-none absolute right-5 bottom-4 font-mono text-[11px] tracking-[0.2em] text-white/80 uppercase">Drag the pull down</p>
        </div>
      </div>
    </section>
  );
}
