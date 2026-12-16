"use client";

import { useState } from "react";

import { CopyButton } from "@/components/site/copy-button";
import { PropsTable, type PropDoc } from "@/components/site/props-table";
import { cn } from "@/lib/utils";
import { FlikCard, type FlikCardVariant } from "@/registry/flick/flik-cards";
import { FlikSlider } from "@/registry/flick/flik-slider";

const CARD_PROPS: PropDoc[] = [
  {
    default: '"crosshair"',
    description:
      'Visual architecture: "crosshair" (perimeter beam + brackets) | "prism" (3D tilt + optical sweep) | "hinge" (3D hinged door leaf) | "matrix" (dot-matrix spotlight).',
    name: "variant",
    type: "FlikCardVariant",
  },
  {
    default: "—",
    description: "Primary heading rendered inside the card.",
    name: "title",
    type: "string",
  },
  {
    default: "—",
    description: "Supporting body copy.",
    name: "description",
    type: "string",
  },
  {
    default: "—",
    description: "Short eyebrow or category pill.",
    name: "badge",
    type: "string",
  },
  {
    default: "—",
    description: "Footer metadata or action cue.",
    name: "footer",
    type: "string",
  },
  {
    default: "—",
    description: 'Cover image URL (used by "prism" and "hinge" variants).',
    name: "image",
    type: "string",
  },
  {
    default: "—",
    description: 'Custom JSX revealed inside the recessed layer of the "hinge" variant.',
    name: "revealContent",
    type: "ReactNode",
  },
  {
    default: '"#2563eb"',
    description: 'Accent hex color for the perimeter beam, brackets, and dot matrix.',
    name: "accent",
    type: "string",
  },
  {
    default: "9",
    description: 'Maximum 3D tilt angle in degrees for the "prism" variant.',
    name: "tilt",
    type: "number",
  },
  {
    default: "—",
    description: "Custom JSX replacing the default card interior.",
    name: "children",
    type: "ReactNode",
  },
];

const ACCENTS = [
  { hex: "#2563eb", label: "Blue" },
  { hex: "#10b981", label: "Emerald" },
  { hex: "#f59e0b", label: "Amber" },
  { hex: "#ec4899", label: "Rose" },
] as const;

const SnippetBlock = ({ code }: { code: string }) => (
  <div className="bg-card relative overflow-hidden rounded-xl border">
    <div className="absolute top-1.5 right-1.5 z-10">
      <CopyButton value={code} />
    </div>
    <pre className="overflow-x-auto p-4 pr-12 font-mono text-[12.5px] leading-relaxed">
      <code>{code}</code>
    </pre>
  </div>
);

export const FlikCardsDemo = () => {
  const [filter, setFilter] = useState<"all" | FlikCardVariant>("all");

  const show = (v: FlikCardVariant) => filter === "all" || filter === v;

  return (
    <div className="@container flex w-full flex-col items-center gap-5">
      <div
        aria-label="Card styles"
        className="bg-muted/80 flex flex-wrap justify-center gap-1 rounded-xl border p-1"
        role="tablist"
      >
        {(
          [
            { id: "all", label: "All 4" },
            { id: "crosshair", label: "Crosshair" },
            { id: "prism", label: "Prism" },
            { id: "hinge", label: "Hinge 3D" },
            { id: "matrix", label: "Matrix" },
          ] as const
        ).map((item) => (
          <button
            aria-selected={filter === item.id}
            className={cn(
              "cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
              filter === item.id
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
            key={item.id}
            onClick={() => setFilter(item.id)}
            role="tab"
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        className={cn(
          "grid w-full gap-4",
          filter === "all" ? "grid-cols-1 @md:grid-cols-2" : "max-w-md grid-cols-1"
        )}
      >
        {show("crosshair") && (
          <FlikCard
            badge="Crosshair"
            description="Pointer-tracking perimeter beam with corner registration brackets that snap outward on hover."
            footer="Blueprint · 1px beam"
            title="Precision Perimeter"
            variant="crosshair"
          />
        )}

        {show("prism") && (
          <FlikCard
            badge="Prism"
            description="Optical diagonal light streak and 3D tilt floating over edge-to-edge photography."
            footer="Hover to tilt & sweep"
            image="/demo/travel-03.jpg"
            title="Refraction Showcase"
            variant="prism"
          />
        )}

        {show("hinge") && (
          <FlikCard
            badge="Hinge 3D"
            description="Click or press Enter to swing this top-hinged leaf upward and reveal specs underneath."
            image="/demo/hotel-01.jpg"
            revealContent={
              <div className="flex size-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold text-blue-600 uppercase dark:text-blue-400">
                    Inside Compartment
                  </span>
                  <span className="text-muted-foreground font-mono text-[10px]">
                    Click to close
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="bg-background rounded-xl border p-3">
                    <p className="text-muted-foreground">Animation</p>
                    <p className="mt-1 font-mono font-semibold">Spring 104°</p>
                  </div>
                  <div className="bg-background rounded-xl border p-3">
                    <p className="text-muted-foreground">Render</p>
                    <p className="mt-1 font-mono font-semibold">60 FPS GPU</p>
                  </div>
                </div>
                <p className="text-muted-foreground font-mono text-[11px]">
                  Ideal for pricing breakdown or technical specs
                </p>
              </div>
            }
            title="Hinged Cover Reveal"
            variant="hinge"
          />
        )}

        {show("matrix") && (
          <FlikCard
            badge="Matrix"
            description="Pointer-illuminated precision dot grid that lights up around the cursor without heavy glow."
            footer="Signal · Radial mask"
            title="Active Dot Matrix"
            variant="matrix"
          />
        )}
      </div>
    </div>
  );
};

export const FlikCardsDocs = () => {
  const [variant, setVariant] = useState<FlikCardVariant>("crosshair");
  const [accent, setAccent] = useState<string>(ACCENTS[0].hex);
  const [tilt, setTilt] = useState(9);

  const customSnippet = `<FlikCard
  variant="${variant}"
  accent="${accent}"${variant === "prism" ? `\n  tilt={${tilt}}` : ""}${variant === "prism" || variant === "hinge" ? `\n  image="/demo/travel-03.jpg"` : ""}
  badge="Featured"
  title="Creative Surface"
  description="Distinctive micro-interactions tailored to the card role."
  footer="Explore →"
/>`;

  return (
    <div className="flex flex-col gap-12 border-t pt-10">
      {/* How & Where to Use */}
      <section className="flex scroll-mt-24 flex-col gap-5" id="how-to-use">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            How &amp; where to use
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Pick the card architecture that fits each section instead of repeating identical boxes.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              badge: "variant=\"crosshair\"",
              text: "Best for developer tools, API features, and hardware-inspired grids where clean registration corners frame key capabilities.",
              title: "Feature & Spec Grids",
            },
            {
              badge: "variant=\"prism\"",
              text: "Built for photography portfolios, case study covers, and visual hero tiles that deserve subtle optical depth.",
              title: "Visual & Editorial Tiles",
            },
            {
              badge: "variant=\"hinge\"",
              text: "Click-to-open 3D cover leaf for hiding coupon codes, technical telemetry, or behind-the-scenes details.",
              title: "Interactive Reveal Cards",
            },
            {
              badge: "variant=\"matrix\"",
              text: "Quiet, tactile background texture for AI workflows, status summaries, and pricing callouts.",
              title: "Signal & Metric Surfaces",
            },
          ].map((item) => (
            <div className="bg-card rounded-2xl border p-5" key={item.title}>
              <code className="bg-muted/70 text-foreground rounded-md border px-2 py-0.5 font-mono text-[11px]">
                {item.badge}
              </code>
              <h3 className="mt-2.5 text-sm font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Customization playground */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="playground">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Customization playground
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Switch card architecture, accent color, and 3D tilt intensity live.
          </p>
        </div>

        <div className="bg-card grid gap-6 rounded-2xl border p-4 sm:p-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="bg-muted/30 flex items-center justify-center rounded-xl border p-4 sm:p-8">
            <FlikCard
              accent={accent}
              badge={variant}
              className="w-full max-w-sm"
              description="Interactive micro-motion tailored to each card archetype, responsive down to 375px mobile."
              footer="Zero re-renders · 60fps"
              image={
                variant === "prism"
                  ? "/demo/travel-03.jpg"
                  : variant === "hinge"
                    ? "/demo/hotel-01.jpg"
                    : undefined
              }
              tilt={tilt}
              title="Custom Flik Card"
              variant={variant}
            />
          </div>

          <div className="flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <div>
                <p className="mb-2 text-xs font-medium">Card variant</p>
                <div className="grid grid-cols-2 gap-2">
                  {(["crosshair", "prism", "hinge", "matrix"] as const).map((v) => (
                    <button
                      aria-pressed={variant === v}
                      className={cn(
                        "cursor-pointer rounded-xl border px-3 py-2 font-mono text-xs capitalize transition-colors",
                        variant === v
                          ? "border-blue-500/50 bg-blue-500/10 text-blue-600 dark:text-blue-400"
                          : "bg-muted/40 text-muted-foreground hover:text-foreground"
                      )}
                      key={v}
                      onClick={() => setVariant(v)}
                      type="button"
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-medium">Accent color</p>
                <div className="flex flex-wrap gap-2">
                  {ACCENTS.map((item) => (
                    <button
                      aria-label={item.label}
                      aria-pressed={accent === item.hex}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors",
                        accent === item.hex
                          ? "bg-background text-foreground border-foreground/30 shadow-xs"
                          : "bg-muted/40 text-muted-foreground hover:text-foreground"
                      )}
                      key={item.hex}
                      onClick={() => setAccent(item.hex)}
                      type="button"
                    >
                      <span
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: item.hex }}
                      />
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {variant === "prism" && (
                <FlikSlider
                  label="3D Tilt intensity"
                  max={18}
                  min={2}
                  onValueChange={setTilt}
                  step={1}
                  unit="°"
                  value={tilt}
                />
              )}
            </div>
          </div>
        </div>

        <SnippetBlock code={customSnippet} />
      </section>

      <PropsTable
        description="Props accepted by FlikCard."
        props={CARD_PROPS}
      />
    </div>
  );
};
