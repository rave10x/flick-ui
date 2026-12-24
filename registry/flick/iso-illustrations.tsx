"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export type IsoEmptyName = "empty-inbox" | "no-results" | "no-connection";
export type IsoProductName = "cloud-deploy" | "security-vault" | "analytics-pulse";
export type IsoStatusName = "workspace-ready" | "ai-processing" | "404-void";
export type IsoIllustrationName = IsoEmptyName | IsoProductName | IsoStatusName;

export type IsoSetId = "empty" | "product" | "status";

export interface IsoIllustrationProps {
  /** Which isometric illustration to render. */
  name: IsoIllustrationName;
  /** Optional accent color override. */
  accent?: string;
  className?: string;
}

export interface IsoIllustrationItem {
  name: IsoIllustrationName;
  set: IsoSetId;
  title: string;
  caption: string;
}

export const ISO_SETS: { id: IsoSetId; label: string; description: string }[] = [
  {
    description: "Drop-in scenes for zero-data states, cleared queues, and offline screens.",
    id: "empty",
    label: "Empty States",
  },
  {
    description: "Feature-section visuals for infrastructure, security, and telemetry.",
    id: "product",
    label: "Product Pages",
  },
  {
    description: "Animated scenes for setup completion, AI synthesis, and 404 routes.",
    id: "status",
    label: "Onboarding & Status",
  },
];

export const ISO_ILLUSTRATIONS: IsoIllustrationItem[] = [
  {
    caption: "Inbox zero / cleared queue",
    name: "empty-inbox",
    set: "empty",
    title: "Empty Inbox",
  },
  {
    caption: "Search or filter returned nothing",
    name: "no-results",
    set: "empty",
    title: "No Results",
  },
  {
    caption: "Offline or sync paused",
    name: "no-connection",
    set: "empty",
    title: "Disconnected",
  },
  {
    caption: "Edge nodes & zero-downtime rollout",
    name: "cloud-deploy",
    set: "product",
    title: "Cloud Deploy",
  },
  {
    caption: "Encrypted vault & access control",
    name: "security-vault",
    set: "product",
    title: "Security Vault",
  },
  {
    caption: "Real-time metrics & telemetry",
    name: "analytics-pulse",
    set: "product",
    title: "Analytics Pulse",
  },
  {
    caption: "Environment provisioned & live",
    name: "workspace-ready",
    set: "status",
    title: "Workspace Ready",
  },
  {
    caption: "Model inference & synthesis",
    name: "ai-processing",
    set: "status",
    title: "AI Processing",
  },
  {
    caption: "Unmapped route / missing page",
    name: "404-void",
    set: "status",
    title: "404 Void",
  },
];

/**
 * Animated isometric SVG illustrations for empty states, product pages, and status screens.
 * Crisp 30-degree axonometric geometry with continuous Motion loops and reduced-motion support.
 */
export const IsoIllustration = ({
  accent = "#2563eb",
  className,
  name,
}: IsoIllustrationProps) => {
  const reduce = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      className={cn("h-40 w-48 select-none overflow-visible", className)}
      fill="none"
      viewBox="0 0 200 160"
    >
      <defs>
        <radialGradient cx="50%" cy="55%" id={`glow-${name}`} r="50%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Base isometric shadow & plate */}
      <ellipse cx="100" cy="126" fill={`url(#glow-${name})`} rx="68" ry="25" />
      <path
        className="stroke-foreground/15 fill-card"
        d="M100 84 L162 114 L100 144 L38 114 Z"
        strokeWidth="1.2"
      />

      {name === "empty-inbox" && (
        <g>
          <path
            className="fill-muted stroke-foreground/20"
            d="M100 72 L144 93 L100 114 L56 93 Z"
            strokeWidth="1.2"
          />
          <path
            className="fill-card stroke-foreground/20"
            d="M56 93 L100 114 L100 128 L56 107 Z"
            strokeWidth="1.2"
          />
          <path
            className="fill-muted/80 stroke-foreground/20"
            d="M144 93 L100 114 L100 128 L144 107 Z"
            strokeWidth="1.2"
          />
          {/* Ascending spark dots */}
          {[86, 100, 114].map((cx, i) => (
            <motion.circle
              animate={reduce ? undefined : { opacity: [0, 0.9, 0], y: [4, -14, -24] }}
              cx={cx}
              cy={88}
              fill={accent}
              key={cx}
              r="2"
              transition={{ delay: i * 0.45, duration: 2.2, repeat: Infinity }}
            />
          ))}
          <motion.g
            animate={reduce ? undefined : { rotate: [-2, 2, -2], y: [-4, 4, -4] }}
            style={{ originX: "100px", originY: "50px" }}
            transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
          >
            <path d="M100 28 L134 52 L100 66 L74 50 Z" fill={accent} fillOpacity="0.92" />
            <path d="M100 28 L100 66 L87 58 Z" fill="#ffffff" fillOpacity="0.3" />
          </motion.g>
        </g>
      )}

      {name === "no-results" && (
        <g>
          <path
            className="fill-card stroke-foreground/20"
            d="M100 58 L144 80 L100 102 L56 80 Z"
            strokeWidth="1.2"
          />
          <motion.path
            animate={reduce ? undefined : { opacity: [0.25, 0.7, 0.25] }}
            className="stroke-foreground/30"
            d="M84 74 L112 88 M92 68 L120 82"
            strokeLinecap="round"
            strokeWidth="2"
            transition={{ duration: 2.4, repeat: Infinity }}
          />
          <motion.g
            animate={
              reduce
                ? undefined
                : { x: [-8, 8, -4, -8], y: [-4, 3, -6, -4] }
            }
            transition={{ duration: 5.5, ease: "easeInOut", repeat: Infinity }}
          >
            <ellipse
              cx="102"
              cy="64"
              fill={accent}
              fillOpacity="0.2"
              rx="20"
              ry="12"
              stroke={accent}
              strokeWidth="2.2"
            />
            <path d="M117 72 L134 82" stroke={accent} strokeLinecap="round" strokeWidth="4" />
          </motion.g>
        </g>
      )}

      {name === "no-connection" && (
        <g>
          <path
            className="fill-card stroke-foreground/20"
            d="M66 80 L88 91 L66 102 L44 91 Z"
            strokeWidth="1.2"
          />
          <path
            className="fill-card stroke-foreground/20"
            d="M134 80 L156 91 L134 102 L112 91 Z"
            strokeWidth="1.2"
          />
          <motion.path
            animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
            d="M84 89 L94 94 M106 89 L116 94"
            stroke="#f59e0b"
            strokeDasharray="3 3"
            strokeLinecap="round"
            strokeWidth="2.2"
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <motion.circle
            animate={reduce ? undefined : { opacity: [0.5, 0, 0.5], r: [8, 20, 8] }}
            cx="100"
            cy="56"
            r="12"
            stroke="#f59e0b"
            strokeWidth="1.5"
            transition={{ duration: 2.2, ease: "easeOut", repeat: Infinity }}
          />
          <motion.circle
            animate={reduce ? undefined : { scale: [0.9, 1.15, 0.9] }}
            cx="100"
            cy="56"
            fill="#f59e0b"
            r="6.5"
            transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
          />
        </g>
      )}

      {name === "cloud-deploy" && (
        <g>
          {[0, 1, 2].map((tier) => {
            const dy = tier * -16;
            return (
              <motion.g
                animate={
                  reduce ? undefined : { y: [dy, dy - (tier + 1) * 2, dy] }
                }
                key={tier}
                transition={{
                  delay: tier * 0.22,
                  duration: 3.8,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
              >
                <path
                  className="fill-card stroke-foreground/25"
                  d="M100 76 L138 95 L100 114 L62 95 Z"
                  strokeWidth="1.2"
                />
                <path
                  className="fill-muted stroke-foreground/20"
                  d="M62 95 L100 114 L100 123 L62 104 Z"
                  strokeWidth="1.2"
                />
                <path
                  className="fill-muted/70 stroke-foreground/20"
                  d="M138 95 L100 114 L100 123 L138 104 Z"
                  strokeWidth="1.2"
                />
                <motion.circle
                  animate={reduce ? undefined : { opacity: [0.4, 1, 0.4] }}
                  cx="100"
                  cy="95"
                  fill={tier === 2 ? accent : "#34d399"}
                  r="3.2"
                  transition={{ delay: tier * 0.3, duration: 1.6, repeat: Infinity }}
                />
              </motion.g>
            );
          })}
        </g>
      )}

      {name === "security-vault" && (
        <g>
          <motion.g
            animate={reduce ? undefined : { y: [-3, 3, -3] }}
            transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity }}
          >
            <path
              d="M100 44 L136 62 L100 80 L64 62 Z"
              fill={accent}
              fillOpacity="0.26"
              stroke={accent}
              strokeWidth="1.5"
            />
            <path
              d="M64 62 L100 80 L100 114 L64 96 Z"
              fill={accent}
              fillOpacity="0.18"
              stroke={accent}
              strokeWidth="1.5"
            />
            <path
              d="M136 62 L100 80 L100 114 L136 96 Z"
              fill={accent}
              fillOpacity="0.1"
              stroke={accent}
              strokeWidth="1.5"
            />
            <motion.circle
              animate={reduce ? undefined : { opacity: [0.35, 0.9, 0.35], r: [9, 13, 9] }}
              cx="100"
              cy="78"
              fill={accent}
              fillOpacity="0.25"
              r="11"
              transition={{ duration: 2.2, repeat: Infinity }}
            />
            <circle cx="100" cy="78" fill={accent} r="6.5" />
            <circle cx="100" cy="78" fill="#ffffff" r="2.5" />
          </motion.g>
        </g>
      )}

      {name === "analytics-pulse" && (
        <g>
          {[
            { h: 24, x: 74 },
            { h: 42, x: 100 },
            { h: 58, x: 126 },
          ].map((bar, idx) => (
            <motion.g
              animate={reduce ? undefined : { y: [0, -6 - idx * 2, 0] }}
              key={bar.x}
              transition={{
                delay: idx * 0.28,
                duration: 2.8,
                ease: "easeInOut",
                repeat: Infinity,
              }}
            >
              <path
                d={`M${bar.x} ${102 - bar.h} L${bar.x + 14} ${109 - bar.h} L${bar.x} ${116 - bar.h} L${bar.x - 14} ${109 - bar.h} Z`}
                fill={idx === 2 ? accent : "#60a5fa"}
              />
              <path
                d={`M${bar.x - 14} ${109 - bar.h} L${bar.x} ${116 - bar.h} L${bar.x} 116 L${bar.x - 14} 109 Z`}
                fill={idx === 2 ? accent : "#60a5fa"}
                fillOpacity="0.65"
              />
              <path
                d={`M${bar.x + 14} ${109 - bar.h} L${bar.x} ${116 - bar.h} L${bar.x} 116 L${bar.x + 14} 109 Z`}
                fill={idx === 2 ? accent : "#60a5fa"}
                fillOpacity="0.4"
              />
            </motion.g>
          ))}
        </g>
      )}

      {name === "workspace-ready" && (
        <g>
          <path
            className="fill-card stroke-emerald-500/40"
            d="M100 62 L144 84 L100 106 L56 84 Z"
            strokeWidth="1.5"
          />
          <motion.circle
            animate={reduce ? undefined : { scale: [0.94, 1.06, 0.94] }}
            cx="100"
            cy="56"
            fill="#10b981"
            fillOpacity="0.2"
            r="22"
            stroke="#10b981"
            strokeWidth="2"
            transition={{ duration: 2.6, ease: "easeInOut", repeat: Infinity }}
          />
          <motion.path
            animate={reduce ? undefined : { pathLength: [0.4, 1, 1] }}
            d="M90 56 L97 63 L112 48"
            stroke="#10b981"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.2"
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1 }}
          />
        </g>
      )}

      {name === "ai-processing" && (
        <g>
          <motion.ellipse
            animate={reduce ? undefined : { rotate: [0, 360] }}
            cx="100"
            cy="72"
            rx="34"
            ry="18"
            stroke={accent}
            strokeDasharray="6 6"
            strokeOpacity="0.6"
            strokeWidth="1.5"
            style={{ originX: "100px", originY: "72px" }}
            transition={{ duration: 10, ease: "linear", repeat: Infinity }}
          />
          <motion.g
            animate={reduce ? undefined : { y: [-3, 3, -3] }}
            transition={{ duration: 3.6, ease: "easeInOut", repeat: Infinity }}
          >
            <path
              d="M100 44 L120 56 L100 68 L80 56 Z"
              fill={accent}
              fillOpacity="0.85"
            />
            <path d="M80 56 L100 68 L100 88 L80 76 Z" fill={accent} fillOpacity="0.55" />
            <path d="M120 56 L100 68 L100 88 L120 76 Z" fill={accent} fillOpacity="0.35" />
          </motion.g>
        </g>
      )}

      {name === "404-void" && (
        <g>
          <motion.ellipse
            animate={reduce ? undefined : { rx: [28, 34, 28], ry: [12, 15, 12] }}
            cx="100"
            cy="96"
            fill="#020617"
            rx="30"
            ry="13"
            stroke={accent}
            strokeOpacity="0.7"
            strokeWidth="1.8"
            transition={{ duration: 3.2, ease: "easeInOut", repeat: Infinity }}
          />
          <motion.g
            animate={reduce ? undefined : { rotate: [-6, 6, -6], y: [-5, 4, -5] }}
            style={{ originX: "100px", originY: "52px" }}
            transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity }}
          >
            <path
              d="M100 34 L118 44 L100 54 L82 44 Z"
              fill={accent}
              fillOpacity="0.75"
            />
            <path d="M82 44 L100 54 L100 70 L82 60 Z" fill={accent} fillOpacity="0.45" />
            <path d="M118 44 L100 54 L100 70 L118 60 Z" fill={accent} fillOpacity="0.25" />
          </motion.g>
        </g>
      )}
    </svg>
  );
};

/**
 * Interactive gallery grouping isometric illustrations by set.
 */
export const IsoIllustrationGallery = () => {
  const [activeSet, setActiveSet] = useState<IsoSetId>("empty");
  const items = ISO_ILLUSTRATIONS.filter((item) => item.set === activeSet);

  return (
    <div className="w-full max-w-3xl">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="bg-muted/50 inline-flex flex-wrap rounded-xl border p-1">
          {ISO_SETS.map((tab) => (
            <button
              className={cn(
                "cursor-pointer rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-colors",
                activeSet === tab.id
                  ? "bg-background text-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_3px_rgb(0_0_0/0.06),0_2px_3px_rgb(15_23_42/0.09)]"
                  : "text-muted-foreground hover:text-foreground"
              )}
              key={tab.id}
              onClick={() => setActiveSet(tab.id)}
              type="button"
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="text-muted-foreground font-mono text-[11px]">
          {items.length} animated scenes
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {items.map((item) => (
          <div
            className="bg-card flex flex-col items-center rounded-2xl border p-4 text-center shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)] motion-safe:transition-transform motion-safe:hover:-translate-y-1"
            key={item.name}
          >
            <IsoIllustration name={item.name} />
            <p className="mt-2 text-sm font-semibold">{item.title}</p>
            <p className="text-muted-foreground mt-0.5 text-xs">{item.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
