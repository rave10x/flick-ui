"use client";

import { useState } from "react";

import { CopyButton } from "@/components/site/copy-button";
import { PropsTable, type PropDoc } from "@/components/site/props-table";
import { cn } from "@/lib/utils";
import { FlikRolodex } from "@/registry/flick/flik-rolodex";
import type {
  FlikRolodexItem,
  FlikRolodexVariant,
} from "@/registry/flick/flik-rolodex";
import { FlikSlider } from "@/registry/flick/flik-slider";

const EDITORIAL_ITEMS: FlikRolodexItem[] = [
  {
    badge: "Case Study",
    description:
      "Rebuilt the checkout telemetry flow with zero-jitter spring transitions and instant state recovery.",
    id: "northwind",
    image: "/demo/hotel-01.jpg",
    imageAlt: "Coastal courtyard architecture",
    meta: "2026 · Design System",
    subtitle: "Northwind Studio",
    title: "Courtyard Hospitality",
  },
  {
    badge: "Field Report",
    description:
      "Offline-first alpine field notebook syncing topographic captures across low-bandwidth links.",
    id: "alpine",
    image: "/demo/travel-03.jpg",
    imageAlt: "Mountain ridge at dusk",
    meta: "2026 · Mobile & Web",
    subtitle: "Ridgeway Labs",
    title: "Blue Hour Cartography",
  },
  {
    badge: "Archive",
    description:
      "Color-calibrated botanical monograph viewer with tactile scrubbing and reduced-motion fidelity.",
    id: "botanical",
    image: "/demo/nature-04.jpg",
    imageAlt: "Rain canopy foliage",
    meta: "2026 · Interactive Print",
    subtitle: "Pacific Press",
    title: "Rain Canopy Index",
  },
  {
    badge: "Architecture",
    description:
      "Material spec library pairing warm oak surfaces with fast pointer-driven inspection tools.",
    id: "interior",
    image: "/demo/home-02.jpg",
    imageAlt: "Minimalist sunlit room",
    meta: "2026 · Web Platform",
    subtitle: "Atelier Form",
    title: "Plaster & Oak",
  },
  {
    badge: "Editorial",
    description:
      "Seasonal tasting menu index with tactile motion cues and rapid keyboard browsing.",
    id: "culinary",
    image: "/demo/food-17.jpg",
    imageAlt: "Tableware still life",
    meta: "2026 · Publication",
    subtitle: "Hearth & Table",
    title: "Morning Monograph",
  },
];

const CHANGELOG_ITEMS: FlikRolodexItem[] = [
  {
    badge: "v2.4.0",
    description:
      "Introduced Flik Rolodex, Flik Dock, and Flik Slider with full @flick shadcn registry support.",
    id: "v24",
    meta: "Dec 16 · 3 new primitives",
    subtitle: "Latest release",
    title: "Physical Motion Pack",
  },
  {
    badge: "v2.3.0",
    description:
      "Added 360° throw physics and full-bleed photo layering to Flik Stack with zero-rerender pointer tracking.",
    id: "v23",
    meta: "Dec 15 · Surfaces",
    subtitle: "Stack engine",
    title: "Flik Stack & Parallax",
  },
  {
    badge: "v2.2.0",
    description:
      "Published official @flick namespace in shadcn/ui directory for one-command CLI installs.",
    id: "v22",
    meta: "Dec 14 · Registry",
    subtitle: "Ecosystem",
    title: "Official CLI Integration",
  },
  {
    badge: "v2.1.0",
    description:
      "Reduced-motion fallbacks and hardware-accelerated MotionValues rolled out across all 60+ components.",
    id: "v21",
    meta: "Dec 10 · Performance",
    subtitle: "Core runtime",
    title: "60fps Transform Pipeline",
  },
];

const ROLODEX_PROPS: PropDoc[] = [
  {
    default: "—",
    description: "Array of cards loaded onto the cylindrical Rolodex drum.",
    name: "items",
    required: true,
    type: "FlikRolodexItem[]",
  },
  {
    default: '"editorial"',
    description: 'Layout preset: "editorial" | "changelog" | "minimal".',
    name: "variant",
    type: "FlikRolodexVariant",
  },
  {
    default: "400 (editorial)",
    description: "Card width in pixels or CSS length (responsive max 100%).",
    name: "cardWidth",
    type: "number | string",
  },
  {
    default: "256 (editorial)",
    description: "Card height in pixels.",
    name: "cardHeight",
    type: "number",
  },
  {
    default: "1100",
    description: "CSS perspective depth in pixels for the 3D drum.",
    name: "perspectiveDepth",
    type: "number",
  },
  {
    default: "52",
    description: "Vertical drag distance in pixels required to flip a card.",
    name: "dragThreshold",
    type: "number",
  },
  {
    default: "true",
    description: "Loop seamlessly from the last card back to the first.",
    name: "loop",
    type: "boolean",
  },
  {
    default: "true",
    description: "Show the knurled mechanical side thumbwheel and step buttons.",
    name: "showWheel",
    type: "boolean",
  },
  {
    default: "false",
    description: "Allow mouse-wheel scrolling over the drum to flip cards.",
    name: "enableWheel",
    type: "boolean",
  },
  {
    default: "0",
    description: "Initial zero-based card index.",
    name: "defaultIndex",
    type: "number",
  },
  {
    default: "—",
    description: "Callback fired whenever the front card changes.",
    name: "onIndexChange",
    type: "(index, item) => void",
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

export const FlikRolodexDemo = () => {
  const [variant, setVariant] = useState<FlikRolodexVariant>("editorial");

  const items = variant === "editorial" ? EDITORIAL_ITEMS : CHANGELOG_ITEMS;

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div
        aria-label="Flik Rolodex variants"
        className="bg-muted/80 inline-flex gap-1 rounded-xl border p-1"
        role="tablist"
      >
        {(["editorial", "changelog", "minimal"] as const).map((v) => (
          <button
            aria-selected={variant === v}
            className={cn(
              "cursor-pointer rounded-lg px-3 py-1 text-xs font-medium capitalize transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
              variant === v
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
            key={v}
            onClick={() => setVariant(v)}
            role="tab"
            type="button"
          >
            {v}
          </button>
        ))}
      </div>

      <FlikRolodex items={items} key={variant} variant={variant} />
    </div>
  );
};

export const FlikRolodexDocs = () => {
  const [perspectiveDepth, setPerspectiveDepth] = useState(1100);
  const [dragThreshold, setDragThreshold] = useState(52);
  const [cardHeight, setCardHeight] = useState(256);
  const [loop, setLoop] = useState(true);
  const [showWheel, setShowWheel] = useState(true);
  const [enableWheel, setEnableWheel] = useState(false);

  const customSnippet = `<FlikRolodex
  items={items}
  variant="editorial"
  cardHeight={${cardHeight}}
  perspectiveDepth={${perspectiveDepth}}
  dragThreshold={${dragThreshold}}
  loop={${loop}}
  showWheel={${showWheel}}
  enableWheel={${enableWheel}}
/>`;

  return (
    <div className="flex flex-col gap-12 border-t pt-10">
      {/* Changelog & Minimal examples */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="examples">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Release log &amp; minimal modes
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Ideal for product changelogs, founder notes, or case-study reels where traditional sliders feel generic.
          </p>
        </div>

        <div className="bg-card flex items-center justify-center rounded-2xl border p-6 sm:p-10">
          <FlikRolodex items={CHANGELOG_ITEMS} variant="changelog" />
        </div>
      </section>

      {/* Customization playground */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="playground">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Customization playground
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Adjust 3D perspective depth, drum height, drag threshold, and wheel options live.
          </p>
        </div>

        <div className="bg-card grid gap-6 rounded-2xl border p-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="bg-muted/30 flex items-center justify-center rounded-xl border p-4 sm:p-8">
            <FlikRolodex
              cardHeight={cardHeight}
              dragThreshold={dragThreshold}
              enableWheel={enableWheel}
              items={EDITORIAL_ITEMS}
              loop={loop}
              perspectiveDepth={perspectiveDepth}
              showWheel={showWheel}
              variant="editorial"
            />
          </div>

          <div className="flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <FlikSlider
                label="Card height"
                max={320}
                min={200}
                onValueChange={setCardHeight}
                step={8}
                unit="px"
                value={cardHeight}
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
                label="Drag threshold"
                max={100}
                min={24}
                onValueChange={setDragThreshold}
                step={4}
                unit="px"
                value={dragThreshold}
              />
            </div>

            <div className="grid grid-cols-1 gap-2 border-t pt-4 text-xs sm:grid-cols-3 lg:grid-cols-1">
              {[
                { checked: loop, label: "Loop drum", set: setLoop },
                { checked: showWheel, label: "Side thumbwheel", set: setShowWheel },
                { checked: enableWheel, label: "Mouse wheel", set: setEnableWheel },
              ].map((toggle) => (
                <button
                  aria-pressed={toggle.checked}
                  className="bg-muted/50 hover:bg-muted flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 font-medium transition-colors"
                  key={toggle.label}
                  onClick={() => toggle.set(!toggle.checked)}
                  type="button"
                >
                  <span>{toggle.label}</span>
                  <span className="text-blue-600 dark:text-blue-400 font-mono">
                    {toggle.checked ? "ON" : "OFF"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <SnippetBlock code={customSnippet} />
      </section>

      <PropsTable
        description="Props accepted by FlikRolodex."
        props={ROLODEX_PROPS}
      />
    </div>
  );
};
