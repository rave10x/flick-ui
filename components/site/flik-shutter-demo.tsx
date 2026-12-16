"use client";

import { useState } from "react";

import { CopyButton } from "@/components/site/copy-button";
import { PropsTable, type PropDoc } from "@/components/site/props-table";
import { cn } from "@/lib/utils";
import { FlikShutter } from "@/registry/flick/flik-shutter";
import type {
  FlikShutterMode,
  FlikShutterOrientation,
} from "@/registry/flick/flik-shutter";
import { FlikSlider } from "@/registry/flick/flik-slider";

const SHUTTER_PROPS: PropDoc[] = [
  {
    default: "—",
    description: "Front face photograph URL sliced seamlessly across the louvers.",
    name: "frontImage",
    type: "string",
  },
  {
    default: "—",
    description: "Back face photograph URL revealed during pointer peek or domino flip.",
    name: "backImage",
    type: "string",
  },
  {
    default: "—",
    description: "Custom JSX rendered across the front face instead of default badge + title.",
    name: "frontContent",
    type: "ReactNode",
  },
  {
    default: "—",
    description: "Custom JSX rendered across the back face (great for specs, pricing, or details).",
    name: "backContent",
    type: "ReactNode",
  },
  {
    default: '"peek"',
    description: 'Interaction mode: "peek" (pointer wave + click flip) | "flip" (domino flip) | "split" (angled slats snap flat on hover).',
    name: "mode",
    type: "FlikShutterMode",
  },
  {
    default: '"vertical"',
    description: 'Slat axis: "vertical" (rotates on Y) | "horizontal" (Venetian blinds on X).',
    name: "orientation",
    type: "FlikShutterOrientation",
  },
  {
    default: "10",
    description: "Number of 3D rotating louver slats (clamped 3–20).",
    name: "slats",
    type: "number",
  },
  {
    default: "145",
    description: "Maximum rotation angle in degrees as pointer sweeps in peek mode.",
    name: "peekAngle",
    type: "number",
  },
  {
    default: "28",
    description: "Cascade delay per slat in milliseconds during full domino flips.",
    name: "staggerMs",
    type: "number",
  },
  {
    default: "360",
    description: "Height of the shutter card in px or CSS length.",
    name: "height",
    type: "number | string",
  },
  {
    default: '"100%"',
    description: "Width of the shutter card in px or CSS length.",
    name: "width",
    type: "number | string",
  },
  {
    default: "false",
    description: "Initial flipped state (true starts on the back face).",
    name: "defaultFlipped",
    type: "boolean",
  },
  {
    default: "true",
    description: "Show the subtle corner Flip / Back badge.",
    name: "showToggle",
    type: "boolean",
  },
  {
    default: "—",
    description: "Callback fired when the card flips between front and back faces.",
    name: "onFlipChange",
    type: "(flipped: boolean) => void",
  },
];

const WHERE_TO_USE = [
  {
    badge: "01 · Before / After",
    text: "Contrast raw photography vs. color-graded output, light vs. dark UI themes, or wireframe vs. shipped product without a basic drag bar.",
    title: "Visual Comparisons",
  },
  {
    badge: "02 · Portfolios",
    text: "Use mode=\"split\" on hero or case-study covers so angled architectural louvers snap crisp when a visitor hovers.",
    title: "Editorial & Agency Heroes",
  },
  {
    badge: "03 · Product Specs",
    text: "Put full-bleed hardware or interior photography on the front face and pass technical metrics into backContent on flip.",
    title: "Photo-to-Specs Cards",
  },
  {
    badge: "04 · Lookbooks",
    text: "Let shoppers sweep across product cards to peek at alternate colorways or studio details before clicking through.",
    title: "Interactive Galleries",
  },
];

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

export const FlikShutterDemo = () => {
  const [mode, setMode] = useState<FlikShutterMode>("peek");
  const [orientation, setOrientation] =
    useState<FlikShutterOrientation>("vertical");

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div
          aria-label="Flik Shutter modes"
          className="bg-muted/80 inline-flex gap-1 rounded-xl border p-1"
          role="tablist"
        >
          {(["peek", "flip", "split"] as const).map((m) => (
            <button
              aria-selected={mode === m}
              className={cn(
                "cursor-pointer rounded-lg px-3 py-1 text-xs font-medium capitalize transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                mode === m
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
              key={m}
              onClick={() => setMode(m)}
              role="tab"
              type="button"
            >
              {m}
            </button>
          ))}
        </div>

        <button
          className="bg-card hover:bg-accent cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-[11px] font-medium capitalize transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          onClick={() =>
            setOrientation((o) =>
              o === "vertical" ? "horizontal" : "vertical"
            )
          }
          type="button"
        >
          Axis: {orientation}
        </button>
      </div>

      <FlikShutter
        backBadge="After · Dusk"
        backImage="/demo/travel-03.jpg"
        backTitle="Blue Hour Ridgeline"
        frontBadge="Before · Daylight"
        frontImage="/demo/hotel-01.jpg"
        frontTitle="Coastal Courtyard"
        height={360}
        mode={mode}
        orientation={orientation}
        width={560}
      />

      <p className="text-muted-foreground text-center font-mono text-[11px]">
        {mode === "peek"
          ? "Sweep pointer across slats to peek underneath · Click to domino-flip"
          : mode === "split"
            ? "Angled louvers straighten flat on hover · Click to flip faces"
            : "Click or press Enter to trigger cascading 3D domino flip"}
      </p>
    </div>
  );
};

export const FlikShutterDocs = () => {
  const [slats, setSlats] = useState(10);
  const [peekAngle, setPeekAngle] = useState(145);
  const [staggerMs, setStaggerMs] = useState(28);
  const [orientation, setOrientation] =
    useState<FlikShutterOrientation>("vertical");
  const [mode, setMode] = useState<FlikShutterMode>("peek");

  const customSnippet = `<FlikShutter
  frontImage="/demo/hotel-01.jpg"
  backImage="/demo/travel-03.jpg"
  frontTitle="Coastal Courtyard"
  backTitle="Blue Hour Ridgeline"
  mode="${mode}"
  orientation="${orientation}"
  slats={${slats}}
  peekAngle={${peekAngle}}
  staggerMs={${staggerMs}}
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
            Drop-in setup for visual reveals, and the landing-page sections where kinetic shutters shine.
          </p>
        </div>

        <div className="bg-card grid gap-4 rounded-2xl border p-5 sm:grid-cols-3">
          {[
            {
              body: "Run npx shadcn@latest add @flick/flik-shutter to copy the single-file component into components/ui/flik-shutter.tsx.",
              step: "1. Install",
            },
            {
              body: "Supply frontImage + backImage (or custom JSX via frontContent / backContent) for the two sides of every slat.",
              step: "2. Pair Two Faces",
            },
            {
              body: "Choose peek for cursor-wave inspection, split for angled architectural louvers, or flip for click-triggered domino transitions.",
              step: "3. Pick a Mode",
            },
          ].map((item) => (
            <div className="bg-muted/35 rounded-xl border p-4" key={item.step}>
              <p className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                {item.step}
              </p>
              <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {WHERE_TO_USE.map((useCase) => (
            <div className="bg-card rounded-2xl border p-5" key={useCase.title}>
              <span className="text-muted-foreground font-mono text-[11px] uppercase">
                {useCase.badge}
              </span>
              <h3 className="mt-1.5 text-sm font-semibold tracking-tight">
                {useCase.title}
              </h3>
              <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                {useCase.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Examples */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="examples">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Split louvers &amp; photo-to-specs
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Combine architectural split louvers with rich custom JSX on the reverse side.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-card flex flex-col gap-3 rounded-2xl border p-5">
            <span className="text-muted-foreground font-mono text-xs uppercase">
              Split architectural louvers
            </span>
            <FlikShutter
              backBadge="Night Study"
              backImage="/demo/nature-10.jpg"
              backTitle="Deep Horizon"
              frontBadge="Studio Interior"
              frontImage="/demo/home-02.jpg"
              frontTitle="Plaster & Oak"
              height={280}
              mode="split"
              slats={8}
            />
          </div>

          <div className="bg-card flex flex-col gap-3 rounded-2xl border p-5">
            <span className="text-muted-foreground font-mono text-xs uppercase">
              Horizontal photo-to-specs
            </span>
            <FlikShutter
              backContent={
                <div className="flex size-full flex-col justify-between bg-slate-950 p-6 text-white">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-blue-400/40 bg-blue-500/15 px-2.5 py-0.5 font-mono text-[10px] text-blue-300 uppercase">
                      Technical Specs
                    </span>
                    <span className="font-mono text-xs text-white/60">
                      CLICK TO RETURN
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <p className="text-white/60">Optics</p>
                      <p className="mt-1 font-mono font-semibold">35mm f/1.4</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <p className="text-white/60">Frame Rate</p>
                      <p className="mt-1 font-mono font-semibold">60fps GPU</p>
                    </div>
                  </div>
                </div>
              }
              frontBadge="Click to flip"
              frontImage="/demo/nature-04.jpg"
              frontTitle="Rain Canopy Study"
              height={280}
              mode="peek"
              orientation="horizontal"
              slats={8}
            />
          </div>
        </div>
      </section>

      {/* Customization playground */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="playground">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Customization playground
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Adjust slat count, peek angle, domino stagger, orientation, and mode live.
          </p>
        </div>

        <div className="bg-card grid gap-6 rounded-2xl border p-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="bg-muted/30 flex items-center justify-center rounded-xl border p-4 sm:p-6">
            <FlikShutter
              backImage="/demo/travel-03.jpg"
              backTitle="Blue Hour Ridgeline"
              frontImage="/demo/hotel-01.jpg"
              frontTitle="Coastal Courtyard"
              height={300}
              mode={mode}
              orientation={orientation}
              peekAngle={peekAngle}
              slats={slats}
              staggerMs={staggerMs}
            />
          </div>

          <div className="flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <FlikSlider
                label="Louvers (slats)"
                max={18}
                min={4}
                onValueChange={setSlats}
                step={1}
                value={slats}
              />
              <FlikSlider
                label="Peek angle"
                max={180}
                min={30}
                onValueChange={setPeekAngle}
                step={5}
                unit="°"
                value={peekAngle}
              />
              <FlikSlider
                label="Domino stagger"
                max={70}
                min={0}
                onValueChange={setStaggerMs}
                step={4}
                unit="ms"
                value={staggerMs}
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 border-t pt-4 text-xs">
              <button
                className="bg-muted/50 hover:bg-muted flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 font-medium transition-colors"
                onClick={() =>
                  setOrientation((o) =>
                    o === "vertical" ? "horizontal" : "vertical"
                  )
                }
                type="button"
              >
                <span>Axis</span>
                <span className="text-blue-600 dark:text-blue-400 font-mono">
                  {orientation}
                </span>
              </button>

              <button
                className="bg-muted/50 hover:bg-muted flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 font-medium transition-colors"
                onClick={() =>
                  setMode((m) =>
                    m === "peek" ? "split" : m === "split" ? "flip" : "peek"
                  )
                }
                type="button"
              >
                <span>Mode</span>
                <span className="text-blue-600 dark:text-blue-400 font-mono">
                  {mode}
                </span>
              </button>
            </div>
          </div>
        </div>

        <SnippetBlock code={customSnippet} />
      </section>

      <PropsTable
        description="Props accepted by FlikShutter."
        props={SHUTTER_PROPS}
      />
    </div>
  );
};
