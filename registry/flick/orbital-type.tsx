"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef } from "react";
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from "react";

export type OrbitalRing = string | { accent?: boolean; speed?: number; text: string };

export interface OrbitalTypeProps {
  /** Colour for the far side of the globe and for rings marked `accent`. Any CSS colour. */
  accent?: string;
  /** Rings turn in opposite directions, like a gyroscope. Off keeps them turning together. */
  alternate?: boolean;
  /** Degrees per second the rings turn on their own. 0 holds them still until touched. */
  autoSpin?: number;
  className?: string;
  /** How tightly the rows pack. 1 is the default, higher squeezes in more rows. */
  density?: number;
  /** Faint meridians, so you can feel the sphere turning. */
  guides?: boolean;
  /** Text to wrap. The list repeats from pole to pole, so a single phrase covers the whole globe. */
  rings: OrbitalRing[];
  /** How far the axis leans, in degrees. */
  tilt?: number;
  /** "dark" is a solid dark sphere with white type and works on any page. "light" is clear glass with ink type. */
  tone?: "dark" | "light";
}

const FOCAL = 3.2; // camera distance in globe radii
const BASE_PITCH = 0.22;
const MAX_LAT = 1.3;
const FILL = 0.44; // globe radius as a share of the canvas width
const FOLLOW = [1, 1.18, 0.88, 1.32, 0.8, 1.1];

interface Glyph {
  angle: number;
  char: string;
  width: number;
}

interface RingState {
  accent: boolean;
  glyphs: Glyph[];
  lat: number;
  phase: number;
  scale: number;
  speed: number;
}

/** Turn any CSS colour (including oklch) into r, g, b by letting a 1px canvas parse it. */
const toRgb = (color: string): [number, number, number] => {
  const probe = document.createElement("canvas");
  probe.width = 1;
  probe.height = 1;
  const ctx = probe.getContext("2d", { willReadFrequently: true });
  if (!ctx) {
    return [20, 20, 20];
  }
  ctx.fillStyle = "#000";
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r, g, b];
};

const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * A turning globe wrapped in rings of text. Every letter sits on the sphere and is projected with
 * perspective, so it foreshortens, shrinks and mirrors on the far side. Drag to spin it, let go and it
 * coasts; each ring keeps its own pace so the whole thing behaves like a gyroscope.
 */
export const OrbitalType = ({ accent = "#2563eb", alternate = false, autoSpin = 14, className, density = 1, guides = true, rings, tilt = 18, tone = "dark" }: OrbitalTypeProps) => {
  const reduce = useReducedMotion() ?? false;
  const holder = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const inView = useInView(holder, { margin: "80px" });
  const state = useRef({
    dragging: false,
    guidePhase: 0,
    last: { t: 0, x: 0, y: 0 },
    pitch: BASE_PITCH,
    size: 0,
    velocity: 0,
    rings: [] as RingState[],
    rgb: [20, 20, 20] as [number, number, number],
    rgbKey: "",
  });
  const config = useRef({ accent, alternate, autoSpin: reduce ? 0 : autoSpin, density, guides, rings, tilt, tone });

  useEffect(() => {
    config.current = { accent, alternate, autoSpin: reduce ? 0 : autoSpin, density, guides, rings, tilt, tone };
  }, [accent, alternate, autoSpin, density, guides, reduce, rings, tilt, tone]);

  /* Lay every letter out around its ring. Repeats the text until it fills the circle exactly. */
  const layout = useCallback(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!(el && ctx) || !state.current.size) {
      return;
    }
    const R = state.current.size * FILL;
    const fs = Math.max(11, R * 0.118);
    const family = getComputedStyle(el).fontFamily;
    ctx.font = `700 ${fs}px ${family}`;
    const list = config.current.rings;
    const lineStep = (fs * 1.18) / R / config.current.density;
    const rows = Math.max(1, Math.floor((2 * MAX_LAT) / lineStep) + 1);
    const gap = rows > 1 ? (2 * MAX_LAT) / (rows - 1) : 0;

    const next: RingState[] = [];
    for (let index = 0; index < rows; index++) {
      const ring = list[index % list.length];
      const item = typeof ring === "string" ? { text: ring } : ring;
      const lat = rows > 1 ? MAX_LAT - index * gap : 0;
      const unit = `${item.text.toUpperCase()}  ·  `;
      // type shrinks a little toward the poles so the caps stay covered
      const scale = Math.min(1, Math.max(0.5, Math.cos(lat) * 1.25));
      const unitWidth = [...unit].reduce((sum, char) => sum + (ctx.measureText(char).width + fs * 0.05) * scale, 0);
      const circumference = 2 * Math.PI * R * Math.cos(lat);
      if (circumference < unitWidth * 0.8) {
        continue; // too close to the pole for this phrase to fit
      }
      const repeats = Math.max(1, Math.round(circumference / unitWidth));
      const stretch = circumference / (repeats * unitWidth);
      const glyphs: Glyph[] = [];
      let travelled = 0;
      for (let rep = 0; rep < repeats; rep++) {
        for (const char of unit) {
          const width = (ctx.measureText(char).width + fs * 0.05) * scale * stretch;
          glyphs.push({ angle: (travelled + width / 2) / (R * Math.cos(lat)), char, width });
          travelled += width;
        }
      }
      const previous = state.current.rings[next.length];
      const pace = 0.82 + ((index * 37) % 7) * 0.05;
      next.push({
        accent: Boolean(item.accent),
        glyphs,
        lat,
        phase: previous?.phase ?? index * 1.7,
        scale,
        speed: (item.speed ?? 1) * pace * (config.current.alternate && index % 2 ? -1 : 1),
      });
    }
    state.current.rings = next;
  }, []);

  /* Keep the canvas crisp and the layout in step with its size. */
  useEffect(() => {
    const el = canvas.current;
    const box = holder.current;
    if (!(el && box)) {
      return;
    }
    const resize = () => {
      const size = Math.round(box.clientWidth);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = size * dpr;
      el.height = size * dpr;
      el.style.height = `${size}px`;
      state.current.size = size;
      state.current.rgb = toRgb(getComputedStyle(el).color);
      layout();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(box);
    return () => observer.disconnect();
  }, [layout]);

  useEffect(() => {
    layout();
  }, [rings, density, alternate, layout]);

  /* The render loop. Only runs while the globe is on screen. */
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!(el && ctx && inView)) {
      return;
    }
    let raf = 0;
    let previous = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.04, (now - previous) / 1000);
      previous = now;
      const s = state.current;
      const { accent: accentColor, autoSpin: spin, guides: showGuides, tilt: lean, tone: look } = config.current;
      const night = look === "dark";
      const roll = (lean * Math.PI) / 180;
      const size = s.size;
      const dpr = el.width / size;
      const R = size * FILL;
      const F = FOCAL * R;
      const cx = size / 2;
      const cy = size / 2;
      const colour = getComputedStyle(el).color;
      if (colour !== s.rgbKey) {
        s.rgbKey = colour;
        s.rgb = toRgb(colour);
      }
      const [fr, fg, fb] = s.rgb;
      const ink = (alpha: number) => `rgba(${fr}, ${fg}, ${fb}, ${alpha})`;
      const auto = (spin * Math.PI) / 180;

      /* motion: coast after a flick, ease back to the resting tilt */
      if (!s.dragging) {
        s.velocity *= Math.exp(-1.5 * dt);
        s.pitch += (BASE_PITCH - s.pitch) * Math.min(1, dt * 0.6);
      }
      s.guidePhase += (auto * 0.5 + s.velocity) * dt;
      s.rings.forEach((ring, index) => {
        ring.phase += (auto * ring.speed + s.velocity * FOLLOW[index % FOLLOW.length]) * dt;
      });

      const cosP = Math.cos(s.pitch);
      const sinP = Math.sin(s.pitch);
      const cosR = Math.cos(roll);
      const sinR = Math.sin(roll);
      /** A point on the sphere, rotated by the pitch and run through the camera. */
      const project = (theta: number, lat: number) => {
        const r = R * Math.cos(lat);
        const x = r * Math.sin(theta);
        const y = R * Math.sin(lat);
        const z = r * Math.cos(theta);
        const y2 = y * cosP - z * sinP;
        const z2 = y * sinP + z * cosP;
        const k = F / (F - z2);
        // lean the axis clockwise on screen
        const rx = x * cosR + y2 * sinR;
        const ry = -x * sinR + y2 * cosR;
        return { k, x: cx + rx * k, y: cy - ry * k, z: z2 };
      };

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const family = getComputedStyle(el).fontFamily;
      const fs = Math.max(11, R * 0.118);
      ctx.font = `700 ${fs}px ${family}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const unit = fs * 0.5;

      const drawGlyphs = (front: boolean) => {
        for (const ring of s.rings) {
          const reach = unit / (R * Math.cos(ring.lat));
          for (const glyph of ring.glyphs) {
            if (glyph.char === " ") {
              continue;
            }
            const theta = ring.phase + glyph.angle;
            const c = project(theta, ring.lat);
            if (c.z >= 0 !== front) {
              continue;
            }
            const e = project(theta + reach, ring.lat);
            const n = project(theta, ring.lat + unit / R);
            const t = c.z / R;
            const alpha = t >= 0 ? 0.4 + 0.6 * smooth(0, 0.5, t) : 0.26 + 0.2 * (1 + t);
            const z = ring.scale / unit;
            ctx.setTransform((e.x - c.x) * z * dpr, (e.y - c.y) * z * dpr, -(n.x - c.x) * z * dpr, -(n.y - c.y) * z * dpr, c.x * dpr, c.y * dpr);
            ctx.globalAlpha = alpha;
            ctx.fillStyle = ring.accent || !front ? accentColor : night ? "#ffffff" : ink(1);
            ctx.fillText(glyph.char, 0, 0);
          }
        }
        ctx.globalAlpha = 1;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      /* back of the text, then the glass of the globe, then the front of the text */
      drawGlyphs(false);

      // with a camera in front of it, the sphere's outline is a touch wider than its radius
      const edge = (R * F) / Math.sqrt(F * F - R * R);
      const body = ctx.createRadialGradient(cx - edge * 0.35, cy - edge * 0.4, edge * 0.1, cx, cy, edge * 1.02);
      if (night) {
        body.addColorStop(0, "rgba(42, 51, 78, 0.92)");
        body.addColorStop(0.65, "rgba(9, 11, 18, 0.8)");
        body.addColorStop(1, "rgba(3, 4, 8, 0.88)");
      } else {
        body.addColorStop(0, ink(0.1));
        body.addColorStop(0.7, ink(0.025));
        body.addColorStop(0.92, ink(0.11));
        body.addColorStop(1, ink(0.035));
      }
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, edge, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = night ? "rgba(255, 255, 255, 0.12)" : ink(0.16);
      ctx.lineWidth = 1;
      ctx.stroke();

      if (showGuides) {
        ctx.lineWidth = 1;
        for (let m = 0; m < 6; m++) {
          const theta = s.guidePhase + (m * Math.PI) / 6;
          for (const side of [0, Math.PI]) {
            ctx.beginPath();
            let started = false;
            for (let i = 0; i <= 48; i++) {
              const lat = -Math.PI / 2 + (i / 48) * Math.PI;
              const p = project(theta + side, lat);
              if (p.z < -R * 0.02) {
                started = false;
                continue;
              }
              if (started) {
                ctx.lineTo(p.x, p.y);
              } else {
                ctx.moveTo(p.x, p.y);
                started = true;
              }
            }
            ctx.strokeStyle = night ? "rgba(255, 255, 255, 0.05)" : ink(0.11);
            ctx.stroke();
          }
        }
      }

      drawGlyphs(true);
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  /* Dragging: horizontal spins the rings, vertical tips the globe (mouse and pen). */
  const down = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    const s = state.current;
    s.dragging = true;
    s.velocity = 0;
    s.last = { t: performance.now(), x: event.clientX, y: event.clientY };
  };

  const move = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const s = state.current;
    if (!s.dragging) {
      return;
    }
    const now = performance.now();
    const dt = Math.max(1, now - s.last.t) / 1000;
    const R = s.size * FILL;
    const dTheta = (event.clientX - s.last.x) / (R * 0.9);
    for (const [index, ring] of s.rings.entries()) {
      ring.phase += dTheta * FOLLOW[index % FOLLOW.length];
    }
    s.guidePhase += dTheta;
    s.velocity = s.velocity * 0.6 + (dTheta / dt) * 0.4;
    if (event.pointerType !== "touch") {
      s.pitch = Math.max(-0.9, Math.min(1.1, s.pitch + (event.clientY - s.last.y) * 0.006));
    }
    s.last = { t: now, x: event.clientX, y: event.clientY };
  };

  const up = () => {
    const s = state.current;
    s.dragging = false;
    if (performance.now() - s.last.t > 90) {
      s.velocity = 0;
    }
    s.velocity = Math.max(-14, Math.min(14, s.velocity));
  };

  const key = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      state.current.velocity -= 2.4;
    } else if (event.key === "ArrowRight") {
      state.current.velocity += 2.4;
    }
  };

  return (
    <div
      aria-label="A globe wrapped in rings of text. Drag, or use the arrow keys, to spin it."
      aria-roledescription="spinning globe"
      className={`mx-auto w-full max-w-[34rem] outline-none ${className ?? ""}`}
      onKeyDown={key}
      ref={holder}
      role="group"
      tabIndex={0}
    >
      <span className="sr-only">{rings.map((ring) => (typeof ring === "string" ? ring : ring.text)).join(". ")}</span>
      <canvas
        aria-hidden
        className="block w-full cursor-grab touch-pan-y select-none drop-shadow-[0_28px_30px_rgb(0_0_0/0.22)] active:cursor-grabbing"
        onLostPointerCapture={up}
        onPointerCancel={up}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        ref={canvas}
      />
    </div>
  );
};
