"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface ScratchCardProps {
  /** Radius of the scratch brush in pixels. */
  brush?: number;
  children: ReactNode;
  className?: string;
  onReveal?: () => void;
  /** Fraction (0 to 1) that must be cleared to reveal everything. */
  threshold?: number;
}

const SAMPLE_STEP = 12;

/** A foil you scratch away with the pointer to reveal what is underneath. */
export const ScratchCard = ({
  brush = 22,
  children,
  className,
  onReveal,
  threshold = 0.55,
}: ScratchCardProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const last = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      return;
    }
    const paint = () => {
      const dpr = window.devicePixelRatio || 1;
      const { clientHeight: h, clientWidth: w } = canvas;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      const foil = ctx.createLinearGradient(0, 0, w, h);
      foil.addColorStop(0, "#9aa7bd");
      foil.addColorStop(0.22, "#c3d8ff");
      foil.addColorStop(0.38, "#f9e6fb");
      foil.addColorStop(0.52, "#c0f4f4");
      foil.addColorStop(0.7, "#8b99b3");
      foil.addColorStop(1, "#c4cfe3");
      ctx.fillStyle = foil;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      for (let i = 0; i < 260; i += 1) {
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
      }
      ctx.fillStyle = "rgba(20,32,58,0.88)";
      ctx.font = "600 14px monospace";
      ctx.textAlign = "center";
      ctx.fillText("Scratch here", w / 2, h / 2 + 5);
    };
    paint();
    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const cleared = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      return 0;
    }
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * SAMPLE_STEP) {
      total += 1;
      if (data[i] < 20) {
        clear += 1;
      }
    }
    return clear / total;
  };

  const scratch = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !event.currentTarget.hasPointerCapture(event.pointerId)) {
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineWidth = brush * 2;
    ctx.beginPath();
    ctx.moveTo(last.current?.x ?? point.x, last.current?.y ?? point.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    last.current = point;
  };

  const finish = () => {
    last.current = null;
    if (!revealed && cleared() >= threshold) {
      setRevealed(true);
      onReveal?.();
    }
  };

  return (
    <div
      className={cn(
        "bg-card relative flex h-36 w-full max-w-xs items-center justify-center overflow-hidden rounded-2xl border shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]",
        className
      )}
    >
      <div className="text-center">{children}</div>
      <motion.canvas
        animate={{ opacity: revealed ? 0 : 1 }}
        aria-hidden="true"
        className={cn(
          "absolute inset-0 size-full cursor-crosshair touch-none",
          revealed && "pointer-events-none"
        )}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          last.current = null;
          scratch(event);
        }}
        onPointerMove={scratch}
        onPointerUp={finish}
        ref={canvasRef}
        transition={{ duration: 0.5 }}
      />
    </div>
  );
};
