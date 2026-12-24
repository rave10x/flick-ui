"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export interface DraftingCanvasProps extends ComponentProps<"div"> {
  /** Accent color for active intersection ticks and measurement lines. */
  accentColor?: string;
  /** Grid cell size in CSS pixels. */
  cellSize?: number;
  /** Base hairline color. */
  lineColor?: string;
  /** Allow click-and-drag to draw a live architectural dimension line. */
  measurable?: boolean;
  /** Radius in pixels around the pointer that illuminates ticks. */
  spotlightRadius?: number;
}

interface MeasureState {
  active: boolean;
  alpha: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/**
 * Interactive architectural drafting grid on canvas.
 * Pauses off-screen, caps DPR, and supports optional click-and-drag distance measurement.
 */
export const DraftingCanvas = ({
  accentColor = "#1f5fff",
  cellSize = 40,
  children,
  className,
  lineColor = "rgba(148, 163, 184, 0.16)",
  measurable = true,
  spotlightRadius = 180,
  ...props
}: DraftingCanvasProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = true;
    let rafId = 0;

    const pointer = { active: false, x: -9999, y: -9999 };
    const measure: MeasureState = { active: false, alpha: 0, x1: 0, x2: 0, y1: 0, y2: 0 };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      draw();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Base hairlines
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += cellSize) {
        const px = Math.floor(x) + 0.5;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, height);
      }
      for (let y = 0; y <= height; y += cellSize) {
        const py = Math.floor(y) + 0.5;
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
      }
      ctx.stroke();

      // Registration marks at major grid intersections.
      ctx.beginPath();
      for (let x = cellSize; x < width; x += cellSize * 4) {
        for (let y = cellSize; y < height; y += cellSize * 4) {
          ctx.moveTo(x - 4, y + .5);
          ctx.lineTo(x + 4, y + .5);
          ctx.moveTo(x + .5, y - 4);
          ctx.lineTo(x + .5, y + 4);
        }
      }
      ctx.stroke();

      // Pointer-reactive intersection crosshairs
      if (pointer.active && !reducedMotion) {
        const startX = Math.max(0, Math.floor((pointer.x - spotlightRadius) / cellSize) * cellSize);
        const endX = Math.min(width, Math.ceil((pointer.x + spotlightRadius) / cellSize) * cellSize);
        const startY = Math.max(0, Math.floor((pointer.y - spotlightRadius) / cellSize) * cellSize);
        const endY = Math.min(height, Math.ceil((pointer.y + spotlightRadius) / cellSize) * cellSize);

        for (let x = startX; x <= endX; x += cellSize) {
          for (let y = startY; y <= endY; y += cellSize) {
            const dist = Math.hypot(x - pointer.x, y - pointer.y);
            if (dist > spotlightRadius) continue;
            const t = 1 - dist / spotlightRadius;
            ctx.save();
            ctx.globalAlpha = t * t * 0.85;
            ctx.strokeStyle = accentColor;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(x - 3.5, y);
            ctx.lineTo(x + 3.5, y);
            ctx.moveTo(x, y - 3.5);
            ctx.lineTo(x, y + 3.5);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // Live measurement callout
      if (measurable && measure.alpha > 0.01) {
        const dx = measure.x2 - measure.x1;
        const dy = measure.y2 - measure.y1;
        const dist = Math.round(Math.hypot(dx, dy));
        if (dist > 6) {
          const angle = Math.round((Math.atan2(dy, dx) * 180) / Math.PI);
          ctx.save();
          ctx.globalAlpha = measure.alpha;
          ctx.strokeStyle = accentColor;
          ctx.fillStyle = accentColor;
          ctx.lineWidth = 1.25;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(measure.x1, measure.y1);
          ctx.lineTo(measure.x2, measure.y2);
          ctx.stroke();
          ctx.setLineDash([]);

          for (const [px, py] of [
            [measure.x1, measure.y1],
            [measure.x2, measure.y2],
          ]) {
            ctx.beginPath();
            ctx.arc(px, py, 3, 0, Math.PI * 2);
            ctx.fill();
          }

          const mx = (measure.x1 + measure.x2) / 2;
          const my = (measure.y1 + measure.y2) / 2 - 10;
          const label = `${dist}px · ${angle}°`;
          ctx.font = "600 11px ui-monospace, SFMono-Regular, Menlo, monospace";
          const metrics = ctx.measureText(label);
          const padX = 6;
          const boxW = metrics.width + padX * 2;
          ctx.fillStyle = "rgba(10, 15, 28, 0.88)";
          ctx.beginPath();
          ctx.roundRect(mx - boxW / 2, my - 11, boxW, 18, 4);
          ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(label, mx, my - 2);
          ctx.restore();
        }
      }
    };

    const tick = () => {
      if (!visible) {
        rafId = 0;
        return;
      }
      if (!measure.active && measure.alpha > 0) {
        measure.alpha = Math.max(0, measure.alpha - 0.035);
      }
      draw();
      if (pointer.active || measure.alpha > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const schedule = () => {
      if (!rafId && visible && !reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      if (measure.active) {
        measure.x2 = pointer.x;
        measure.y2 = pointer.y;
      }
      schedule();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      measure.active = false;
      schedule();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!measurable || reducedMotion || e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (target && target.closest("button, a, input, select, textarea")) return;
      const rect = container.getBoundingClientRect();
      measure.x1 = e.clientX - rect.left;
      measure.y1 = e.clientY - rect.top;
      measure.x2 = measure.x1;
      measure.y2 = measure.y1;
      measure.active = true;
      measure.alpha = 1;
      schedule();
    };

    const onPointerUp = () => {
      measure.active = false;
      schedule();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) schedule();
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    resize();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [accentColor, cellSize, lineColor, measurable, spotlightRadius]);

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      ref={containerRef}
      {...props}
    >
      <canvas
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        ref={canvasRef}
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
};
