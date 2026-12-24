"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { ReactNode } from "react";

export interface StackLayer {
  /** What sits on the layer (rendered over/instead of image). */
  content?: ReactNode;
  /** Optional photo or artwork URL for the layer surface. */
  image?: string;
  /** Hex colour for the layer's accent border, glow, and indicator. */
  color?: string;
  /** Short subtitle shown in the layers panel. */
  meta?: string;
  name: string;
}

export interface LayerStackProps {
  className?: string;
  /** Bottom layer first. */
  layers?: StackLayer[];
}

const DEFAULT_LAYERS: StackLayer[] = [
  {
    color: "#38bdf8",
    image: "/404/portal-dark.jpg",
    meta: "Atmosphere",
    name: "Void Portal",
  },
  {
    color: "#60a5fa",
    image: "/demo/coworking-hero.jpg",
    meta: "Architecture",
    name: "Studio Space",
  },
  {
    color: "#818cf8",
    image: "/hero/stack-03.jpg",
    meta: "Refraction",
    name: "Prism Wave",
  },
  {
    color: "#34d399",
    image: "/hero/stack-02.jpg",
    meta: "Hardware",
    name: "Kinetic Ring",
  },
  {
    color: "#2563eb",
    image: "/hero/stack-01.jpg",
    meta: "Optics",
    name: "Obsidian Lens",
  },
];

const SPRING = { damping: 22, mass: 0.8, stiffness: 150, type: "spring" } as const;

/**
 * Isometric 3D image & design layer stack.
 * Hover to fan layers apart, or click any layer in 3D or the panel to spotlight it.
 */
export const LayerStack = ({ className, layers = DEFAULT_LAYERS }: LayerStackProps) => {
  const reduce = useReducedMotion() ?? false;
  const [hover, setHover] = useState(false);
  const [fanned, setFanned] = useState(false);
  const [peek, setPeek] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);

  const active = peek ?? pinned;
  const open = hover || fanned || active !== null;
  const gap = open ? 48 : 13;

  return (
    <div
      className={`mx-auto grid w-full max-w-3xl items-center gap-6 md:grid-cols-[minmax(0,1fr)_14.5rem] ${className ?? ""}`}
    >
      <div
        className="relative mx-auto aspect-square w-full max-w-[24rem] [perspective:2400px]"
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        <div
          className="absolute inset-[16%]"
          style={{
            transform: "translateY(16%) rotateX(58deg) rotateZ(-42deg)",
            transformStyle: "preserve-3d",
          }}
        >
          {layers.map((layer, index) => {
            const color = layer.color ?? "#38bdf8";
            const isActive = active === index;
            const dim = active !== null && !isActive;

            return (
              <motion.div
                animate={{
                  opacity: dim ? 0.18 : 1,
                  scale: isActive ? 1.05 : 1,
                  z: index * gap + (isActive ? 34 : 0),
                }}
                className="bg-card absolute inset-0 cursor-pointer overflow-hidden rounded-3xl border-[3px] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.55)]"
                initial={false}
                key={layer.name}
                onClick={() => setPinned((value) => (value === index ? null : index))}
                style={{
                  borderColor: isActive ? color : `${color}77`,
                  boxShadow: isActive
                    ? `0 0 0 1px ${color}, 0 24px 48px -12px ${color}88`
                    : undefined,
                }}
                transition={reduce ? { duration: 0 } : SPRING}
              >
                {layer.image && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    alt={layer.name}
                    className="size-full object-cover"
                    draggable={false}
                    src={layer.image}
                  />
                )}

                {layer.content && (
                  <div className="relative z-10 size-full" style={{ color }}>
                    {layer.content}
                  </div>
                )}

                {/* Subtle glass specular sheen + bottom label scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-white/10"
                />

                <div
                  className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between font-mono text-[11px] font-semibold tracking-wide text-white uppercase"
                  style={{ opacity: open ? 1 : 0, transition: "opacity .25s" }}
                >
                  <span className="truncate">{layer.name}</span>
                  <span className="text-white/75">{String(index + 1).padStart(2, "0")}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-muted-foreground font-mono text-[11px] tracking-[0.16em] uppercase">
            Layers
          </p>
          <button
            aria-pressed={fanned}
            className="hover:bg-accent cursor-pointer rounded-md border px-2 py-1 text-xs font-medium transition-colors"
            onClick={() => setFanned((value) => !value)}
            type="button"
          >
            {fanned ? "Stack" : "Fan apart"}
          </button>
        </div>

        <ul
          className="bg-card divide-y overflow-hidden rounded-2xl border shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]"
          onPointerLeave={() => setPeek(null)}
        >
          {[...layers]
            .map((layer, index) => ({ index, layer }))
            .reverse()
            .map(({ index, layer }) => (
              <li key={layer.name}>
                <button
                  aria-pressed={pinned === index}
                  className={`flex w-full cursor-pointer items-center gap-3 px-3 py-2 text-left text-sm transition-colors outline-none focus-visible:bg-accent ${active === index ? "bg-accent" : "hover:bg-accent/60"}`}
                  onBlur={() => setPeek(null)}
                  onClick={() => setPinned((value) => (value === index ? null : index))}
                  onFocus={() => setPeek(index)}
                  onPointerEnter={() => setPeek(index)}
                  type="button"
                >
                  {layer.image ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      alt=""
                      className="size-7 shrink-0 rounded-md border object-cover"
                      src={layer.image}
                    />
                  ) : (
                    <span
                      className="size-3 shrink-0 rounded-[4px]"
                      style={{ background: layer.color ?? "#38bdf8" }}
                    />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{layer.name}</span>
                    {layer.meta && (
                      <span className="text-muted-foreground block truncate font-mono text-[10px]">
                        {layer.meta}
                      </span>
                    )}
                  </span>
                  <span className="text-muted-foreground font-mono text-xs">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
              </li>
            ))}
        </ul>
        <p className="text-muted-foreground mt-2 text-xs">
          Hover or tap a layer in 3D or the list to spotlight it.
        </p>
      </div>
    </div>
  );
};
