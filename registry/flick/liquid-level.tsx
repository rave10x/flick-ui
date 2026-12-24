"use client";

import { useAnimationFrame, useReducedMotion, useSpring } from "motion/react";
import { useId, useRef } from "react";

import { cn } from "@/lib/utils";

export interface LiquidLevelProps {
  className?: string;
  label?: string;
  size?: number;
  /** 0 to 100. */
  value: number;
}

const STEP = 4;

const wave = (size: number, level: number, amplitude: number, waves: number, phase: number) => {
  const base = size * (1 - level);
  let d = `M 0 ${size} L 0 ${base}`;
  for (let x = 0; x <= size; x += STEP) {
    d += ` L ${x} ${base + amplitude * Math.sin((x / size) * Math.PI * 2 * waves + phase)}`;
  }
  return `${d} L ${size} ${size} Z`;
};

/** A circle that fills with sloshing liquid. */
export const LiquidLevel = ({
  className,
  label = "Storage",
  size = 160,
  value,
}: LiquidLevelProps) => {
  const id = useId().replace(/:/g, "");
  const back = useRef<SVGPathElement>(null);
  const front = useRef<SVGPathElement>(null);
  const clip = useRef<SVGPathElement>(null);
  const reduceMotion = useReducedMotion();
  const level = useSpring(Math.min(1, Math.max(0, value / 100)), {
    damping: 22,
    stiffness: 60,
  });
  level.set(Math.min(1, Math.max(0, value / 100)));

  useAnimationFrame((time) => {
    const current = level.get();
    const swing = reduceMotion ? 0 : Math.min(7, 2 + current * 8) * (1 - Math.abs(current - 0.5) * 0.4);
    const t = reduceMotion ? 0 : time / 700;
    back.current?.setAttribute("d", wave(size, current, swing, 1.6, t * 0.8 + 1));
    const frontPath = wave(size, current, swing * 0.8, 1.2, -t);
    front.current?.setAttribute("d", frontPath);
    clip.current?.setAttribute("d", frontPath);
  });

  const text = `${Math.round(value)}%`;

  return (
    <div
      aria-label={`${label}: ${text}`}
      className={cn("relative inline-block drop-shadow-[0_8px_10px_rgb(30_64_175/0.15)]", className)}
      role="img"
      style={{ height: size, width: size }}
    >
      <svg height={size} viewBox={`0 0 ${size} ${size}`} width={size}>
        <defs>
          <clipPath id={`${id}-circle`}>
            <circle cx={size / 2} cy={size / 2} r={size / 2 - 3} />
          </clipPath>
          <clipPath id={`${id}-liquid`}>
            <path ref={clip} />
          </clipPath>
        </defs>
        <circle
          className="fill-card stroke-border"
          cx={size / 2}
          cy={size / 2}
          r={size / 2 - 1.5}
          strokeWidth="3"
        />
        <g clipPath={`url(#${id}-circle)`}>
          <path className="fill-cyan-400/60" ref={back} />
          <path className="fill-blue-600" ref={front} />
        </g>
        <path
          d={`M ${size * .12} ${size * .43} Q ${size * .16} ${size * .22} ${size * .37} ${size * .14}`}
          fill="none" stroke="white" strokeOpacity=".6" strokeWidth={size * .035} strokeLinecap="round"
        />
        <text
          className="fill-foreground font-mono text-3xl font-medium"
          dominantBaseline="central"
          textAnchor="middle"
          x={size / 2}
          y={size / 2}
        >
          {text}
        </text>
        <g clipPath={`url(#${id}-circle)`}>
          <g clipPath={`url(#${id}-liquid)`}>
            <text
              className="font-mono text-3xl font-medium"
              dominantBaseline="central"
              fill="white"
              textAnchor="middle"
              x={size / 2}
              y={size / 2}
            >
              {text}
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};
