"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

interface Props {
  image?: string;
}

const CONFETTI = Array.from({ length: 28 }, (_, index) => ({
  angle: (index / 28) * Math.PI * 2 + Math.sin(index * 3.1) * 0.3,
  color: ["#f59e0b", "#2563eb", "#ef4444", "#16a34a", "#ec4899"][index % 5],
  distance: 140 + Math.round(Math.abs(Math.cos(index * 1.7)) * 160),
  spin: Math.round(Math.sin(index * 2.3) * 360),
}));

/** A scratch-off ticket. Rub the foil away with a finger or the pointer; once enough is gone the rest lets go and the prize lands with confetti. */
export default function ScratchCard({ image }: Props) {
  const reduceMotion = useReducedMotion();
  const holder = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [won, setWon] = useState(false);
  const [progress, setProgress] = useState(0);

  const paint = useCallback(() => {
    const node = canvas.current;
    const box = holder.current;
    if (!node || !box) {
      return;
    }
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const { height, width } = box.getBoundingClientRect();
    node.width = Math.round(width * ratio);
    node.height = Math.round(height * ratio);
    const ctx = node.getContext("2d");
    if (!ctx) {
      return;
    }
    ctx.globalCompositeOperation = "source-over";
    ctx.scale(ratio, ratio);
    const foil = ctx.createLinearGradient(0, 0, width, height);
    foil.addColorStop(0, "#d6d3d1");
    foil.addColorStop(0.3, "#f5f5f4");
    foil.addColorStop(0.55, "#a8a29e");
    foil.addColorStop(0.8, "#e7e5e4");
    foil.addColorStop(1, "#a8a29e");
    ctx.fillStyle = foil;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "rgb(68 64 60 / 0.16)";
    for (let y = 8; y < height; y += 16) {
      for (let x = (y / 16) % 2 ? 8 : 0; x < width; x += 16) {
        ctx.fillRect(x, y, 2, 2);
      }
    }
    ctx.fillStyle = "#57534e";
    ctx.font = "800 22px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.fillText("SCRATCH HERE", width / 2, height / 2 + 4);
    setWon(false);
    setProgress(0);
  }, []);

  useEffect(() => {
    paint();
    const box = holder.current;
    if (!box) {
      return;
    }
    let first = true;
    const observer = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      paint();
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, [paint]);

  const measure = () => {
    const node = canvas.current;
    const ctx = node?.getContext("2d");
    if (!node || !ctx) {
      return;
    }
    const data = ctx.getImageData(0, 0, node.width, node.height).data;
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * 40) {
      total += 1;
      if (data[i] < 40) {
        clear += 1;
      }
    }
    const share = clear / total;
    setProgress(share);
    if (share > 0.5) {
      setWon(true);
    }
  };

  const scratch = (event: React.PointerEvent) => {
    const node = canvas.current;
    const ctx = node?.getContext("2d");
    if (!node || !ctx || !drawing.current || won) {
      return;
    }
    const rect = node.getBoundingClientRect();
    const ratio = node.width / rect.width;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 46 * ratio;
    const x = (event.clientX - rect.left) * ratio;
    const y = (event.clientY - rect.top) * ratio;
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#507dc95e,transparent_70%)] bg-[#1f2a44] px-4 py-14 text-[#fdf6e3] sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[760px]">
        <div className="mb-6 text-center">
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase opacity-70">Lucky ticket · N° 0412</p>
          <h2 className="mt-2 font-serif text-[clamp(2.25rem,1.4rem+4vw,4rem)] leading-none italic">Scratch to see.</h2>
        </div>

        <div className="relative mx-auto h-[19rem] w-full max-w-[640px] rotate-[-1.5deg] rounded-[26px] bg-[#fdf6e3] p-4 text-stone-900 shadow-[0_40px_60px_-30px_rgb(0_0_0/0.7)] sm:h-[22rem]">
          <div aria-hidden className="absolute top-1/2 -left-3 size-6 -translate-y-1/2 rounded-full bg-[#1f2a44]" />
          <div aria-hidden className="absolute top-1/2 -right-3 size-6 -translate-y-1/2 rounded-full bg-[#1f2a44]" />
          <div className="relative size-full overflow-hidden rounded-[16px] bg-[#f59e0b]" ref={holder}>
            {/* the prize */}
            <div className="absolute inset-0 flex items-center gap-5 p-6 sm:p-8">
              {image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="hidden size-28 shrink-0 rounded-full border-4 border-white object-cover sm:block" draggable={false} src={image} />
              ) : null}
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase">You won</p>
                <p className="mt-1 font-serif text-[clamp(2rem,1.2rem+4vw,3.5rem)] leading-[0.95] italic">A year of coffee.</p>
                <p className="mt-2 text-sm font-medium">One flat white a day, on us.</p>
              </div>
            </div>

            <AnimatePresence>
              {!won && (
                <motion.canvas
                  animate={{ opacity: 1 }}
                  aria-label="Scratch foil"
                  className="absolute inset-0 size-full cursor-crosshair touch-none"
                  exit={{ opacity: 0, scale: 1.04 }}
                  onPointerCancel={() => {
                    drawing.current = false;
                  }}
                  onPointerDown={(event) => {
                    event.currentTarget.setPointerCapture(event.pointerId);
                    drawing.current = true;
                    canvas.current?.getContext("2d")?.beginPath();
                    scratch(event);
                  }}
                  onPointerMove={scratch}
                  onPointerUp={() => {
                    drawing.current = false;
                    canvas.current?.getContext("2d")?.beginPath();
                    measure();
                  }}
                  ref={canvas}
                  transition={{ duration: 0.5 }}
                />
              )}
            </AnimatePresence>

            {won && !reduceMotion && (
              <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2">
                {CONFETTI.map((piece, index) => (
                  <motion.span
                    animate={{ opacity: [1, 1, 0], rotate: piece.spin, x: Math.cos(piece.angle) * piece.distance, y: Math.sin(piece.angle) * piece.distance + 40 }}
                    className="absolute block h-3 w-2 rounded-[2px]"
                    initial={{ opacity: 1, rotate: 0, x: 0, y: 0 }}
                    key={index}
                    style={{ background: piece.color }}
                    transition={{ duration: 1.3, ease: "easeOut" }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4 font-mono text-[11px] tracking-[0.2em] uppercase">
          <span className="opacity-70">{won ? "Claimed" : `${Math.round(progress * 100)}% scratched`}</span>
          <button className="cursor-pointer rounded-full border border-white/30 px-4 py-2 transition-transform active:scale-95" onClick={won ? paint : () => setWon(true)} type="button">
            {won ? "Try another" : "Reveal it"}
          </button>
        </div>
      </div>
    </section>
  );
}
