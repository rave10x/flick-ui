import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { FlapDemo } from "@/components/site/flap-demo";
import { GaugeDemo } from "@/components/site/gauge-demo";
import { HoldDemo } from "@/components/site/hold-demo";
import { IslandDemo } from "@/components/site/island-demo";
import { LampDemo } from "@/components/site/lamp-demo";
import { LiquidDemo } from "@/components/site/liquid-demo";
import { LockDemo } from "@/components/site/lock-demo";
import { OdometerDemo } from "@/components/site/odometer-demo";
import { RadialDemo } from "@/components/site/radial-demo";
import { ScratchDemo } from "@/components/site/scratch-demo";
import { SlotDemo } from "@/components/site/slot-demo";
import { ToastDemo } from "@/components/site/toast-demo";
import { BLUEPRINT_SRC } from "@/lib/blueprint";
import { AvatarFan } from "@/registry/flick/avatar-fan";
import { DirectionalButton } from "@/registry/flick/directional-button";
import { DateStrip } from "@/registry/flick/date-strip";
import { ElasticTabs } from "@/registry/flick/elastic-tabs";
import { FoldAccordion } from "@/registry/flick/fold-accordion";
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
};
