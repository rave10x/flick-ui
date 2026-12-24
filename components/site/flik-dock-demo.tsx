"use client";

import {
  ActivityIcon,
  CompassIcon,
  FolderKanbanIcon,
  HomeIcon,
  LayersIcon,
  RocketIcon,
  SettingsIcon,
  SparklesIcon,
  TerminalIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { CopyButton } from "@/components/site/copy-button";
import { PropsTable, type PropDoc } from "@/components/site/props-table";
import { cn } from "@/lib/utils";
import { FlikDock } from "@/registry/flick/flik-dock";
import type {
  FlikDockItem,
  FlikDockOrientation,
  FlikDockVariant,
} from "@/registry/flick/flik-dock";
import { FlikSlider } from "@/registry/flick/flik-slider";

interface WorkspaceSlide {
  badge: string;
  description: string;
  image: string;
  metric: string;
  title: string;
}

const SLIDES: Record<string, WorkspaceSlide> = {
  analytics: {
    badge: "Telemetry",
    description: "Real-time edge latency and interaction frame budgets across regions.",
    image: "/demo/travel-01.jpg",
    metric: "18ms P95 · 60fps",
    title: "Live Performance",
  },
  components: {
    badge: "Registry",
    description: "69 copy-and-paste animated primitives built on Motion and Tailwind.",
    image: "/demo/hotel-02.jpg",
    metric: "@flick/registry",
    title: "Component Index",
  },
  deploy: {
    badge: "3 Queued",
    description: "Preview builds verified with zero type errors and zero layout shift.",
    image: "/demo/nature-10.jpg",
    metric: "v2.4.0 · Ready",
    title: "Edge Deployments",
  },
  home: {
    badge: "Workspace",
    description: "Your landing page hero, navigation dock, and interactive surfaces in one place.",
    image: "/demo/hotel-01.jpg",
    metric: "Active Canvas",
    title: "Design Universe",
  },
  settings: {
    badge: "Preferences",
    description: "Tune spring stiffness, reduced-motion fallbacks, and surface tokens.",
    image: "/demo/home-02.jpg",
    metric: "Theme · Tokens",
    title: "System Controls",
  },
  terminal: {
    badge: "CLI",
    description: "Install any Flik primitive directly into your project with one command.",
    image: "/demo/travel-03.jpg",
    metric: "npx shadcn add",
    title: "Developer CLI",
  },
};

const DOCK_ITEMS: FlikDockItem[] = [
  { icon: <HomeIcon className="size-4" />, id: "home", label: "Home" },
  { icon: <LayersIcon className="size-4" />, id: "components", label: "Components" },
  { icon: <TerminalIcon className="size-4" />, id: "terminal", label: "CLI" },
  {
    badge: 3,
    icon: <RocketIcon className="size-4" />,
    id: "deploy",
    label: "Deploy",
  },
  { icon: <ActivityIcon className="size-4" />, id: "analytics", label: "Analytics" },
  {
    dividerBefore: true,
    icon: <SettingsIcon className="size-4" />,
    id: "settings",
    label: "Settings",
  },
];

const COMPACT_DOCK_ITEMS: FlikDockItem[] = [
  { icon: <CompassIcon className="size-4" />, id: "explore", label: "Explore" },
  { icon: <SparklesIcon className="size-4" />, id: "studio", label: "Studio" },
  { icon: <FolderKanbanIcon className="size-4" />, id: "projects", label: "Projects" },
  {
    dividerBefore: true,
    icon: <SettingsIcon className="size-4" />,
    id: "prefs",
    label: "Preferences",
  },
];

const DOCK_PROPS: PropDoc[] = [
  {
    default: "—",
    description: "Array of dock items (icon, label, optional badge, dividerBefore, href, or onClick).",
    name: "items",
    required: true,
    type: "FlikDockItem[]",
  },
  {
    default: '"glass"',
    description: 'Surface styling preset: "glass" | "solid" | "minimal".',
    name: "variant",
    type: "FlikDockVariant",
  },
  {
    default: '"horizontal"',
    description: 'Layout direction of the dock: "horizontal" | "vertical".',
    name: "orientation",
    type: "FlikDockOrientation",
  },
  {
    default: "44",
    description: "Resting icon tile size in pixels.",
    name: "baseSize",
    type: "number",
  },
  {
    default: "68",
    description: "Peak icon size in pixels when directly under the pointer.",
    name: "magnification",
    type: "number",
  },
  {
    default: "140",
    description: "Pointer influence radius in pixels for neighboring icon wave scaling.",
    name: "distance",
    type: "number",
  },
  {
    default: "—",
    description: "Controlled active item id (displays the spring-animated active dot).",
    name: "activeId",
    type: "string",
  },
  {
    default: "first item",
    description: "Initial active item id when uncontrolled.",
    name: "defaultActiveId",
    type: "string",
  },
  {
    default: "true",
    description: "Show floating tooltips on pointer hover and keyboard focus.",
    name: "showTooltips",
    type: "boolean",
  },
  {
    default: "—",
    description: "Callback fired when an item is selected.",
    name: "onActiveChange",
    type: "(id, item) => void",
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

export const FlikDockDemo = () => {
  const [active, setActive] = useState("home");
  const [variant, setVariant] = useState<FlikDockVariant>("glass");
  const slide = SLIDES[active] ?? SLIDES.home;

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-6">
      <div className="bg-muted/80 inline-flex gap-1 rounded-xl border p-1" role="tablist">
        {(["glass", "solid", "minimal"] as const).map((v) => (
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

      {/* Modern landing page stage previewing active dock selection */}
      <div className="bg-background relative flex w-full flex-col items-center justify-between gap-6 overflow-hidden rounded-2xl border p-5 shadow-sm sm:p-7">
        <AnimatePresence mode="wait">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="grid w-full items-center gap-5 sm:grid-cols-[1.15fr_0.85fr]"
            exit={{ opacity: 0, y: -6 }}
            initial={{ opacity: 0, y: 8 }}
            key={active}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex flex-col gap-2 text-left">
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-blue-600 uppercase dark:text-blue-400">
                  {slide.badge}
                </span>
                <span className="text-muted-foreground font-mono text-[11px]">
                  {slide.metric}
                </span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight">{slide.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {slide.description}
              </p>
            </div>

            <div className="bg-muted relative aspect-[16/10] w-full overflow-hidden rounded-xl border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={slide.title}
                className="size-full object-cover"
                src={slide.image}
              />
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="max-w-full pt-4">
          <FlikDock
            activeId={active}
            items={DOCK_ITEMS}
            onActiveChange={setActive}
            variant={variant}
          />
        </div>
      </div>

      <p className="text-muted-foreground text-center font-mono text-[11px]">
        Sweep pointer for wave magnification · Click or use Arrow keys to switch view
      </p>
    </div>
  );
};

export const FlikDockDocs = () => {
  const [baseSize, setBaseSize] = useState(44);
  const [magnification, setMagnification] = useState(68);
  const [distance, setDistance] = useState(140);
  const [orientation, setOrientation] =
    useState<FlikDockOrientation>("horizontal");
  const [showTooltips, setShowTooltips] = useState(true);

  const customSnippet = `<FlikDock
  items={dockItems}
  variant="glass"
  orientation="${orientation}"
  baseSize={${baseSize}}
  magnification={${magnification}}
  distance={${distance}}
  showTooltips={${showTooltips}}
/>`;

  return (
    <div className="flex flex-col gap-12 border-t pt-10">
      {/* Orientation & surface examples */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="examples">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Horizontal &amp; vertical docks
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Works as a bottom floating bar on landing pages or as a vertical rail inside dashboards.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="bg-card flex min-h-56 flex-col items-center justify-between gap-4 rounded-2xl border p-6">
            <span className="text-muted-foreground self-start font-mono text-xs uppercase">
              Minimal horizontal
            </span>
            <FlikDock items={COMPACT_DOCK_ITEMS} variant="minimal" />
            <span className="text-muted-foreground font-mono text-[11px]">
              Zero backdrop blur · crisp hairline border
            </span>
          </div>

          <div className="bg-card flex min-h-56 items-center justify-between gap-4 rounded-2xl border p-6">
            <FlikDock
              items={COMPACT_DOCK_ITEMS}
              orientation="vertical"
              variant="solid"
            />
            <div className="flex flex-1 flex-col gap-1.5 text-right">
              <span className="text-muted-foreground font-mono text-xs uppercase">
                Vertical rail
              </span>
              <p className="text-sm font-medium">Side-anchored navigation</p>
              <p className="text-muted-foreground text-xs">
                Icons lift rightward with side tooltips and Up/Down keyboard navigation.
              </p>
            </div>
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
            Tune resting icon size, peak magnification, wave radius, and orientation live.
          </p>
        </div>

        <div className="bg-card grid grid-cols-1 gap-6 rounded-2xl border p-3 sm:p-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="bg-muted/30 flex min-h-72 min-w-0 items-center justify-center rounded-xl border p-2 sm:p-6">
            <FlikDock
              baseSize={baseSize}
              distance={distance}
              items={DOCK_ITEMS}
              magnification={Math.max(baseSize, magnification)}
              orientation={orientation}
              showTooltips={showTooltips}
            />
          </div>

          <div className="flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <FlikSlider
                label="Base icon size"
                max={56}
                min={34}
                onValueChange={setBaseSize}
                step={2}
                unit="px"
                value={baseSize}
              />
              <FlikSlider
                label="Peak magnification"
                max={88}
                min={48}
                onValueChange={setMagnification}
                step={2}
                unit="px"
                value={magnification}
              />
              <FlikSlider
                label="Influence radius"
                max={220}
                min={80}
                onValueChange={setDistance}
                step={10}
                unit="px"
                value={distance}
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 border-t pt-4 text-xs">
              <button
                className="bg-muted/50 hover:bg-muted flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 font-medium transition-colors"
                onClick={() =>
                  setOrientation((o) =>
                    o === "horizontal" ? "vertical" : "horizontal"
                  )
                }
                type="button"
              >
                <span>Orientation</span>
                <span className="text-blue-600 dark:text-blue-400 font-mono">
                  {orientation}
                </span>
              </button>

              <button
                aria-pressed={showTooltips}
                className="bg-muted/50 hover:bg-muted flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 font-medium transition-colors"
                onClick={() => setShowTooltips((s) => !s)}
                type="button"
              >
                <span>Tooltips</span>
                <span className="text-blue-600 dark:text-blue-400 font-mono">
                  {showTooltips ? "ON" : "OFF"}
                </span>
              </button>
            </div>
          </div>
        </div>

        <SnippetBlock code={customSnippet} />
      </section>

      <PropsTable
        description="Props accepted by FlikDock."
        props={DOCK_PROPS}
      />
    </div>
  );
};
