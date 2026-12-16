"use client";

import { motion, useScroll } from "motion/react";
import { useRef, useState } from "react";

import { CopyButton } from "@/components/site/copy-button";
import { PropsTable, type PropDoc } from "@/components/site/props-table";
import { cn } from "@/lib/utils";
import {
  ContainerScroll,
  type ContainerScrollFrame,
} from "@/registry/flick/container-scroll";
import { FlikSlider } from "@/registry/flick/flik-slider";

const CONTAINER_SCROLL_PROPS: PropDoc[] = [
  {
    default: "—",
    description: "Content rendered inside the 3D rotating display viewport.",
    name: "children",
    required: true,
    type: "ReactNode",
  },
  {
    default: "—",
    description: "Hero headline / eyebrow block rendered above the 3D frame that lifts on scroll.",
    name: "titleComponent",
    type: "ReactNode",
  },
  {
    default: '"device"',
    description: 'Bezel preset: "device" (studio tablet) | "browser" (app window) | "minimal".',
    name: "frame",
    type: "ContainerScrollFrame",
  },
  {
    default: '"app.flick-ui.dev"',
    description: 'Domain label displayed in the top bar when frame="browser".',
    name: "browserLabel",
    type: "string",
  },
  {
    default: "22",
    description: "Initial backward pitch angle in degrees before scrolling levels it to 0°.",
    name: "startAngle",
    type: "number",
  },
  {
    default: "1000",
    description: "CSS perspective depth in pixels applied around the 3D stage.",
    name: "perspective",
    type: "number",
  },
  {
    default: "64",
    description: "Vertical pixel travel for titleComponent during scroll progression.",
    name: "headerTravel",
    type: "number",
  },
  {
    default: "—",
    description: "Optional controlled progress (0–1) to scrub manually instead of listening to scroll.",
    name: "progress",
    type: "number",
  },
  {
    default: "window",
    description: "Optional RefObject for an inner scrollable element when embedded inside a box.",
    name: "scrollContainerRef",
    type: "RefObject<HTMLElement | null>",
  },
  {
    default: "false",
    description: "Expand across the full container width instead of capping at max-w-5xl.",
    name: "fullWidth",
    type: "boolean",
  },
  {
    default: "—",
    description: "Custom class names for the outer section, 3D frame, and inner screen viewport.",
    name: "className / frameClassName / viewportClassName",
    type: "string",
  },
];

const WHERE_TO_USE = [
  {
    badge: "01 · Product Heroes",
    text: "Anchor your SaaS landing page with a tilted product screenshot or live UI canvas that levels flat as visitors scroll down.",
    title: "Above-the-Fold Hero Reveals",
  },
  {
    badge: "02 · Feature Showcases",
    text: "Use frame=\"browser\" to introduce an analytics dashboard, code editor, or AI workspace with natural 3D depth.",
    title: "App & Dashboard Previews",
  },
  {
    badge: "03 · Case Studies",
    text: "Pair editorial photography and a bold titleComponent to give portfolio sections a physical, studio-grade entrance.",
    title: "Portfolio & Case Study Headers",
  },
  {
    badge: "04 · Interactive Tours",
    text: "Pass a controlled progress value from a step indicator or scrub slider to drive the tilt from custom UI controls.",
    title: "Guided Walkthroughs",
  },
];

const MockProductScreen = () => (
  <div className="@container relative flex size-full flex-col justify-between overflow-hidden bg-slate-950 text-white">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      alt="Coastal architectural studio preview"
      className="absolute inset-0 size-full object-cover opacity-55"
      src="/demo/hotel-01.jpg"
    />
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/35"
    />

    <div className="relative flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2.5 @sm:px-6 @sm:py-3">
      <div className="flex min-w-0 items-center gap-2">
        <span className="size-2 shrink-0 rounded-full bg-blue-500" />
        <span className="truncate font-mono text-[11px] font-medium text-white/90 @sm:text-xs">
          studio.flick-ui.dev
        </span>
      </div>
      <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[10px] text-white/80">
        60 FPS
      </span>
    </div>

    <div className="relative grid grid-cols-1 gap-2 p-3 @sm:grid-cols-3 @sm:gap-3 @sm:p-6">
      {[
        { label: "Frame Budget", value: "16.6ms" },
        { label: "Registry Items", value: "163" },
        { label: "Motion", value: "3D Scroll" },
      ].map((stat) => (
        <div
          className="flex items-center justify-between rounded-xl border border-white/15 bg-black/50 px-3 py-2 backdrop-blur-sm @sm:block @sm:p-3.5"
          key={stat.label}
        >
          <p className="font-mono text-[10px] text-white/65 uppercase">
            {stat.label}
          </p>
          <p className="font-mono text-sm font-semibold tracking-tight text-white @sm:mt-1 @sm:font-sans @sm:text-lg">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  </div>
);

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

export const ContainerScrollDemo = () => {
  const scrollBoxRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState<ContainerScrollFrame>("device");
  const { scrollYProgress } = useScroll({ container: scrollBoxRef });

  return (
    <div className="@container flex w-full flex-col items-center gap-3 p-2.5 @sm:gap-4 @sm:p-5">
      <div
        aria-label="Frame styles"
        className="bg-muted/80 inline-flex gap-1 rounded-xl border p-1"
        role="tablist"
      >
        {(["device", "browser", "minimal"] as const).map((item) => (
          <button
            aria-selected={frame === item}
            className={cn(
              "cursor-pointer rounded-lg px-3 py-1 text-xs font-medium capitalize transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
              frame === item
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
            key={item}
            onClick={() => setFrame(item)}
            role="tab"
            type="button"
          >
            {item}
          </button>
        ))}
      </div>

      {/* Inner scrollable viewport (native scrollbar hidden; subtle top bar shows scroll progress) */}
      <div
        className="bg-background relative h-[30rem] w-full overflow-y-auto rounded-xl border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden @sm:h-[35rem] @sm:rounded-2xl"
        ref={scrollBoxRef}
      >
        <div className="sticky top-0 z-30 h-0.5 w-full bg-transparent">
          <motion.div
            className="h-full origin-left bg-blue-500"
            style={{ scaleX: scrollYProgress }}
          />
        </div>

        <div className="text-muted-foreground sticky top-3 z-20 mx-auto w-fit rounded-full border bg-background/90 px-3 py-1 font-mono text-[10px] backdrop-blur-sm">
          Scroll inside this viewport ↓
        </div>

        <div className="pt-6 pb-20 @sm:pt-8 @sm:pb-24">
          <ContainerScroll
            className="py-3 @sm:py-6"
            frame={frame}
            fullWidth
            scrollContainerRef={scrollBoxRef}
            titleComponent={
              <div className="space-y-1.5">
                <p className="font-mono text-[10px] font-medium tracking-wider text-blue-600 uppercase @sm:text-xs dark:text-blue-400">
                  Hero Section
                </p>
                <h3 className="text-xl font-bold tracking-tight @sm:text-3xl">
                  Unfold your product in 3D
                </h3>
              </div>
            }
            viewportClassName="h-[19rem] @sm:h-[22rem]"
          >
            <MockProductScreen />
          </ContainerScroll>
        </div>
      </div>
    </div>
  );
};

export const ContainerScrollDocs = () => {
  const [progress, setProgress] = useState(0.35);
  const [startAngle, setStartAngle] = useState(22);
  const [perspective, setPerspective] = useState(1000);
  const [headerTravel, setHeaderTravel] = useState(64);
  const [frame, setFrame] = useState<ContainerScrollFrame>("browser");

  const customSnippet = `<ContainerScroll
  frame="${frame}"
  startAngle={${startAngle}}
  perspective={${perspective}}
  headerTravel={${headerTravel}}
  titleComponent={
    <h1 className="text-4xl font-bold tracking-tight">
      Ship interfaces with depth
    </h1>
  }
>
  <img src="/dashboard.png" alt="Product preview" className="size-full object-cover" />
</ContainerScroll>`;

  return (
    <div className="flex flex-col gap-12 border-t pt-10">
      {/* How & Where to Use */}
      <section className="flex scroll-mt-24 flex-col gap-5" id="how-to-use">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            How &amp; where to use
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Designed for hero sections and marketing showcases that rotate into flat focus as the page scrolls.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {WHERE_TO_USE.map((item) => (
            <div className="bg-card rounded-2xl border p-5" key={item.title}>
              <span className="text-muted-foreground font-mono text-[11px] uppercase">
                {item.badge}
              </span>
              <h3 className="mt-1.5 text-sm font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Live window-scroll section */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="examples">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Live page-scroll hero
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Scroll the page past this section to watch the browser frame rotate smoothly from 22° to 0°.
          </p>
        </div>

        <div className="bg-card overflow-hidden rounded-2xl border">
          <ContainerScroll
            browserLabel="analytics.flick-ui.dev"
            frame="browser"
            titleComponent={
              <div className="space-y-2">
                <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-0.5 font-mono text-[11px] font-medium text-blue-600 uppercase dark:text-blue-400">
                  Window Scroll
                </span>
                <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Built for marketing heroes
                </h3>
              </div>
            }
          >
            <MockProductScreen />
          </ContainerScroll>
        </div>
      </section>

      {/* Interactive scrub playground */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="playground">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Customization playground
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Scrub simulated scroll progress or adjust perspective depth, tilt angle, and frame bezel live.
          </p>
        </div>

        <div className="bg-card grid gap-6 rounded-2xl border p-4 sm:p-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="bg-muted/30 flex items-center justify-center overflow-hidden rounded-xl border p-3 sm:p-6">
            <ContainerScroll
              className="py-4 sm:py-6"
              frame={frame}
              headerTravel={headerTravel}
              perspective={perspective}
              progress={progress}
              startAngle={startAngle}
              titleComponent={
                <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                  Controlled 3D Scrub
                </h3>
              }
            >
              <MockProductScreen />
            </ContainerScroll>
          </div>

          <div className="flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <FlikSlider
                label="Scroll progress"
                max={1}
                min={0}
                onValueChange={setProgress}
                step={0.02}
                value={progress}
              />
              <FlikSlider
                label="Start pitch angle"
                max={38}
                min={6}
                onValueChange={setStartAngle}
                step={2}
                unit="°"
                value={startAngle}
              />
              <FlikSlider
                label="Perspective depth"
                max={1600}
                min={600}
                onValueChange={setPerspective}
                step={50}
                unit="px"
                value={perspective}
              />
              <FlikSlider
                label="Header travel"
                max={100}
                min={0}
                onValueChange={setHeaderTravel}
                step={4}
                unit="px"
                value={headerTravel}
              />
            </div>

            <div className="border-t pt-4">
              <button
                className="bg-muted/50 hover:bg-muted flex w-full cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors"
                onClick={() =>
                  setFrame((f) =>
                    f === "device" ? "browser" : f === "browser" ? "minimal" : "device"
                  )
                }
                type="button"
              >
                <span>Frame style</span>
                <span className="text-blue-600 dark:text-blue-400 font-mono capitalize">
                  {frame}
                </span>
              </button>
            </div>
          </div>
        </div>

        <SnippetBlock code={customSnippet} />
      </section>

      <PropsTable
        description="Props accepted by ContainerScroll."
        props={CONTAINER_SCROLL_PROPS}
      />
    </div>
  );
};
