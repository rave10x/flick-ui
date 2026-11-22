"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { ReactNode } from "react";

export interface StackLayer {
  /** What sits on the layer. Defaults to a small drawing. */
  content?: ReactNode;
  /** Hex colour for the layer's tint and label. */
  color?: string;
  name: string;
}

export interface LayerStackProps {
  className?: string;
  /** Bottom layer first. */
  layers?: StackLayer[];
}

/* ---------- default artwork ---------- */
const Dots = () => <div className="size-full" style={{ backgroundImage: "radial-gradient(currentColor 1.2px, transparent 1.6px)", backgroundSize: "16px 16px", opacity: 0.55 }} />;
const Wire = () => (
  <div className="grid size-full grid-cols-3 grid-rows-3 gap-2 p-5">
    {[0, 1, 2, 3, 4, 5].map((i) => <span className={`rounded-lg border-2 border-current ${i === 0 ? "col-span-2" : i === 3 ? "row-span-2" : ""}`} key={i} style={{ opacity: 0.7 }} />)}
  </div>
);
const Blocks = () => (
  <div className="relative size-full">
    <span className="absolute top-[14%] left-[10%] h-[24%] w-[46%] rounded-xl bg-current opacity-80" />
    <span className="absolute top-[14%] right-[10%] h-[24%] w-[26%] rounded-xl bg-current opacity-45" />
    <span className="absolute bottom-[14%] left-[10%] h-[34%] w-[30%] rounded-xl bg-current opacity-45" />
    <span className="absolute right-[10%] bottom-[14%] h-[34%] w-[46%] rounded-xl bg-current opacity-80" />
  </div>
);
const Type = () => (
  <div className="flex size-full flex-col justify-center gap-3 p-[12%]">
    <span className="h-5 w-3/4 rounded bg-current opacity-90" />
    {[100, 92, 80, 64].map((w) => <span className="h-2 rounded bg-current opacity-45" key={w} style={{ width: `${w}%` }} />)}
  </div>
);
const Motion = () => (
  <svg className="size-full p-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="5" viewBox="0 0 100 100">
    <path d="M12 80C28 80 24 22 46 22s12 56 42 56" opacity="0.8" />
    <circle cx="12" cy="80" fill="currentColor" r="5" />
    <circle cx="88" cy="78" fill="currentColor" r="5" />
  </svg>
);

const DEFAULT_LAYERS: StackLayer[] = [
  { color: "#38bdf8", content: <Dots />, name: "Backdrop" },
  { color: "#2dd4bf", content: <Wire />, name: "Layout" },
  { color: "#a3e635", content: <Blocks />, name: "Components" },
  { color: "#fbbf24", content: <Type />, name: "Type" },
  { color: "#fb923c", content: <Motion />, name: "Motion" },
];

const SPRING = { damping: 22, mass: 0.8, stiffness: 150, type: "spring" } as const;

/**
 * Translucent design layers stacked in isometric view. Hover to fan them apart, then use the layers
 * panel to spotlight one: it rises, the others fade, and you can read it on its own.
 */
export const LayerStack = ({ className, layers = DEFAULT_LAYERS }: LayerStackProps) => {
  const reduce = useReducedMotion() ?? false;
  const [hover, setHover] = useState(false);
  const [fanned, setFanned] = useState(false);
  const [peek, setPeek] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);

  const active = peek ?? pinned;
  const open = hover || fanned || active !== null;
  const gap = open ? 46 : 12;

  return (
    <div className={`mx-auto grid w-full max-w-3xl items-center gap-6 md:grid-cols-[minmax(0,1fr)_13.5rem] ${className ?? ""}`}>
      <div
        className="relative mx-auto aspect-square w-full max-w-[24rem] [perspective:2400px]"
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        <div className="absolute inset-[16%]" style={{ transform: "translateY(16%) rotateX(58deg) rotateZ(-42deg)", transformStyle: "preserve-3d" }}>
          {layers.map((layer, index) => {
            const color = layer.color ?? "#38bdf8";
            const isActive = active === index;
            const dim = active !== null && !isActive;
            return (
              <motion.div
                animate={{ opacity: dim ? 0.16 : 1, scale: isActive ? 1.04 : 1, z: index * gap + (isActive ? 30 : 0) }}
                className="absolute inset-0 rounded-3xl border-2 backdrop-blur-[1px]"
                initial={false}
                key={layer.name}
                style={{ backgroundColor: `${color}26`, borderColor: `${color}${isActive ? "ff" : "99"}`, boxShadow: isActive ? `0 0 0 1px ${color}, 0 0 40px -6px ${color}` : undefined, color }}
                transition={reduce ? { duration: 0 } : SPRING}
              >
                {layer.content}
                <span className="absolute bottom-3 left-4 font-mono text-[11px] font-semibold tracking-wide uppercase" style={{ opacity: open ? 1 : 0, transition: "opacity .3s" }}>
                  {layer.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-muted-foreground font-mono text-[11px] tracking-[0.16em] uppercase">Layers</p>
          <button
            aria-pressed={fanned}
            className="hover:bg-accent cursor-pointer rounded-md border px-2 py-1 text-xs font-medium transition-colors"
            onClick={() => setFanned((value) => !value)}
            type="button"
          >
            {fanned ? "Stack" : "Fan apart"}
          </button>
        </div>
        <ul className="bg-card divide-y overflow-hidden rounded-xl border" onPointerLeave={() => setPeek(null)}>
          {[...layers].map((layer, index) => ({ index, layer })).reverse().map(({ index, layer }) => (
            <li key={layer.name}>
              <button
                aria-pressed={pinned === index}
                className={`flex w-full cursor-pointer items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors outline-none focus-visible:bg-accent ${active === index ? "bg-accent" : "hover:bg-accent/60"}`}
                onBlur={() => setPeek(null)}
                onClick={() => setPinned((value) => (value === index ? null : index))}
                onFocus={() => setPeek(index)}
                onPointerEnter={() => setPeek(index)}
                type="button"
              >
                <span className="size-3 shrink-0 rounded-[4px]" style={{ background: layer.color ?? "#38bdf8" }} />
                <span className="flex-1 font-medium">{layer.name}</span>
                <span className="text-muted-foreground font-mono text-xs">{String(index + 1).padStart(2, "0")}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="text-muted-foreground mt-2 text-xs">Hover a layer to spotlight it. Click to hold it.</p>
      </div>
    </div>
  );
};
