import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ContainerScrollDemo, ContainerScrollDocs } from "@/components/site/container-scroll-demo";
import { FlapDemo } from "@/components/site/flap-demo";
import { Flik404Demo, Flik404Docs } from "@/components/site/flik-404-demo";
import { FlikCardsDemo, FlikCardsDocs } from "@/components/site/flik-cards-demo";
import { FlikDockDemo, FlikDockDocs } from "@/components/site/flik-dock-demo";
import { FlikRolodexDemo, FlikRolodexDocs } from "@/components/site/flik-rolodex-demo";
import { FlikShutterDemo, FlikShutterDocs } from "@/components/site/flik-shutter-demo";
import { FlikSliderDemo, FlikSliderDocs } from "@/components/site/flik-slider-demo";
import { FlikStackDemo, FlikStackDocs } from "@/components/site/flik-stack-demo";
import { FlikWaveformDemo, FlikWaveformDocs } from "@/components/site/flik-waveform-demo";
import { FluidNotchDemo, FluidNotchDocs } from "@/components/site/fluid-notch-demo";
import { GaugeDemo } from "@/components/site/gauge-demo";
import { HoldDemo, HoldKineticDemo, HoldRadialDemo } from "@/components/site/hold-demo";
import { Replay } from "@/components/site/replay";
import { IslandDemo } from "@/components/site/island-demo";
import { LampDemo } from "@/components/site/lamp-demo";
import { LiquidDemo } from "@/components/site/liquid-demo";
import { LockDemo } from "@/components/site/lock-demo";
import { MorphDemo } from "@/components/site/morph-demo";
import { OdometerDemo } from "@/components/site/odometer-demo";
import { RadialDemo } from "@/components/site/radial-demo";
import { ScratchDemo } from "@/components/site/scratch-demo";
import { SlotDemo } from "@/components/site/slot-demo";
import { ToastDemo } from "@/components/site/toast-demo";
import { BLUEPRINT_SRC } from "@/lib/blueprint";
import { CalloutLink } from "@/registry/flick/callout-link";
import { DimensionType } from "@/registry/flick/dimension-type";
import { DraftingCanvas } from "@/registry/flick/drafting-canvas";
import { FuseButton } from "@/registry/flick/fuse-button";
import { CartQuantityStepper } from "@/registry/flick/cart-quantity-stepper";
import { CommerceStoryStrip } from "@/registry/flick/commerce-story-strip";
import { ProductSwatchCard } from "@/registry/flick/product-swatch-card";
import { ShippingProgressBar } from "@/registry/flick/shipping-progress-bar";
import { GlassOtp } from "@/registry/flick/glass-otp";
import { IsoIllustrationGallery } from "@/registry/flick/iso-illustrations";
import { SafetySwitch } from "@/registry/flick/safety-switch";
import { TumblerPin } from "@/registry/flick/tumbler-pin";
import { VernierScrubber } from "@/registry/flick/vernier-scrubber";
import { BlurText } from "@/registry/flick/blur-text";
import { BounceCards } from "@/registry/flick/bounce-cards";
import { CardSwap } from "@/registry/flick/card-swap";
import { ClickSpark } from "@/registry/flick/click-spark";
import { FlowingMenu } from "@/registry/flick/flowing-menu";
import { GlareHover } from "@/registry/flick/glare-hover";
import { MagnetLines } from "@/registry/flick/magnet-lines";
import { ScrollFloat } from "@/registry/flick/scroll-float";
import { ScrollReveal } from "@/registry/flick/scroll-reveal";
import { ShinyText } from "@/registry/flick/shiny-text";
import { SplitText } from "@/registry/flick/split-text";
import { StarBorder } from "@/registry/flick/star-border";
import { TiltedCard } from "@/registry/flick/tilted-card";
import { FoilTestimonialDeck } from "@/registry/flick/foil-testimonial";
import { GlyphLottery } from "@/registry/flick/glyph-lottery";
import { LampHero } from "@/registry/flick/lamp-hero";
import { LayerStack } from "@/registry/flick/layer-stack";
import { OrbitalType } from "@/registry/flick/orbital-type";
import { SheenCard } from "@/registry/flick/sheen-card";
import { FilterGallery } from "@/registry/flick/filter-gallery";
import { ImageTrail } from "@/registry/flick/image-trail";
import { MorphMask } from "@/registry/flick/morph-mask";
import { MosaicReveal } from "@/registry/flick/mosaic-reveal";
import { PinBoard } from "@/registry/flick/pin-board";
import { RippleGrid } from "@/registry/flick/ripple-grid";
import { ApertureReveal } from "@/registry/flick/aperture-reveal";
import { DarkroomDevelop } from "@/registry/flick/darkroom-develop";
import { DayScrub } from "@/registry/flick/day-scrub";
import { DealSpread } from "@/registry/flick/deal-spread";
import { FlipbookScrub } from "@/registry/flick/flipbook-scrub";
import { FocusPull } from "@/registry/flick/focus-pull";
import { PhotoOrbit } from "@/registry/flick/photo-orbit";
import { AvatarFan } from "@/registry/flick/avatar-fan";
import { DirectionalButton } from "@/registry/flick/directional-button";
import { DateStrip } from "@/registry/flick/date-strip";
import { ElasticTabs } from "@/registry/flick/elastic-tabs";
import { FoldAccordion } from "@/registry/flick/fold-accordion";
import { HotspotImage } from "@/registry/flick/hotspot-image";
import { Hourglass } from "@/registry/flick/hourglass";
import { KeyCap } from "@/registry/flick/key-cap";
import { Knob } from "@/registry/flick/knob";
import { Loupe } from "@/registry/flick/loupe";
import { MorphDialog } from "@/registry/flick/morph-dialog";
import { NotificationStack } from "@/registry/flick/notification-stack";
import { PeelCard } from "@/registry/flick/peel-card";
import { ReorderList } from "@/registry/flick/reorder-list";
import { RubberSlider } from "@/registry/flick/rubber-slider";
import { RulerPicker } from "@/registry/flick/ruler-picker";
import { ScrollVelocityText } from "@/registry/flick/scroll-velocity-text";
import { SlideToConfirm } from "@/registry/flick/slide-to-confirm";
import { SwipeDeck } from "@/registry/flick/swipe-deck";
import { TearTicket } from "@/registry/flick/tear-ticket";

export interface Demo {
  bleed?: boolean;
  node: ReactNode;
  sections?: ReactNode;
  usage: string;
}

const PROJECTS = [
  ["Northwind Redesign", "Brand system and web, 12 screens", "from-blue-600 to-sky-700"],
  ["Harbor Analytics", "Dashboard for shipping data", "from-sky-600 to-teal-700"],
  ["Atlas Mobile", "Travel companion for iOS", "from-slate-700 to-blue-800"],
  ["Pulse Health", "Patient portal and booking", "from-blue-700 to-slate-800"],
];

const DeckCard = ({ title, note, tone }: { note: string; title: string; tone: string }) => (
  <div className="flex size-full flex-col">
    <div className={`h-28 bg-gradient-to-br ${tone}`} />
    <div className="flex flex-1 flex-col justify-center gap-1 p-4">
      <p className="font-semibold">{title}</p>
      <p className="text-muted-foreground text-sm">{note}</p>
    </div>
  </div>
);

export const demos: Record<string, Demo> = {
  "aperture-reveal": {
    node: <ApertureReveal image="/demo/hotel-02.jpg" />,
    usage: `import { ApertureReveal } from "@/components/ui/aperture-reveal";

<ApertureReveal image="/photo.jpg" blades={7} auto />`,
  },
  "darkroom-develop": {
    node: <DarkroomDevelop image="/demo/nature-04.jpg" seconds={5} />,
    usage: `import { DarkroomDevelop } from "@/components/ui/darkroom-develop";

<DarkroomDevelop image="/photo.jpg" seconds={5} />`,
  },
  "container-scroll": {
    bleed: true,
    node: <ContainerScrollDemo />,
    sections: <ContainerScrollDocs />,
    usage: `import { ContainerScroll } from "@/components/ui/container-scroll";

export function HeroSection() {
  return (
    <ContainerScroll
      frame="device"
      titleComponent={
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Unfold your product in 3D
        </h1>
      }
    >
      <img
        src="/dashboard.png"
        alt="Product showcase"
        className="size-full object-cover"
      />
    </ContainerScroll>
  );
}`,
  },
  "day-scrub": {
    node: <DayScrub photos={["hotel-01", "hotel-03", "hotel-02", "hotel-05"].map((name) => `/demo/${name}.jpg`)} />,
    usage: `import { DayScrub } from "@/components/ui/day-scrub";

// Photos in time order: day, sunset, dusk, night.
<DayScrub photos={["/day.jpg", "/sunset.jpg", "/dusk.jpg", "/night.jpg"]} />`,
  },
  "deal-spread": {
    node: <DealSpread photos={["travel-01", "travel-09", "travel-06", "nature-04", "travel-15"].map((name) => `/demo/${name}.jpg`)} />,
    usage: `import { DealSpread } from "@/components/ui/deal-spread";

<DealSpread photos={["/a.jpg", "/b.jpg", "/c.jpg", "/d.jpg", "/e.jpg"]} />`,
  },
  "flipbook-scrub": {
    node: <FlipbookScrub frames={["/demo/nature-00.jpg"]} />,
    usage: `import { FlipbookScrub } from "@/components/ui/flipbook-scrub";

// One photo: a push-in zoom burst.
<FlipbookScrub frames={["/photo.jpg"]} zoomFrames={18} />

// Several photos: flip through them.
<FlipbookScrub frames={["/1.jpg", "/2.jpg", "/3.jpg"]} />`,
  },
  "focus-pull": {
    node: <FocusPull image="/demo/travel-09.jpg" />,
    usage: `import { FocusPull } from "@/components/ui/focus-pull";

<FocusPull image="/photo.jpg" />`,
  },
  "photo-orbit": {
    bleed: true,
    node: (
      <PhotoOrbit photos={["travel-01", "travel-09", "travel-06", "nature-04", "travel-15", "travel-11", "nature-14", "travel-03"].map((name) => `/demo/${name}.jpg`)}>
        <h3 className="text-4xl font-bold tracking-tight">Around the world</h3>
      </PhotoOrbit>
    ),
    usage: `import { PhotoOrbit } from "@/components/ui/photo-orbit";

<PhotoOrbit photos={["/a.jpg", "/b.jpg", "/c.jpg"]} period={28}>
  <h2>Around the world</h2>
</PhotoOrbit>`,
  },
  "filter-gallery": {
    node: (
      <FilterGallery
        photos={[
          { category: "Travel", src: "/demo/travel-09.jpg", title: "Kyoto" },
          { category: "Nature", src: "/demo/nature-04.jpg", title: "Turquoise lake" },
          { category: "Coffee", src: "/demo/food-18.jpg", title: "Pour-over" },
          { category: "Travel", src: "/demo/travel-07.jpg", title: "Paris" },
          { category: "Nature", src: "/demo/nature-14.jpg", title: "Misty pines" },
          { category: "Coffee", src: "/demo/food-17.jpg", title: "Cappuccino" },
          { category: "Travel", src: "/demo/travel-15.jpg", title: "Agra" },
          { category: "Nature", src: "/demo/nature-06.jpg", title: "Beach sunset" },
        ]}
      />
    ),
    usage: `import { FilterGallery } from "@/components/ui/filter-gallery";

<FilterGallery
  photos={[
    { category: "Travel", src: "/kyoto.jpg", title: "Kyoto" },
    { category: "Nature", src: "/lake.jpg", title: "Lake" },
  ]}
/>`,
  },
  "image-trail": {
    bleed: true,
    node: (
      <ImageTrail
        className="flex h-[22rem] w-full items-center justify-center"
        images={["travel-01", "travel-09", "travel-06", "nature-04", "travel-15", "nature-14"].map((name) => `/demo/${name}.jpg`)}
      >
        <p className="text-muted-foreground relative z-0 text-lg font-medium select-none">Move your cursor around</p>
      </ImageTrail>
    ),
    usage: `import { ImageTrail } from "@/components/ui/image-trail";

<ImageTrail images={["/a.jpg", "/b.jpg", "/c.jpg"]} spacing={90}>
  <p>Move your cursor around</p>
</ImageTrail>`,
  },
  "morph-mask": {
    node: <MorphMask images={["travel-15", "nature-14", "food-18", "travel-01"].map((name) => `/demo/${name}.jpg`)} />,
    usage: `import { MorphMask } from "@/components/ui/morph-mask";

<MorphMask images={["/a.jpg", "/b.jpg", "/c.jpg"]} />`,
  },
  "mosaic-reveal": {
    node: <MosaicReveal images={["travel-09", "nature-04", "hotel-02"].map((name) => `/demo/${name}.jpg`)} />,
    usage: `import { MosaicReveal } from "@/components/ui/mosaic-reveal";

<MosaicReveal images={["/a.jpg", "/b.jpg", "/c.jpg"]} cols={8} rows={5} />`,
  },
  "pin-board": {
    node: (
      <PinBoard
        photos={[
          { caption: "Packing day", src: "/demo/travel-00.jpg" },
          { caption: "Green cliffs", src: "/demo/nature-03.jpg" },
          { caption: "The falls", src: "/demo/nature-11.jpg" },
          { caption: "Sunset, 6 pm", src: "/demo/nature-16.jpg" },
          { caption: "Up the ridge", src: "/demo/travel-13.jpg" },
          { caption: "City light", src: "/demo/travel-04.jpg" },
        ]}
      />
    ),
    usage: `import { PinBoard } from "@/components/ui/pin-board";

<PinBoard grid={24} photos={[{ src: "/a.jpg", caption: "Packing day" }]} />`,
  },
  "ripple-grid": {
    node: <RippleGrid image="/demo/nature-00.jpg" />,
    usage: `import { RippleGrid } from "@/components/ui/ripple-grid";

<RippleGrid image="/valley.jpg" cols={10} rows={6} />`,
  },
  "blur-text": {
    node: (
      <Replay>
        <BlurText className="justify-center text-4xl font-semibold tracking-tight" text="Isn't this so cool?!" />
      </Replay>
    ),
    usage: `import { BlurText } from "@/components/ui/blur-text";

<BlurText text="Isn't this so cool?!" by="word" direction="top" delay={120} />`,
  },
  "bounce-cards": {
    node: (
      <BounceCards
        images={["travel-01", "travel-09", "travel-06", "nature-04", "travel-15"].map((name) => ({ src: `/demo/${name}.jpg` }))}
      />
    ),
    usage: `import { BounceCards } from "@/components/ui/bounce-cards";

<BounceCards images={[{ src: "/a.jpg" }, { src: "/b.jpg" }, { src: "/c.jpg" }]} />`,
  },
  "card-swap": {
    node: (
      <CardSwap
        cards={[
          ["nature-14", "Forest"],
          ["nature-04", "Lake"],
          ["nature-10", "Desert"],
          ["nature-17", "Alps"],
        ].map(([name, title]) => (
          <div className="relative size-full" key={name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="size-full object-cover" src={`/demo/${name}.jpg`} />
            <span className="absolute bottom-3 left-3 rounded-full bg-slate-950/70 px-3 py-1 text-sm font-medium text-white backdrop-blur">
              {title}
            </span>
          </div>
        ))}
      />
    ),
    usage: `import { CardSwap } from "@/components/ui/card-swap";

<CardSwap interval={3200} cards={[<Card key="a" />, <Card key="b" />, <Card key="c" />]} />`,
  },
  "click-spark": {
    node: (
      <ClickSpark className="flex h-56 w-full max-w-sm cursor-pointer items-center justify-center rounded-2xl border border-dashed">
        <p className="text-muted-foreground text-sm select-none">Click anywhere in this box</p>
      </ClickSpark>
    ),
    usage: `import { ClickSpark } from "@/components/ui/click-spark";

<ClickSpark color="#38bdf8" count={8} radius={26}>
  <button>Click me</button>
</ClickSpark>`,
  },
  "flowing-menu": {
    bleed: true,
    node: (
      <div className="w-full">
        <FlowingMenu
          items={[
            { image: "/demo/travel-09.jpg", text: "Travel" },
            { image: "/demo/nature-14.jpg", text: "Nature" },
            { image: "/demo/food-18.jpg", text: "Coffee" },
            { image: "/demo/home-02.jpg", text: "Interiors" },
          ]}
        />
      </div>
    ),
    usage: `import { FlowingMenu } from "@/components/ui/flowing-menu";

<FlowingMenu
  items={[
    { text: "Travel", image: "/travel.jpg", href: "/travel" },
    { text: "Nature", image: "/nature.jpg", href: "/nature" },
  ]}
/>`,
  },
  "glare-hover": {
    node: (
      <GlareHover className="rounded-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="A turquoise lake with a boat" className="h-64 w-80 object-cover" src="/demo/nature-04.jpg" />
      </GlareHover>
    ),
    usage: `import { GlareHover } from "@/components/ui/glare-hover";

<GlareHover className="rounded-2xl">
  <img src="/photo.jpg" alt="" />
</GlareHover>`,
  },
  "magnet-lines": {
    node: <MagnetLines />,
    usage: `import { MagnetLines } from "@/components/ui/magnet-lines";

<MagnetLines rows={9} columns={9} lineHeight={34} baseAngle={-10} />`,
  },
  "scroll-float": {
    node: <ScrollFloat className="text-6xl font-bold tracking-tight">Scroll float</ScrollFloat>,
    usage: `import { ScrollFloat } from "@/components/ui/scroll-float";

<ScrollFloat className="text-6xl font-bold">Scroll float</ScrollFloat>`,
  },
  "scroll-reveal": {
    node: (
      <ScrollReveal className="max-w-xl text-3xl leading-snug font-semibold tracking-tight">
        Words sharpen one by one as you scroll through this paragraph, so the eye follows the story.
      </ScrollReveal>
    ),
    usage: `import { ScrollReveal } from "@/components/ui/scroll-reveal";

<ScrollReveal className="text-3xl font-semibold">
  Words sharpen one by one as you scroll through this paragraph.
</ScrollReveal>`,
  },
  "shiny-text": {
    node: <ShinyText className="text-4xl font-bold tracking-tight" text="Just some shiny text!" />,
    usage: `import { ShinyText } from "@/components/ui/shiny-text";

<ShinyText text="Just some shiny text!" speed={2.5} pauseOnHover />`,
  },
  "split-text": {
    node: (
      <Replay>
        <SplitText className="text-6xl font-bold tracking-tight" text="Hello, Flick!" />
      </Replay>
    ),
    usage: `import { SplitText } from "@/components/ui/split-text";

<SplitText text="Hello, Flick!" by="char" delay={30} trigger="view" />`,
  },
  "star-border": {
    node: <StarBorder>Get started</StarBorder>,
    usage: `import { StarBorder } from "@/components/ui/star-border";

<StarBorder color="#38bdf8" speed={5}>Get started</StarBorder>`,
  },
  "lamp-hero": {
    node: (
      <LampHero description="Components you copy into your project and own from then on." eyebrow="Now in beta" title="Build interfaces that glow">
        <a className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-900" href="#">Get started</a>
        <a className="rounded-xl border border-white/20 px-5 py-2.5 text-sm font-semibold text-white" href="#">Read the docs</a>
      </LampHero>
    ),
    usage: `import { LampHero } from "@/components/ui/lamp-hero";

<LampHero
  eyebrow="Now in beta"
  title="Build interfaces that glow"
  description="Components you copy into your project."
  color="#38bdf8"
>
  <a href="/start">Get started</a>
</LampHero>`,
  },
  "layer-stack": {
    node: <LayerStack />,
    usage: `import { LayerStack } from "@/components/ui/layer-stack";

// The default five layers
<LayerStack />

// Or your own, bottom layer first
<LayerStack
  layers={[
    { name: "Background", color: "#38bdf8", content: <Grid /> },
    { name: "Content", color: "#fbbf24", content: <Card /> },
  ]}
/>`,
  },
  "flik-404": {
    bleed: true,
    node: <Flik404Demo />,
    sections: <Flik404Docs />,
    usage: `// app/not-found.tsx
import { Flik404 } from "@/components/ui/flik-404";

export default function NotFound() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center py-8">
      <Flik404 variant="editorial" />
    </main>
  );
}`,
  },
  "flik-cards": {
    node: <FlikCardsDemo />,
    sections: <FlikCardsDocs />,
    usage: `import { FlikCard } from "@/components/ui/flik-cards";

export function CardsGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <FlikCard
        variant="crosshair"
        badge="Crosshair"
        title="Precision Perimeter"
        description="Pointer-tracking perimeter beam and corner brackets."
        footer="Blueprint"
      />
      <FlikCard
        variant="prism"
        badge="Prism"
        image="/demo/travel-03.jpg"
        title="Refraction Showcase"
        description="Diagonal light sweep with 3D tilt over photography."
      />
    </div>
  );
}`,
  },
  "flik-dock": {
    node: <FlikDockDemo />,
    sections: <FlikDockDocs />,
    usage: `import { HomeIcon, LayersIcon, SettingsIcon } from "lucide-react";
import { FlikDock } from "@/components/ui/flik-dock";

const items = [
  { id: "home", label: "Home", icon: <HomeIcon className="size-4" /> },
  { id: "blocks", label: "Components", icon: <LayersIcon className="size-4" /> },
  { id: "settings", label: "Settings", icon: <SettingsIcon className="size-4" />, dividerBefore: true },
];

export function Example() {
  return <FlikDock items={items} defaultActiveId="home" />;
}`,
  },
  "flik-rolodex": {
    node: <FlikRolodexDemo />,
    sections: <FlikRolodexDocs />,
    usage: `import { FlikRolodex } from "@/components/ui/flik-rolodex";

const items = [
  {
    id: "northwind",
    badge: "Case Study",
    title: "Courtyard Hospitality",
    subtitle: "Northwind Studio",
    description: "Checkout telemetry rebuilt with zero-jitter spring transitions.",
    image: "/demo/hotel-01.jpg",
    meta: "2026 · Design System",
  },
  {
    id: "alpine",
    badge: "Field Report",
    title: "Blue Hour Cartography",
    subtitle: "Ridgeway Labs",
    description: "Offline-first field notebook across low-bandwidth links.",
    image: "/demo/travel-03.jpg",
    meta: "2026 · Mobile & Web",
  },
];

export function Example() {
  return <FlikRolodex items={items} variant="editorial" />;
}`,
  },
  "flik-shutter": {
    node: <FlikShutterDemo />,
    sections: <FlikShutterDocs />,
    usage: `import { FlikShutter } from "@/components/ui/flik-shutter";

export function Example() {
  return (
    <FlikShutter
      frontImage="/demo/hotel-01.jpg"
      backImage="/demo/travel-03.jpg"
      frontBadge="Daylight"
      backBadge="Blue Hour"
      frontTitle="Coastal Courtyard"
      backTitle="Blue Hour Ridgeline"
      mode="peek"
      slats={10}
    />
  );
}`,
  },
  "flik-slider": {
    node: <FlikSliderDemo />,
    sections: <FlikSliderDocs />,
    usage: `import { FlikSlider } from "@/components/ui/flik-slider";

<FlikSlider
  label="Perspective depth"
  min={600}
  max={1800}
  step={50}
  unit="px"
  value={depth}
  onValueChange={setDepth}
/>`,
  },
  "flik-waveform": {
    node: <FlikWaveformDemo />,
    sections: <FlikWaveformDocs />,
    usage: `import { FlikWaveform } from "@/components/ui/flik-waveform";

export function Example() {
  return (
    <FlikWaveform
      title="Morning Standup Brief"
      subtitle="Design Critique · Note 04"
      duration={38}
      variant="player"
    />
  );
}`,
  },
  "flik-stack": {
    node: <FlikStackDemo />,
    sections: <FlikStackDocs />,
    usage: `import { FlikStack } from "@/components/ui/flik-stack";

const cards = [
  {
    id: "hotel-01",
    badge: "Architecture",
    title: "Courtyard Light",
    subtitle: "Studio Monograph",
    description: "Timber louvers and warm limestone framing coastal light.",
    image: "/demo/hotel-01.jpg",
    meta: "Series 01 · Plate 04",
  },
  {
    id: "travel-03",
    badge: "Field Note",
    title: "Blue Hour Valley",
    subtitle: "Northern Ridge",
    description: "High-altitude ridgelines recorded just before dusk.",
    image: "/demo/travel-03.jpg",
    meta: "Series 02 · Alpine",
  },
];

export function Example() {
  return (
    <FlikStack
      variant="default"
      loop
      items={cards}
      onDismiss={(item, index, direction) => console.log(item.title, direction)}
    />
  );
}`,
  },
  "sheen-card": {
    node: (
      <div className="grid w-full gap-8 sm:grid-cols-2">
        <SheenCard tone="titanium">
          <div className="flex items-start justify-between">
            <span className="text-lg font-semibold tracking-tight">Flick</span>
            <span className="rounded-full border border-white/30 px-2.5 py-0.5 text-[11px] font-medium tracking-widest uppercase">Platinum</span>
          </div>
          <div>
            <p className="font-mono text-base tracking-[0.16em] whitespace-nowrap">•••• •••• 4242</p>
            <p className="mt-1 text-sm text-white/70">Nora Lindqvist</p>
          </div>
        </SheenCard>
        <div className="rounded-3xl bg-gradient-to-br from-sky-500 via-blue-600 to-teal-400 p-6">
          <SheenCard tone="glass">
            <div className="flex items-start justify-between">
              <span className="text-lg font-semibold tracking-tight">Flick</span>
              <span className="text-xs tracking-widest uppercase opacity-80">Glass</span>
            </div>
            <div>
              <p className="font-mono text-base tracking-[0.16em] whitespace-nowrap">•••• •••• 0917</p>
              <p className="mt-1 text-sm text-white/75">Alex Morgan</p>
            </div>
          </SheenCard>
        </div>
      </div>
    ),
    usage: `import { SheenCard } from "@/components/ui/sheen-card";

<SheenCard tone="titanium" tilt={12}>
  <span>Flick</span>
  <p>•••• •••• 4242</p>
</SheenCard>

// tone: "titanium" | "gold" | "obsidian" | "glass"`,
  },
  "orbital-type": {
    node: <OrbitalType rings={["Ideas in orbit"]} />,
    usage: `import { OrbitalType } from "@/components/ui/orbital-type";

// One phrase repeats from pole to pole
<OrbitalType rings={["Ideas in orbit"]} />

// Or mix lines, tint one, and tune it
<OrbitalType
  rings={["Design in motion", { text: "Springs and inertia", accent: true }, "Built by hand"]}
  tilt={18}
  density={1}
  tone="dark"
  autoSpin={14}
  accent="#2563eb"
/>`,
  },
  "glyph-lottery": {
    node: <GlyphLottery text="FLICK" />,
    usage: `import { GlyphLottery } from "@/components/ui/glyph-lottery";

<GlyphLottery
  text="WINNER"
  trigger="view"
  drawMs={420}
  onComplete={() => console.log("drawn")}
/>`,
  },
  "morph-status": {
    node: <MorphDemo />,
    usage: `import { MorphStatus } from "@/components/ui/morph-status";

<MorphStatus
  phrases={["Reading your files", "Finding the patterns", "Drafting the summary"]}
  interval={2400}
  done={finished}
  doneText="Report ready"
/>`,
  },
  "fluid-notch": {
    node: <FluidNotchDemo />,
    sections: <FluidNotchDocs />,
    usage: `import { FluidNotch } from "@/components/ui/fluid-notch";

const questions = [
  {
    id: "pace",
    category: "Onboarding",
    prompt: "How did the setup flow feel?",
    options: ["Effortless", "Took a moment", "Needs trimming"],
  },
  {
    id: "ship",
    category: "Ship Check",
    prompt: "Approve this build for production?",
    options: ["Ready to ship", "One more pass"],
  },
];

export function Example() {
  return (
    <FluidNotch
      title="Quick review"
      questions={questions}
      onAnswer={(q, answer, remaining) => console.log(q.id, answer, remaining)}
    />
  );
}`,
  },
  "hotspot-image": {
    node: (
      <div className="w-full max-w-xl">
        <HotspotImage
          alt="Hardware inspection preview"
          spots={[
            { id: "gpio", label: "40-pin GPIO", meta: "3.3V logic", detail: "Standard header for HATs, SPI, I2C and PWM channels.", x: 33, y: 31 },
            { id: "soc", label: "BCM2712 Compute", meta: "2.4 GHz quad-core", detail: "ARM Cortex-A76 compute core with PCIe 2.0 lane.", x: 49, y: 40 },
            { id: "lidar", label: "360° ToF LiDAR", meta: "12 m range", detail: "Brushless optical rangefinder over UART / USB.", x: 75, y: 60 },
          ]}
          src="/trace-assets/hero-carrier.jpg"
        />
      </div>
    ),
    usage: `import { HotspotImage } from "@/components/ui/hotspot-image";

<HotspotImage
  src="/board.jpg"
  alt="Controller board"
  spots={[
    { id: "gpio", label: "40-pin GPIO", meta: "3.3V", detail: "SPI, I2C & PWM header", x: 28, y: 24 },
  ]}
/>`,
  },
  "foil-testimonial": {
    node: (
      <FoilTestimonialDeck
        autoPlay={4500}
        items={[
          {
            avatar: "/demo/person-01.jpg",
            back: {
              body: "Simplified checkout from four steps to one, added saved-cart recovery, and rebuilt product pages for mobile speed.",
              eyebrow: "Case note · 6 weeks",
              footer: "Hearth & Form · Q3 launch",
              headline: "2.1x checkout conversion",
            },
            company: "Hearth & Form",
            metric: { label: "increase in repeat orders after the rebuild", suffix: "%", value: 212 },
            name: "Priya Nair",
            quote: "They rebuilt our funnel end to end. **Conversion doubled** and our repeat rate finally followed. Easiest agency decision we have made.",
            role: "Founder",
          },
          {
            avatar: "/demo/person-02.jpg",
            back: {
              body: "Replaced client-side waterfalls with edge-cached routes, trimmed JS payload by 62%, and cut support tickets in half.",
              eyebrow: "Performance audit",
              footer: "Northgate Labs · Core Web Vitals",
              headline: "0.4s median LCP",
            },
            company: "Northgate Labs",
            metric: { label: "faster page loads across the site", suffix: "x", value: 3 },
            name: "Tomas Herrera",
            quote: "Pages that took **three seconds now load instantly**. Our support inbox went quiet the week it shipped.",
            role: "Engineering lead",
          },
          {
            avatar: "/demo/person-03.jpg",
            back: {
              body: "Delivered a modular design system and interactive configurator three days ahead of the autumn campaign.",
              eyebrow: "Launch recap",
              footer: "Kiln & Co · Brand + Web",
              headline: "64% more qualified leads",
            },
            company: "Kiln & Co",
            metric: { label: "more enquiries from the new landing page", suffix: "%", value: 64 },
            name: "Amara Osei",
            quote: "Clear communication, honest estimates and nothing left half finished. We **hit our launch date** with room to spare.",
            rating: 5,
            role: "Director",
          },
          {
            avatar: "/demo/person-04.jpg",
            back: {
              body: "Shipped a typed component library with automated accessibility checks and zero regressions across 18 templates.",
              eyebrow: "Delivery summary",
              footer: "Meridian · Editorial Platform",
              headline: "Zero handoff friction",
            },
            company: "Meridian",
            metric: { label: "monthly readers on the new platform", prefix: "", suffix: "k", value: 400 },
            name: "Daniel Reyes",
            quote: "The rare team that designs and ships production code. **Every handoff was clean** and every deadline was met.",
            rating: 4,
            role: "Founder",
          },
        ]}
      />
    ),
    usage: `import { FoilTestimonial, FoilTestimonialDeck } from "@/components/ui/foil-testimonial";

// One card
<FoilTestimonial
  avatar="/priya.jpg"
  name="Priya Nair"
  role="Founder"
  company="Hearth & Form"
  quote="They rebuilt our funnel. **Conversion doubled** and repeat orders followed."
  rating={5}
  metric={{ value: 212, suffix: "%", label: "increase in repeat orders" }}
  back={{
    eyebrow: "Case note · 6 weeks",
    headline: "2.1x checkout conversion",
    body: "Simplified checkout from four steps to one and rebuilt product pages for mobile speed.",
    footer: "Hearth & Form · Q3 launch",
  }}
/>

// Several: flick, use the arrow keys, tap a side card or use the dots
<FoilTestimonialDeck autoPlay={4500} items={testimonials} />`,
  },
  "tilted-card": {
    node: <TiltedCard alt="Misty pine forest" caption="Misty pine forest" src="/demo/nature-14.jpg" />,
    usage: `import { TiltedCard } from "@/components/ui/tilted-card";

<TiltedCard src="/photo.jpg" alt="" caption="Misty pine forest" maxTilt={14} />`,
  },
  "combination-lock": {
    node: <LockDemo />,
    usage: `import { CombinationLock } from "@/components/ui/combination-lock";

<CombinationLock code="2580" onUnlock={() => openVault()} />`,
  },
  "fold-accordion": {
    node: (
      <FoldAccordion
        defaultOpen="shipping"
        items={[
          { content: "Orders ship within two working days from our warehouse.", id: "shipping", title: "Shipping" },
          { content: "Return any item within 30 days for a full refund.", id: "returns", title: "Returns" },
          { content: "Every product comes with a two year warranty.", id: "warranty", title: "Warranty" },
        ]}
      />
    ),
    usage: `import { FoldAccordion } from "@/components/ui/fold-accordion";

<FoldAccordion
  defaultOpen="shipping"
  items={[{ id: "shipping", title: "Shipping", content: "Ships in two days." }]}
/>`,
  },
  hourglass: {
    node: <Hourglass duration={15} />,
    usage: `import { Hourglass } from "@/components/ui/hourglass";

<Hourglass duration={15} onComplete={() => console.log("done")} />`,
  },
  "liquid-level": {
    node: <LiquidDemo />,
    usage: `import { LiquidLevel } from "@/components/ui/liquid-level";

<LiquidLevel value={64} label="Storage used" size={160} />`,
  },
  "pull-cord": {
    node: <LampDemo />,
    usage: `import { PullCord } from "@/components/ui/pull-cord";

<PullCord length={64} onPull={() => setOn((value) => !value)} />`,
  },
  "rubber-slider": {
    node: <RubberSlider defaultValue={40} label="Volume" />,
    usage: `import { RubberSlider } from "@/components/ui/rubber-slider";

<RubberSlider label="Volume" defaultValue={40} onValueChange={setVolume} />`,
  },
  "scratch-card": {
    node: <ScratchDemo />,
    usage: `import { ScratchCard } from "@/components/ui/scratch-card";

<ScratchCard onReveal={() => claim()}>
  <p>1 month free</p>
</ScratchCard>`,
  },
  "slot-reel": {
    node: <SlotDemo />,
    usage: `import { SlotReel } from "@/components/ui/slot-reel";

<SlotReel
  symbols={[<StarIcon key="s" />, <HeartIcon key="h" />, <ZapIcon key="z" />]}
  onResult={(indices) => console.log(indices)}
/>`,
  },
  "date-strip": {
    node: <DateStrip start="2026-11-22" />,
    usage: `import { DateStrip } from "@/components/ui/date-strip";

<DateStrip start="2026-11-22" days={21} onValueChange={setDay} />`,
  },
  "elastic-tabs": {
    node: (
      <ElasticTabs
        tabs={[
          { label: "Overview", value: "overview" },
          { label: "Activity", value: "activity" },
          { label: "Billing", value: "billing" },
          { label: "Settings", value: "settings" },
        ]}
      />
    ),
    usage: `import { ElasticTabs } from "@/components/ui/elastic-tabs";

<ElasticTabs
  tabs={[
    { label: "Overview", value: "overview" },
    { label: "Billing", value: "billing" },
  ]}
  onValueChange={setTab}
/>`,
  },
  gauge: {
    node: <GaugeDemo />,
    usage: `import { Gauge } from "@/components/ui/gauge";

<Gauge value={62} label="CPU load" warnAt={85} />`,
  },
  "hold-button": {
    node: <HoldDemo />,
    usage: `import { HoldButton } from "@/components/ui/hold-button";

<HoldButton duration={1200} onComplete={() => placeOrder()}>
  Hold to confirm
</HoldButton>
<HoldButton destructive onComplete={() => remove()}>
  Hold to delete
</HoldButton>`,
  },
  "hold-radial-button": {
    node: <HoldRadialDemo />,
    usage: `import { HoldRadialButton } from "@/components/ui/hold-radial-button";

<HoldRadialButton duration={1200} onComplete={() => deploy()}>
  Hold to deploy
</HoldRadialButton>
<HoldRadialButton destructive onComplete={() => revoke()}>
  Revoke key
</HoldRadialButton>`,
  },
  "hold-kinetic-button": {
    node: <HoldKineticDemo />,
    usage: `import { HoldKineticButton } from "@/components/ui/hold-kinetic-button";

<HoldKineticButton duration={1200} onComplete={() => arm()}>
  Hold to arm
</HoldKineticButton>
<HoldKineticButton destructive onComplete={() => purge()}>
  Purge cache
</HoldKineticButton>`,
  },
  "notification-stack": {
    node: (
      <NotificationStack
        defaultItems={[
          { body: "Maya approved the Q4 budget.", id: "1", time: "2m", title: "Budget approved" },
          { body: "3 new comments on Landing page.", id: "2", time: "14m", title: "New comments" },
          { body: "Deploy to production succeeded.", id: "3", time: "1h", title: "Deploy finished" },
          { body: "Your export is ready to download.", id: "4", time: "3h", title: "Export ready" },
        ]}
      />
    ),
    usage: `import { NotificationStack } from "@/components/ui/notification-stack";

<NotificationStack
  defaultItems={[
    { id: "1", title: "Budget approved", body: "Maya approved Q4.", time: "2m" },
  ]}
/>`,
  },
  "reorder-list": {
    node: (
      <ReorderList
        defaultItems={[
          { id: "a", label: "Design review", note: "Tuesday, 10:00" },
          { id: "b", label: "Sprint planning", note: "Wednesday, 14:00" },
          { id: "c", label: "Customer call", note: "Thursday, 09:30" },
          { id: "d", label: "Retro", note: "Friday, 16:00" },
        ]}
      />
    ),
    usage: `import { ReorderList } from "@/components/ui/reorder-list";

<ReorderList
  defaultItems={[{ id: "a", label: "Design review", note: "Tuesday" }]}
  onChange={(items) => save(items)}
/>`,
  },
  "split-flap": {
    node: <FlapDemo />,
    usage: `import { SplitFlap } from "@/components/ui/split-flap";

<SplitFlap value="LONDON" length={6} />`,
  },
  "tear-ticket": {
    node: (
      <TearTicket
        stub={<span className="text-xs font-semibold tracking-wide">ADMIT ONE</span>}
      >
        <p className="text-muted-foreground text-xs font-medium">Saturday, 14 March</p>
        <p className="mt-1 text-lg font-semibold">Harbor Jazz Night</p>
        <p className="text-muted-foreground mt-1 text-sm">Gate B, 19:30</p>
      </TearTicket>
    ),
    usage: `import { TearTicket } from "@/components/ui/tear-ticket";

<TearTicket stub={<span>ADMIT ONE</span>} onTear={() => redeem()}>
  <p>Harbor Jazz Night</p>
</TearTicket>`,
  },
  "avatar-fan": {
    node: (
      <div className="pt-8">
        <AvatarFan
          people={[
            { name: "Mira Okafor", role: "Design" },
            { name: "Jon Reyes", role: "Engineering" },
            { name: "Ana Ferreira", role: "Product" },
            { name: "Sam Whitfield", role: "Data" },
            { name: "Priya Nair", role: "Support" },
          ]}
        />
      </div>
    ),
    usage: `import { AvatarFan } from "@/components/ui/avatar-fan";

<AvatarFan
  people={[
    { name: "Mira Okafor", role: "Design" },
    { name: "Jon Reyes", role: "Engineering" },
  ]}
/>`,
  },
  "directional-button": {
    node: <DirectionalButton>Get started</DirectionalButton>,
    usage: `import { DirectionalButton } from "@/components/ui/directional-button";

<DirectionalButton onClick={() => console.log("clicked")}>
  Get started
</DirectionalButton>`,
  },
  "dynamic-island": {
    node: <IslandDemo />,
    usage: `import { DynamicIsland } from "@/components/ui/dynamic-island";

const views = {
  idle: { width: 128, height: 36, content: <span>Ready</span> },
  timer: { width: 220, height: 52, content: <span>04:32</span> },
};

<DynamicIsland value={state} views={views} />`,
  },
  "key-cap": {
    node: (
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-2">
          <KeyCap keyName="Meta" label="⌘" />
          <KeyCap keyName="k" label="K" />
          <KeyCap keyName="Enter" label="Enter" span={2} />
        </div>
        <p className="text-muted-foreground text-sm">
          Click the keys, or press them on your keyboard.
        </p>
      </div>
    ),
    usage: `import { KeyCap } from "@/components/ui/key-cap";

<KeyCap keyName="k" label="K" onPress={() => openSearch()} />
<KeyCap keyName="Enter" label="Enter" span={2} />`,
  },
  knob: {
    node: <Knob label="Volume" />,
    usage: `import { Knob } from "@/components/ui/knob";

<Knob label="Volume" defaultValue={40} onValueChange={setVolume} />`,
  },
  loupe: {
    node: <Loupe alt="Technical drawing of an assembly" className="w-full max-w-md" src={BLUEPRINT_SRC} />,
    usage: `import { Loupe } from "@/components/ui/loupe";

<Loupe src="/product.jpg" alt="Product photo" zoom={2.6} size={150} />`,
  },
  "morph-dialog": {
    node: (
      <MorphDialog
        description="They will get an email with a link to join your workspace."
        title="Invite a teammate"
        trigger="Invite teammate"
      >
        <div className="flex flex-col gap-3">
          <label className="text-sm font-medium" htmlFor="invite-email">
            Email address
          </label>
          <input
            className="bg-background h-11 rounded-xl border px-3.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            id="invite-email"
            placeholder="name@company.com"
            type="email"
          />
          <button
            className="mt-1 h-11 cursor-pointer rounded-xl bg-blue-600 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            type="button"
          >
            Send invite
          </button>
        </div>
      </MorphDialog>
    ),
    usage: `import { MorphDialog } from "@/components/ui/morph-dialog";

<MorphDialog
  trigger="Invite teammate"
  title="Invite a teammate"
  description="They will get an email with a link to join."
>
  <form>...</form>
</MorphDialog>`,
  },
  odometer: {
    node: <OdometerDemo />,
    usage: `import { Odometer } from "@/components/ui/odometer";

<Odometer
  value={12480.5}
  format={{ style: "currency", currency: "USD" }}
  className="text-5xl font-semibold"
/>`,
  },
  "page-transition": {
    node: (
      <Link
        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
        href="/components/scroll-progress"
      >
        Go to another page
        <ArrowRightIcon className="size-4" />
      </Link>
    ),
    usage: `// app/template.tsx
import { PageTransition } from "@/components/ui/page-transition";

export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}`,
  },
  "peel-card": {
    node: (
      <PeelCard
        reveal={
          <div>
            <p className="text-lg font-semibold">Pro plan, 20% off</p>
            <p className="text-sm text-white/80">Ends Friday</p>
          </div>
        }
      >
        <p className="font-semibold">Team workspace</p>
        <p className="text-muted-foreground mt-1 text-sm">
          Hover the bottom corner to peel it back.
        </p>
      </PeelCard>
    ),
    usage: `import { PeelCard } from "@/components/ui/peel-card";

<PeelCard reveal={<p>Pro plan, 20% off</p>}>
  <p>Team workspace</p>
</PeelCard>`,
  },
  "radial-menu": {
    node: <RadialDemo />,
    usage: `import { RadialMenu } from "@/components/ui/radial-menu";

<RadialMenu
  items={[
    { icon: <PencilIcon />, label: "Edit", onSelect: edit },
    { icon: <ShareIcon />, label: "Share", onSelect: share },
  ]}
/>`,
  },
  "ruler-picker": {
    node: <RulerPicker defaultValue={64} max={120} min={30} unit="kg" />,
    usage: `import { RulerPicker } from "@/components/ui/ruler-picker";

<RulerPicker min={30} max={120} defaultValue={64} unit="kg" onValueChange={setWeight} />`,
  },
  "scroll-progress": {
    node: (
      <p className="text-muted-foreground max-w-xs text-center text-sm">
        Look at the very top of this page while you scroll.
      </p>
    ),
    usage: `// app/layout.tsx
import { ScrollProgress } from "@/components/ui/scroll-progress";

<body>
  <ScrollProgress />
  {children}
</body>`,
  },
  "scroll-velocity-text": {
    bleed: true,
    node: (
      <div className="w-full py-10">
        <ScrollVelocityText className="text-5xl font-bold tracking-tight">
          Scroll this page, faster, slower
        </ScrollVelocityText>
      </div>
    ),
    usage: `import { ScrollVelocityText } from "@/components/ui/scroll-velocity-text";

<ScrollVelocityText baseVelocity={-4} className="text-5xl font-bold">
  Scroll this page
</ScrollVelocityText>`,
  },
  "slide-to-confirm": {
    node: <SlideToConfirm />,
    usage: `import { SlideToConfirm } from "@/components/ui/slide-to-confirm";

<SlideToConfirm label="Slide to pay" onConfirm={() => pay()} />`,
  },
  "swipe-deck": {
    node: (
      <SwipeDeck
        items={PROJECTS.map(([title, note, tone]) => (
          <DeckCard key={title} note={note} title={title} tone={tone} />
        ))}
      />
    ),
    usage: `import { SwipeDeck } from "@/components/ui/swipe-deck";

<SwipeDeck
  items={projects.map((p) => <ProjectCard key={p.id} {...p} />)}
  onSwipe={(index, direction) => console.log(index, direction)}
/>`,
  },
  toast: {
    node: <ToastDemo />,
    usage: `// app/layout.tsx
import { Toaster } from "@/components/ui/toast";

<body>
  {children}
  <Toaster position="bottom-right" />
</body>

// anywhere in a client component
import { toast } from "@/components/ui/toast";
import type { ReactNode } from "react";

toast.success("Saved", { description: "All changes synced." });`,
  },
  "drafting-canvas": {
    bleed: true,
    node: (
      <DraftingCanvas className="flex h-72 w-full items-center justify-center rounded-2xl border bg-slate-950 text-white">
        <div className="pointer-events-none text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
            Interactive Grid
          </p>
          <p className="mt-1 text-sm text-slate-300">
            Move pointer or drag anywhere to measure distance
          </p>
        </div>
      </DraftingCanvas>
    ),
    usage: `import { DraftingCanvas } from "@/components/ui/drafting-canvas";

<DraftingCanvas className="h-80 rounded-2xl bg-slate-950">
  {children}
</DraftingCanvas>`,
  },
  "fuse-button": {
    node: <FuseButton>Archive project</FuseButton>,
    usage: `import { FuseButton } from "@/components/ui/fuse-button";

<FuseButton
  armedLabel="Tap to cancel"
  durationMs={2200}
  onConfirm={() => archiveProject()}
>
  Archive project
</FuseButton>`,
  },
  "safety-switch": {
    node: <SafetySwitch label="Production deploy" />,
    usage: `import { SafetySwitch } from "@/components/ui/safety-switch";

<SafetySwitch
  label="Production deploy"
  onCheckedChange={(armed) => console.log(armed)}
/>`,
  },
  "callout-link": {
    node: (
      <p className="text-muted-foreground text-sm">
        Explore our{" "}
        <CalloutLink
          href="https://flick-ui.vercel.app/spaces/soho"
          preview={{
            description: "Sunlit industrial desks, quiet oak alcoves, and bookable meeting rooms.",
            image: "/demo/coworking-hero.jpg",
            tag: "02 cabins open",
            title: "SoHo Studio · 142 Mercer",
            url: "spaces/soho",
          }}
        >
          SoHo studio
        </CalloutLink>{" "}
        for availability.
      </p>
    ),
    usage: `import { CalloutLink } from "@/components/ui/callout-link";

<CalloutLink
  href="/spaces/soho"
  preview={{
    title: "SoHo Studio · 142 Mercer",
    description: "Sunlit industrial desks and quiet oak alcoves.",
    image: "/demo/coworking-hero.jpg",
    tag: "02 cabins open",
  }}
>
  SoHo studio
</CalloutLink>`,
  },
  "tumbler-pin": {
    node: <TumblerPin />,
    usage: `import { TumblerPin } from "@/components/ui/tumbler-pin";

<TumblerPin length={4} onComplete={(pin) => console.log(pin)} />`,
  },
  "vernier-scrubber": {
    node: <VernierScrubber defaultValue={24.5} label="Focal offset" unit="mm" />,
    usage: `import { VernierScrubber } from "@/components/ui/vernier-scrubber";

<VernierScrubber label="Focal offset" unit="mm" onValueChange={setVal} />`,
  },
  "dimension-type": {
    node: (
      <DimensionType className="text-3xl font-semibold tracking-tight">
        Architectural Grid
      </DimensionType>
    ),
    usage: `import { DimensionType } from "@/components/ui/dimension-type";

<DimensionType className="text-3xl font-semibold">
  Architectural Grid
</DimensionType>`,
  },
  "glass-otp": {
    node: <GlassOtp expectedCode="424242" />,
    usage: `import { GlassOtp } from "@/components/ui/glass-otp";

<GlassOtp
  expectedCode="424242"
  onSuccess={(code) => console.log("Verified:", code)}
/>`,
  },
  "iso-illustrations": {
    node: <IsoIllustrationGallery />,
    usage: `import { IsoIllustration } from "@/components/ui/iso-illustrations";

<IsoIllustration name="empty-inbox" />
<IsoIllustration name="cloud-deploy" />`,
  },
  "product-swatch-card": {
    node: (
      <ProductSwatchCard
        colors={[
          { hex: "#18181b", name: "Obsidian" },
          { hex: "#a1a1aa", name: "Titanium" },
          { hex: "#2563eb", name: "Cobalt" },
        ]}
        image="/demo/travel-02.jpg"
        price={180}
        secondaryImage="/demo/travel-06.jpg"
        subtitle="A classic vintage-wash silhouette with durable stitching for everyday streetwear."
        title="Vintage Denim Jacket"
      />
    ),
    usage: `import { ProductSwatchCard } from "@/components/ui/product-swatch-card";

<ProductSwatchCard
  title="Vintage Denim Jacket"
  price={180}
  subtitle="A classic vintage-wash silhouette with durable stitching."
  image="/demo/travel-02.jpg"
  secondaryImage="/demo/travel-06.jpg"
/>`,
  },
  "cart-quantity-stepper": {
    node: <CartQuantityStepper value={2} />,
    usage: `import { CartQuantityStepper } from "@/components/ui/cart-quantity-stepper";

<CartQuantityStepper value={qty} onChange={setQty} onRemove={removeItem} />`,
  },
  "shipping-progress-bar": {
    node: <ShippingProgressBar subtotal={115} threshold={150} />,
    usage: `import { ShippingProgressBar } from "@/components/ui/shipping-progress-bar";

<ShippingProgressBar subtotal={115} threshold={150} />`,
  },
  "commerce-story-strip": {
    node: (
      <CommerceStoryStrip
        items={[
          { id: "skincare", image: "/demo/nature-04.jpg", label: "Skincare", live: true },
          { id: "makeup", image: "/demo/person-01.jpg", label: "Makeup" },
          { id: "nails", image: "/demo/person-02.jpg", label: "Nails" },
          { id: "fragrance", image: "/demo/hotel-02.jpg", label: "Fragrance" },
          { id: "tools", image: "/demo/food-16.jpg", label: "Tools" },
          { id: "organic", image: "/demo/nature-10.jpg", label: "Organic" },
          { id: "hair", image: "/demo/nature-11.jpg", label: "Hair" },
        ]}
      />
    ),
    usage: `import { CommerceStoryStrip } from "@/components/ui/commerce-story-strip";

<CommerceStoryStrip
  items={[
    { id: "skincare", label: "Skincare", image: "/demo/nature-04.jpg", live: true },
    { id: "makeup", label: "Makeup", image: "/demo/person-01.jpg" },
  ]}
/>`,
  },
};
