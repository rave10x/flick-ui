"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export interface GlyphLotteryProps {
  className?: string;
  /** Milliseconds between one draw and the next. */
  drawMs?: number;
  /** Show the Draw / Draw again button under the machine. */
  button?: boolean;
  onComplete?: () => void;
  /** The word to draw. Spaces are skipped, up to 10 characters. */
  text: string;
  /** "view" draws when it scrolls into view. "click" waits for the button. */
  trigger?: "click" | "view";
}

/* ---------- geometry, in stage pixels ---------- */
const GLOBE = 250;
const R = GLOBE / 2;
const RB = 18; // ball radius
const WALL = R - 7; // how far a ball centre can travel from the middle
const PITCH = 46;
const CHUTE = 30;
const TRAY = 64;
const CY = R + 4;
const RAIL_Y = CY + R + CHUTE;
const TRAY_Y = RAIL_Y + 26;
const STAGE_H = TRAY_Y + RB + 18;

const HUES = [250, 215, 180, 150, 105, 75, 50];
const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

type State = "globe" | "out" | "rack";

interface Ball {
  el: HTMLDivElement | null;
  glyph: string;
  glyphEl: HTMLSpanElement | null;
  hue: number;
  id: number;
  rot: number;
  state: State;
  used: boolean;
  vx: number;
  vy: number;
  x: number;
  y: number;
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const ballBackground = (hue: number) =>
  `radial-gradient(circle at 32% 26%, oklch(0.9 0.07 ${hue}) 0 9%, oklch(0.64 0.15 ${hue}) 46%, oklch(0.44 0.12 ${hue}) 100%)`;

const place = (ball: Ball, scale = 1) => {
  if (ball.el) {
    ball.el.style.transform = `translate(${ball.x - RB}px, ${ball.y - RB}px) scale(${scale})`;
  }
  if (ball.glyphEl) {
    ball.glyphEl.style.transform = `rotate(${ball.rot}rad)`;
  }
};

/**
 * A lottery machine for words. Letter balls tumble in a glass globe, then one by one they are drawn,
 * roll down the chute and drop into the rack until your word is spelled out.
 */
export const GlyphLottery = ({ button = true, className, drawMs = 420, onComplete, text, trigger = "view" }: GlyphLotteryProps) => {
  const reduce = useReducedMotion() ?? false;
  const wrap = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const inView = useInView(holder, { margin: "-60px" });
  const started = useRef(false);
  const drawRef = useRef<() => void>(() => {});
  const run = useRef(0);
  const balls = useRef<Ball[]>([]);

  const glyphs = useMemo(() => [...text.toUpperCase()].filter((char) => char.trim()).slice(0, 10), [text]);
  const stageW = Math.max(GLOBE + 24, glyphs.length * PITCH + 36);

  const [phase, setPhase] = useState<"done" | "drawing" | "idle">("idle");
  const [filled, setFilled] = useState<boolean[]>([]);
  const [scale, setScale] = useState(1);
  const [model, setModel] = useState<{ glyph: string; hue: number; id: number }[]>([]);

  const slotX = useCallback((index: number) => stageW / 2 + (index - (glyphs.length - 1) / 2) * PITCH, [stageW, glyphs.length]);

  /* Build the balls: every letter of the word plus decoys. Fresh for each word and each redraw. */
  const reset = useCallback(() => {
    run.current += 1;
    started.current = false;
    const decoys = Math.max(7, 15 - glyphs.length);
    const list = [...glyphs, ...Array.from({ length: decoys }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)])];
    const next: Ball[] = list.map((glyph, id) => {
      const angle = rand(0, Math.PI * 2);
      const radius = Math.sqrt(Math.random()) * (WALL - RB);
      return {
        el: null,
        glyph,
        glyphEl: null,
        hue: HUES[id % HUES.length],
        id,
        rot: rand(0, 6),
        state: "globe" as State,
        used: false,
        vx: rand(-120, 120),
        vy: rand(-120, 40),
        x: stageW / 2 + Math.cos(angle) * radius,
        y: CY + Math.sin(angle) * radius * 0.8 + 18,
      };
    });
    balls.current = next;
    setModel(list.map((glyph, id) => ({ glyph, hue: HUES[id % HUES.length], id })));
    setFilled(glyphs.map(() => false));
    setPhase("idle");
  }, [glyphs, stageW]);

  /* Remember to rebuild whenever the word changes. */
  useEffect(() => {
    const id = requestAnimationFrame(reset);
    return () => cancelAnimationFrame(id);
  }, [reset]);

  /* Shrink the whole machine on narrow screens. */
  useEffect(() => {
    const el = wrap.current;
    if (!el) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / stageW)));
    observer.observe(el);
    return () => observer.disconnect();
  }, [stageW]);

  /* The physics: gravity, an air jet that keeps stirring the balls, walls and ball-to-ball bounces. */
  useEffect(() => {
    if (reduce || !inView) {
      return;
    }
    let raf = 0;
    let last = performance.now();
    let jet = 0.3;

    const step = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      const inside = balls.current.filter((ball) => ball.state === "globe");

      jet -= dt;
      if (jet <= 0 && inside.length) {
        jet = rand(0.28, 0.6);
        const pick = inside[Math.floor(Math.random() * inside.length)];
        pick.vy = -rand(480, 760);
        pick.vx += rand(-260, 260);
      }

      for (const ball of inside) {
        ball.vy += 780 * dt;
        ball.vx *= 1 - 0.25 * dt;
        ball.x += ball.vx * dt;
        ball.y += ball.vy * dt;
        const dx = ball.x - stageW / 2;
        const dy = ball.y - CY;
        const dist = Math.hypot(dx, dy);
        const limit = WALL - RB;
        if (dist > limit) {
          const nx = dx / dist;
          const ny = dy / dist;
          ball.x = stageW / 2 + nx * limit;
          ball.y = CY + ny * limit;
          const vn = ball.vx * nx + ball.vy * ny;
          if (vn > 0) {
            ball.vx -= 1.7 * vn * nx;
            ball.vy -= 1.7 * vn * ny;
          }
        }
      }

      for (let a = 0; a < inside.length; a++) {
        for (let b = a + 1; b < inside.length; b++) {
          const p = inside[a];
          const q = inside[b];
          const dx = q.x - p.x;
          const dy = q.y - p.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          if (dist < RB * 2) {
            const nx = dx / dist;
            const ny = dy / dist;
            const push = (RB * 2 - dist) / 2;
            p.x -= nx * push;
            p.y -= ny * push;
            q.x += nx * push;
            q.y += ny * push;
            const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
            if (rel < 0) {
              p.vx += nx * rel * 0.95;
              p.vy += ny * rel * 0.95;
              q.vx -= nx * rel * 0.95;
              q.vy -= ny * rel * 0.95;
            }
          }
        }
      }

      for (const ball of inside) {
        ball.vx = Math.max(-900, Math.min(900, ball.vx));
        ball.vy = Math.max(-1100, Math.min(900, ball.vy));
        ball.rot += (ball.vx / RB) * dt;
        place(ball);
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reduce, inView, stageW, model]);

  /* Draw one ball: out of the globe, down the chute, along the rail and into its slot. */
  const drawBall = useCallback(
    async (ball: Ball, slot: number, id: number) => {
      ball.state = "out";
      const x0 = ball.x;
      const y0 = ball.y;
      const mouthY = CY + R - 2;
      const alive = () => run.current === id;

      await animate(0, 1, {
        duration: 0.45,
        ease: [0.45, 0, 0.2, 1],
        onUpdate: (p) => {
          ball.x = x0 + (stageW / 2 - x0) * p;
          ball.y = y0 + (mouthY - y0) * p;
          ball.rot += 0.12;
          place(ball, 1 + 0.18 * Math.sin(p * Math.PI));
        },
      });
      if (!alive()) {
        return;
      }

      await animate(mouthY, RAIL_Y, {
        damping: 15,
        onUpdate: (y) => {
          ball.y = y;
          place(ball);
        },
        restDelta: 0.6,
        restSpeed: 8,
        stiffness: 380,
        type: "spring",
      });
      if (!alive()) {
        return;
      }

      const from = ball.x;
      const to = slotX(slot);
      await animate(0, 1, {
        duration: 0.22 + Math.abs(to - from) / 800,
        ease: [0.3, 0.1, 0.4, 1],
        onUpdate: (p) => {
          ball.x = from + (to - from) * p;
          ball.rot = (ball.x - from) / RB;
          place(ball);
        },
      });
      if (!alive()) {
        return;
      }

      // turn the letter upright by the shortest way as the ball settles
      const tilt = ((((ball.rot + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
      await animate(RAIL_Y, TRAY_Y, {
        damping: 18,
        onUpdate: (y) => {
          ball.y = y;
          ball.rot = tilt * (1 - Math.min(1, (y - RAIL_Y) / (TRAY_Y - RAIL_Y)));
          place(ball);
        },
        restDelta: 0.6,
        restSpeed: 8,
        stiffness: 480,
        type: "spring",
      });
      ball.state = "rack";
      setFilled((current) => current.map((value, i) => value || i === slot));
    },
    [slotX, stageW],
  );

  const draw = useCallback(async () => {
    if (!balls.current.length) {
      return;
    }
    const id = ++run.current;
    setPhase("drawing");
    setFilled(glyphs.map(() => false));
    for (const [index, glyph] of glyphs.entries()) {
      const ball = balls.current.find((item) => item.state === "globe" && !item.used && item.glyph === glyph);
      if (!ball) {
        continue;
      }
      ball.used = true;
      await drawBall(ball, index, id);
      if (run.current !== id) {
        return;
      }
      await wait(drawMs);
      if (run.current !== id) {
        return;
      }
    }
    // a small celebration hop along the finished word
    await Promise.all(
      balls.current
        .filter((ball) => ball.state === "rack")
        .map(
          (ball, order) =>
            new Promise<void>((resolve) =>
              setTimeout(() => {
                void animate(0, 1, {
                  duration: 0.5,
                  ease: "easeOut",
                  onUpdate: (p) => {
                    ball.y = TRAY_Y - Math.sin(p * Math.PI) * 9;
                    place(ball);
                  },
                }).then(() => resolve());
              }, order * 70),
            ),
        ),
    );
    if (run.current === id) {
      setPhase("done");
      onComplete?.();
    }
  }, [drawBall, drawMs, glyphs, onComplete]);

  /* Put every ball straight into the rack for people who asked for less motion. */
  useEffect(() => {
    if (!reduce || !model.length) {
      return;
    }
    const id = requestAnimationFrame(() => {
      const taken = new Set<number>();
      glyphs.forEach((glyph, index) => {
        const ball = balls.current.find((item) => item.glyph === glyph && !taken.has(item.id));
        if (ball) {
          taken.add(ball.id);
          ball.state = "rack";
          ball.x = slotX(index);
          ball.y = TRAY_Y;
          place(ball);
        }
      });
      for (const ball of balls.current) {
        if (!taken.has(ball.id)) {
          ball.x = stageW / 2 + rand(-60, 60);
          ball.y = CY + rand(10, 70);
          place(ball);
        }
      }
      setFilled(glyphs.map(() => true));
      setPhase("done");
    });
    return () => cancelAnimationFrame(id);
  }, [reduce, model, glyphs, slotX, stageW]);

  useEffect(() => {
    drawRef.current = () => void draw();
  }, [draw]);

  /* Start on scroll for trigger="view". */
  useEffect(() => {
    if (trigger !== "view" || !inView || started.current || reduce || !model.length) {
      return;
    }
    const timer = setTimeout(() => {
      started.current = true;
      drawRef.current();
    }, 900);
    return () => clearTimeout(timer);
  }, [trigger, inView, reduce, model]);

  useEffect(
    () => () => {
      run.current += 1;
    },
    [],
  );

  const again = () => {
    reset();
    requestAnimationFrame(() => void draw());
  };

  return (
    <div className={`flex w-full flex-col items-center gap-5 ${className ?? ""}`} ref={holder}>
      <span aria-live="polite" className="sr-only">
        {phase === "done" ? `Drawn: ${glyphs.join("")}` : "Drawing letters"}
      </span>
      <div className="w-full" ref={wrap} style={{ height: STAGE_H * scale }}>
        <div aria-hidden className="relative mx-auto" style={{ height: STAGE_H, transform: `scale(${scale})`, transformOrigin: "top center", width: stageW }}>
          {/* globe */}
          <div
            className="absolute rounded-full border-2 shadow-[inset_0_3px_4px_#fff6,inset_0_-18px_40px_-20px_rgb(0_0_0/0.18),0_30px_50px_-34px_rgb(0_0_0/0.4)]"
            style={{
              background: "radial-gradient(circle at 30% 22%, color-mix(in oklab, var(--background) 70%, white) 0, color-mix(in oklab, var(--muted) 60%, var(--background)) 72%)",
              height: GLOBE,
              left: stageW / 2 - R,
              top: CY - R,
              width: GLOBE,
            }}
          />
          <div className="border-foreground/10 pointer-events-none absolute rounded-full border border-dashed" style={{ height: GLOBE - 26, left: stageW / 2 - R + 13, top: CY - R + 13, width: GLOBE - 26 }} />

          {/* chute */}
          <div className="bg-muted border-border absolute rounded-b-2xl border-x-2" style={{ height: CHUTE + 6, left: stageW / 2 - 24, top: CY + R - 6, width: 48 }} />

          {/* rack */}
          <div
            className="bg-muted border-border absolute rounded-3xl border shadow-[inset_0_6px_14px_-8px_rgb(0_0_0/0.25)]"
            style={{ height: TRAY, left: stageW / 2 - (glyphs.length * PITCH + 20) / 2, top: TRAY_Y - TRAY / 2 + 2, width: glyphs.length * PITCH + 20 }}
          />
          {glyphs.map((glyph, index) => (
            <span
              className={`absolute rounded-full border transition-colors duration-300 ${filled[index] ? "border-primary/50 bg-primary/10" : "border-foreground/15 bg-background/60"}`}
              key={`${glyph}-${index}`}
              style={{ height: RB * 2 + 4, left: slotX(index) - RB - 2, top: TRAY_Y - RB - 2, width: RB * 2 + 4 }}
            />
          ))}

          {/* balls */}
          {model.map((item) => (
            <div
              className="absolute top-0 left-0 grid place-items-center rounded-full will-change-transform"
              key={item.id}
              ref={(el) => {
                const ball = balls.current[item.id];
                if (ball) {
                  ball.el = el;
                  if (el) {
                    place(ball);
                  }
                }
              }}
              style={{
                background: ballBackground(item.hue),
                boxShadow: "inset -3px -4px 6px rgb(0 0 0 / 0.22), 0 2px 4px rgb(0 0 0 / 0.25)",
                height: RB * 2,
                width: RB * 2,
                zIndex: 5,
              }}
            >
              <span
                className="font-mono text-[15px] leading-none font-bold text-white [text-shadow:0_1px_1px_rgb(0_0_0/0.35)]"
                ref={(el) => {
                  const ball = balls.current[item.id];
                  if (ball) {
                    ball.glyphEl = el;
                  }
                }}
              >
                {item.glyph}
              </span>
            </div>
          ))}
        </div>
      </div>

      {button && (
        <button
          className="bg-card hover:bg-accent h-10 cursor-pointer rounded-full border px-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_3px_rgb(0_0_0/0.06),0_2px_3px_rgb(15_23_42/0.09)] text-sm font-medium transition-colors disabled:cursor-default disabled:opacity-50"
          disabled={phase === "drawing"}
          onClick={phase === "done" ? again : () => void draw()}
          type="button"
        >
          {phase === "done" ? "Draw again" : phase === "drawing" ? "Drawing…" : "Draw"}
        </button>
      )}
    </div>
  );
};
