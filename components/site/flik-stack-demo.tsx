"use client";

import { motion } from "motion/react";
import { useState } from "react";

import { CopyButton } from "@/components/site/copy-button";
import { PropsTable, type PropDoc } from "@/components/site/props-table";
import { cn } from "@/lib/utils";
import { FlikSlider } from "@/registry/flick/flik-slider";
import { FlikStack } from "@/registry/flick/flik-stack";
import type { FlikStackItem, FlikStackVariant } from "@/registry/flick/flik-stack";

const PHOTO_CARDS: FlikStackItem[] = [
  {
    badge: "Architecture",
    description:
      "Timber louvers and warm limestone framing late-afternoon coastal light.",
    expandedContent: (
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="bg-muted/60 rounded-lg border p-3">
          <p className="text-muted-foreground">Location</p>
          <p className="mt-0.5 font-medium">Algarve Coast</p>
        </div>
        <div className="bg-muted/60 rounded-lg border p-3">
          <p className="text-muted-foreground">Optics</p>
          <p className="mt-0.5 font-mono font-medium">35mm · f/2.8</p>
        </div>
      </div>
    ),
    id: "hotel-01",
    image: "/demo/hotel-01.jpg",
    imageAlt: "Coastal courtyard architecture",
    meta: "Series 01 · Plate 04",
    subtitle: "Studio Monograph",
    title: "Courtyard Light",
  },
  {
    badge: "Field Note",
    description:
      "High-altitude ridgelines recorded just before dusk settles over the valley.",
    expandedContent: (
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="bg-muted/60 rounded-lg border p-3">
          <p className="text-muted-foreground">Elevation</p>
          <p className="mt-0.5 font-medium">1,840 meters</p>
        </div>
        <div className="bg-muted/60 rounded-lg border p-3">
          <p className="text-muted-foreground">Shutter</p>
          <p className="mt-0.5 font-mono font-medium">1/400s · ISO 160</p>
        </div>
      </div>
    ),
    id: "travel-03",
    image: "/demo/travel-03.jpg",
    imageAlt: "Mountain valley at dusk",
    meta: "Series 02 · Alpine",
    subtitle: "Northern Ridge",
    title: "Blue Hour Valley",
  },
  {
    badge: "Botanical",
    description:
      "Layered forest canopy captured after rain with diffused natural contrast.",
    id: "nature-04",
    image: "/demo/nature-04.jpg",
    imageAlt: "Forest canopy after rain",
    meta: "Series 03 · Pacific",
    subtitle: "Canopy Study",
    title: "After the Rain",
  },
  {
    badge: "Interior",
    description:
      "Quiet morning shadows across honed plaster and brushed oak joinery.",
    id: "home-02",
    image: "/demo/home-02.jpg",
    imageAlt: "Minimalist sunlit interior",
    meta: "Series 04 · Objects",
    subtitle: "Material Index",
    title: "Plaster & Oak",
  },
  {
    badge: "Culinary",
    description:
      "Warm ceramic vessels and table study photographed in directional window light.",
    id: "food-17",
    image: "/demo/food-17.jpg",
    imageAlt: "Tableware and culinary study",
    meta: "Series 05 · Studio",
    subtitle: "Still Life",
    title: "Morning Table",
  },
];

const MINIMAL_CARDS: FlikStackItem[] = [
  {
    badge: "01 · Motion",
    description:
      "Pointer-driven 3D tilt, specular lighting, and damped spring release built purely on transform and opacity.",
    id: "motion",
    meta: "60fps · Zero re-renders",
    subtitle: "Spring physics & GPU transforms",
    title: "Tactile 3D Layering",
  },
  {
    badge: "02 · Gestures",
    description:
      "Grab and drag in any direction, flick past the threshold to dismiss, or click without dragging to expand.",
    id: "gestures",
    meta: "Pointer capture · Touch safe",
    subtitle: "Mouse, touch & keyboard",
    title: "360° Throw Physics",
  },
  {
    badge: "03 · Depth",
    description:
      "Lower cards respond to top-card hover and drag progress, fanning outward and promoting smoothly.",
    id: "depth",
    meta: "Preserve-3D · Perspective",
    subtitle: "Reactive background cards",
    title: "Coordinated Stack",
  },
];

const COMPACT_CARDS: FlikStackItem[] = [
  {
    badge: "Deploy",
    description: "Production bundle built in 18.4s across 4 regions.",
    id: "c1",
    image: "/demo/travel-01.jpg",
    imageAlt: "Global deploy route",
    meta: "2m ago",
    title: "v2.4.0 Shipped",
  },
  {
    badge: "Latency",
    description: "P95 edge response dropped to 24ms after cache warm.",
    id: "c2",
    image: "/demo/nature-10.jpg",
    imageAlt: "Edge network horizon",
    meta: "14m ago",
    title: "Edge Cache Warm",
  },
  {
    badge: "Registry",
    description: "All component manifests passed schema validation.",
    id: "c3",
    image: "/demo/hotel-02.jpg",
    imageAlt: "Architectural geometry",
    meta: "1h ago",
    title: "Manifest Synced",
  },
];

const VARIANTS: { id: FlikStackVariant; label: string }[] = [
  { id: "default", label: "Default" },
  { id: "interactive", label: "Interactive" },
  { id: "showcase", label: "Showcase" },
  { id: "minimal", label: "Minimal" },
  { id: "compact", label: "Compact" },
];

const DEFAULT_SNIPPET = `import { FlikStack } from "@/components/ui/flik-stack";

<FlikStack
  items={[
    {
      id: "hotel-01",
      badge: "Architecture",
      title: "Courtyard Light",
      subtitle: "Studio Monograph",
      description: "Timber louvers and warm limestone framing coastal light.",
      image: "/demo/hotel-01.jpg",
      meta: "Series 01 · Plate 04",
    },
    // ...more cards
  ]}
/>`;

const INTERACTIVE_SNIPPET = `<FlikStack
  variant="interactive"
  loop
  items={photoCards}
  onDismiss={(item, index, dir) => console.log("Thrown", item.title, dir)}
  onReset={() => console.log("Deck reset")}
/>`;

const SHOWCASE_SNIPPET = `<FlikStack
  variant="showcase"
  items={photoCards}
/>`;

const MINIMAL_COMPACT_SNIPPET = `// Minimal architectural stack
<FlikStack variant="minimal" items={notes} showControls={false} />

// Compact stack for dashboards & sidebars
<FlikStack variant="compact" items={updates} />`;

const API_PROPS: PropDoc[] = [
  {
    default: "—",
    description: "Array of card definitions (image, title, subtitle, description, custom content, etc.).",
    name: "items",
    required: true,
    type: "FlikStackItem[]",
  },
  {
    default: '"default"',
    description: 'Visual and physics preset: "default" | "interactive" | "minimal" | "showcase" | "compact".',
    name: "variant",
    type: "FlikStackVariant",
  },
  {
    default: "4",
    description: "Maximum number of overlapping cards rendered in the depth stack (3 on minimal/compact).",
    name: "visibleCards",
    type: "number",
  },
  {
    default: "preset",
    description: "Card width in pixels or CSS length (responsive max 100%).",
    name: "cardWidth",
    type: "number | string",
  },
  {
    default: "preset",
    description: "Card height in pixels or CSS length.",
    name: "cardHeight",
    type: "number | string",
  },
  {
    default: "preset",
    description: "Vertical and Z-depth spacing between stacked layers in pixels.",
    name: "stackSpacing",
    type: "number",
  },
  {
    default: "preset",
    description: "Multiplier for resting fan angles, hover tilt, and drag rotation.",
    name: "rotationIntensity",
    type: "number",
  },
  {
    default: "1100",
    description: "CSS perspective depth in pixels applied to the 3D stage.",
    name: "perspectiveDepth",
    type: "number",
  },
  {
    default: "1",
    description: "Speed multiplier for spring transitions and throw exit animations.",
    name: "animationSpeed",
    type: "number",
  },
  {
    default: "preset",
    description: "Multiplier for pointer drag responsiveness and tilt.",
    name: "dragSensitivity",
    type: "number",
  },
  {
    default: "105",
    description: "Drag distance in pixels required to dismiss or cycle the top card.",
    name: "swipeThreshold",
    type: "number",
  },
  {
    default: "true",
    description: "Enable grabbing and throwing the top card in any direction.",
    name: "enableDrag",
    type: "boolean",
  },
  {
    default: "true",
    description: "Enable 3D pointer-follow tilt, internal parallax, and specular sheen on hover.",
    name: "enableHoverTilt",
    type: "boolean",
  },
  {
    default: "true",
    description: "Allow clicking or pressing Enter/Space to open focused card view.",
    name: "enableExpand",
    type: "boolean",
  },
  {
    default: "0",
    description: "Zero-based card index shown at the top on initial mount.",
    name: "initialActiveCard",
    type: "number",
  },
  {
    default: "false",
    description: "Cycle dismissed cards to the back instead of showing the reset state.",
    name: "loop",
    type: "boolean",
  },
  {
    default: "true",
    description: "Show accessible Prev / Swipe / Inspect / Reset controls below the stack.",
    name: "showControls",
    type: "boolean",
  },
  {
    default: "—",
    description: "Custom classes for the outer region wrapper.",
    name: "className",
    type: "string",
  },
  {
    default: "—",
    description: "Custom classes applied to each individual card surface.",
    name: "cardClassName",
    type: "string",
  },
  {
    default: "—",
    description: "Callbacks fired on card change, dismiss/throw, expand toggle, or deck reset.",
    name: "onCardChange / onDismiss / onExpandChange / onReset",
    type: "function",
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

export const FlikStackDemo = () => {
  const [variant, setVariant] = useState<FlikStackVariant>("default");
  const [loop, setLoop] = useState(true);

  const items =
    variant === "minimal"
      ? MINIMAL_CARDS
      : variant === "compact"
        ? COMPACT_CARDS
        : PHOTO_CARDS;

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div
          aria-label="Flik Stack variants"
          className="bg-muted/80 flex flex-wrap justify-center gap-1 rounded-xl border p-1"
          role="tablist"
        >
          {VARIANTS.map((item) => (
            <button
              aria-selected={variant === item.id}
              className={cn(
                "cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                variant === item.id
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
              key={item.id}
              onClick={() => setVariant(item.id)}
              role="tab"
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          aria-pressed={loop}
          className={cn(
            "cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
            loop
              ? "bg-primary/10 text-primary border-primary/30"
              : "bg-card text-muted-foreground hover:text-foreground"
          )}
          onClick={() => setLoop((v) => !v)}
          type="button"
        >
          Loop: {loop ? "ON" : "OFF"}
        </button>
      </div>

      <FlikStack items={items} key={variant} loop={loop} variant={variant} />

      <p className="text-muted-foreground text-center font-mono text-[11px]">
        Hover for 3D tilt &amp; fan · Drag in any direction · Click peeking cards or top card to inspect
      </p>
    </div>
  );
};

export const FlikStackDocs = () => {
  const [lastEvent, setLastEvent] = useState<string>(
    "Throw any card or click Swipe to see callback events."
  );

  const [visibleCards, setVisibleCards] = useState(4);
  const [stackSpacing, setStackSpacing] = useState(14);
  const [rotationIntensity, setRotationIntensity] = useState(1);
  const [perspectiveDepth, setPerspectiveDepth] = useState(1100);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [swipeThreshold, setSwipeThreshold] = useState(105);
  const [enableDrag, setEnableDrag] = useState(true);
  const [enableHoverTilt, setEnableHoverTilt] = useState(true);
  const [enableExpand, setEnableExpand] = useState(true);
  const [loop, setLoop] = useState(true);

  const customSnippet = `<FlikStack
  items={photoCards}
  visibleCards={${visibleCards}}
  stackSpacing={${stackSpacing}}
  rotationIntensity={${rotationIntensity}}
  perspectiveDepth={${perspectiveDepth}}
  animationSpeed={${animationSpeed}}
  swipeThreshold={${swipeThreshold}}
  enableDrag={${enableDrag}}
  enableHoverTilt={${enableHoverTilt}}
  enableExpand={${enableExpand}}
  loop={${loop}}
/>`;

  return (
    <div className="flex flex-col gap-12 border-t pt-10">
      {/* Default example */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="examples">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Default stack</h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Fanned 3D photo deck with hover lift, pointer-follow tilt, internal parallax, and click-to-expand.
          </p>
        </div>
        <div className="bg-card flex items-center justify-center overflow-hidden rounded-2xl border p-4 sm:p-10">
          <FlikStack items={PHOTO_CARDS} loop />
        </div>
        <SnippetBlock code={DEFAULT_SNIPPET} />
      </section>

      {/* Interactive example */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Interactive dismiss &amp; reset
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Non-looping deck with 360° throw dismissal, live event callbacks, and a reset replay state.
            </p>
          </div>
          <span className="bg-muted text-muted-foreground rounded-md border px-2.5 py-1 font-mono text-xs">
            {lastEvent}
          </span>
        </div>
        <div className="bg-card flex items-center justify-center overflow-hidden rounded-2xl border p-4 sm:p-10">
          <FlikStack
            items={PHOTO_CARDS}
            onDismiss={(item, index, direction) =>
              setLastEvent(
                `Dismissed "${item.title}" (#${index + 1}) ${direction === 1 ? "right" : "left"}`
              )
            }
            onReset={() => setLastEvent("Deck reset to first card")}
            variant="interactive"
          />
        </div>
        <SnippetBlock code={INTERACTIVE_SNIPPET} />
      </section>

      {/* Showcase example */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Showcase image cards
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Tall editorial format with deeper perspective, 3D floating typography, and rich modal metadata.
          </p>
        </div>
        <div className="bg-card flex items-center justify-center overflow-hidden rounded-2xl border p-4 sm:p-10">
          <FlikStack items={PHOTO_CARDS} loop variant="showcase" />
        </div>
        <SnippetBlock code={SHOWCASE_SNIPPET} />
      </section>

      {/* Minimal & Compact examples */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Minimal &amp; compact variants
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Subtle architectural depth for editorial notes and a compact footprint for dashboards.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-card flex flex-col items-center justify-between gap-4 overflow-hidden rounded-2xl border p-4 sm:p-6">
            <span className="text-muted-foreground self-start font-mono text-xs uppercase">
              Minimal
            </span>
            <FlikStack
              items={MINIMAL_CARDS}
              loop
              showControls={false}
              variant="minimal"
            />
          </div>
          <div className="bg-card flex flex-col items-center justify-between gap-4 overflow-hidden rounded-2xl border p-4 sm:p-6">
            <span className="text-muted-foreground self-start font-mono text-xs uppercase">
              Compact
            </span>
            <FlikStack items={COMPACT_CARDS} loop variant="compact" />
          </div>
        </div>
        <SnippetBlock code={MINIMAL_COMPACT_SNIPPET} />
      </section>

      {/* Customization playground */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="playground">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Customization playground
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Tune stack geometry, perspective, physics speed, and interaction flags live.
          </p>
        </div>
        <div className="bg-card grid gap-6 rounded-2xl border p-4 sm:p-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="bg-muted/30 flex items-center justify-center overflow-hidden rounded-xl border p-4 sm:p-8">
            <FlikStack
              animationSpeed={animationSpeed}
              enableDrag={enableDrag}
              enableExpand={enableExpand}
              enableHoverTilt={enableHoverTilt}
              items={PHOTO_CARDS}
              loop={loop}
              perspectiveDepth={perspectiveDepth}
              rotationIntensity={rotationIntensity}
              stackSpacing={stackSpacing}
              swipeThreshold={swipeThreshold}
              variant="default"
              visibleCards={visibleCards}
            />
          </div>

          <div className="flex flex-col justify-between gap-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <FlikSlider
                label="Visible cards"
                max={5}
                min={1}
                onValueChange={setVisibleCards}
                showTicks
                step={1}
                value={visibleCards}
              />
              <FlikSlider
                label="Stack spacing"
                max={24}
                min={6}
                onValueChange={setStackSpacing}
                step={1}
                unit="px"
                value={stackSpacing}
              />
              <FlikSlider
                label="Rotation intensity"
                max={2}
                min={0}
                onValueChange={setRotationIntensity}
                step={0.1}
                unit="x"
                value={rotationIntensity}
              />
              <FlikSlider
                label="Perspective depth"
                max={1800}
                min={600}
                onValueChange={setPerspectiveDepth}
                step={50}
                unit="px"
                value={perspectiveDepth}
              />
              <FlikSlider
                label="Animation speed"
                max={2}
                min={0.5}
                onValueChange={setAnimationSpeed}
                step={0.1}
                unit="x"
                value={animationSpeed}
              />
              <FlikSlider
                label="Swipe threshold"
                max={180}
                min={60}
                onValueChange={setSwipeThreshold}
                step={10}
                unit="px"
                value={swipeThreshold}
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 border-t pt-4 text-xs">
              {[
                { checked: enableDrag, label: "Drag & swipe", set: setEnableDrag },
                { checked: enableHoverTilt, label: "Hover 3D tilt", set: setEnableHoverTilt },
                { checked: enableExpand, label: "Click expand", set: setEnableExpand },
                { checked: loop, label: "Loop deck", set: setLoop },
              ].map((toggle) => (
                <button
                  aria-pressed={toggle.checked}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2.5 font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                    toggle.checked
                      ? "bg-muted/70 text-foreground border-blue-500/30"
                      : "bg-muted/30 text-muted-foreground hover:text-foreground"
                  )}
                  key={toggle.label}
                  onClick={() => toggle.set(!toggle.checked)}
                  type="button"
                >
                  <span>{toggle.label}</span>
                  <span
                    className={cn(
                      "relative inline-flex h-5 w-8.5 shrink-0 items-center rounded-full border p-0.5 transition-colors",
                      toggle.checked
                        ? "border-blue-600 bg-blue-600"
                        : "border-border bg-muted"
                    )}
                  >
                    <motion.span
                      animate={{ x: toggle.checked ? 14 : 0 }}
                      className="size-3.5 rounded-full bg-white shadow-xs"
                      transition={{ damping: 28, stiffness: 460, type: "spring" }}
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <SnippetBlock code={customSnippet} />
      </section>

      {/* API / Props reference */}
      <PropsTable
        description="Props accepted by FlikStack. All visual, gesture, and physics parameters come with variant defaults."
        props={API_PROPS}
      />
    </div>
  );
};
