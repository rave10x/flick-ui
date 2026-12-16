"use client";

import { FlikCard } from "@/registry/flick/flik-cards";
import type { FlikRolodexItem } from "@/registry/flick/flik-rolodex";
import { FlikRolodex } from "@/registry/flick/flik-rolodex";
import { FlikShutter } from "@/registry/flick/flik-shutter";
import { FlikWaveform } from "@/registry/flick/flik-waveform";
import type { FluidNotchQuestion } from "@/registry/flick/fluid-notch";
import { FluidNotch } from "@/registry/flick/fluid-notch";

const ROLODEX_ITEMS: FlikRolodexItem[] = [
  {
    badge: "01 · Archive",
    description: "Rolodex depth curve with crisp mechanical snap.",
    id: "r1",
    image: "/demo/home-04.jpg",
    imageAlt: "Bright interior study",
    meta: "Flik UI",
    subtitle: "Wheel",
    title: "Index Card 01",
  },
  {
    badge: "02 · Studio",
    description: "Flick through cards by wheel click, arrow keys, or drag.",
    id: "r2",
    image: "/demo/hotel-04.jpg",
    imageAlt: "Architectural stone terrace",
    meta: "60fps Spring",
    subtitle: "Motion",
    title: "Index Card 02",
  },
  {
    badge: "03 · Ship",
    description: "Lightweight stacked archive built for release logs.",
    id: "r3",
    image: "/demo/nature-10.jpg",
    imageAlt: "Deep forest valley",
    meta: "Zero Jitter",
    subtitle: "Stack",
    title: "Index Card 03",
  },
];

const NOTCH_QUESTIONS: FluidNotchQuestion[] = [
  {
    category: "Quick review",
    id: "ship",
    options: ["Ready to ship", "Needs tweak"],
    prompt: "How does this cadence feel?",
  },
  {
    category: "Surface",
    id: "theme",
    options: ["Dark slate", "Warm light"],
    prompt: "Pick default showcase mode:",
  },
];

const FourOhFourPreview = () => (
  <div className="relative grid size-full grid-cols-2 overflow-hidden rounded-lg border">
    <div className="relative overflow-hidden bg-zinc-950">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Dark portal 404 artwork"
        className="size-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
        src="/404/portal-dark.jpg"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/20 bg-black/55 px-2 py-0.5 font-mono text-[9px] tracking-wider uppercase text-white backdrop-blur-sm">
        Dark Portal
      </span>
    </div>
    <div className="relative overflow-hidden border-l bg-stone-100">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Light sculpture 404 artwork"
        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
        src="/404/sculpt-light.jpg"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
      <span className="absolute right-2.5 bottom-2.5 rounded-full border border-white/30 bg-white/80 px-2 py-0.5 font-mono text-[9px] tracking-wider uppercase text-zinc-900 backdrop-blur-sm">
        Light Sculpt
      </span>
    </div>
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <div className="rounded-xl border border-white/20 bg-black/55 px-3.5 py-1.5 text-center text-white shadow-lg backdrop-blur-md">
        <p className="font-mono text-xl font-semibold tracking-tight">404</p>
        <p className="font-mono text-[9px] tracking-widest uppercase text-white/75">
          Dual Theme Art
        </p>
      </div>
    </div>
  </div>
);

export const FeaturedPreview = ({ slug }: { slug: string }) => {
  switch (slug) {
    case "flik-404":
      return <FourOhFourPreview />;
    case "flik-cards":
      return (
        <FlikCard
          accent="#2563eb"
          badge="Hinge · Click"
          className="w-full max-w-[300px]"
          description="Tap to swing open the front door and reveal the layer underneath."
          footer="Interactive door"
          image="/demo/hotel-02.jpg"
          imageAlt="Sunlit concrete architectural courtyard"
          revealContent={
            <div className="flex h-full flex-col justify-between p-1 text-left">
              <span className="font-mono text-[10px] tracking-wider uppercase text-blue-600 dark:text-blue-400">
                Inside Layer
              </span>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Drop custom specs, actions, badges, or nested interactive controls behind any hinged photo cover.
              </p>
              <span className="font-mono text-[10px] text-foreground/70">
                Tap again to close ↺
              </span>
            </div>
          }
          title="Hinged Reveal"
          variant="hinge"
        />
      );
    case "flik-rolodex":
      return (
        <div className="w-full min-w-0 max-w-[310px]">
          <FlikRolodex
            cardHeight={150}
            cardWidth="100%"
            items={ROLODEX_ITEMS}
            showWheel
            variant="editorial"
          />
        </div>
      );
    case "flik-shutter":
      return (
        <FlikShutter
          backBadge="Night"
          backImage="/demo/travel-03.jpg"
          backImageAlt="Evening mountain ridge"
          backTitle="Ridge Sunset"
          className="w-full max-w-[300px]"
          frontBadge="Blinds"
          frontImage="/demo/hotel-01.jpg"
          frontImageAlt="Modern concrete villa"
          frontTitle="Split Louvers"
          height={208}
          mode="split"
          orientation="horizontal"
          slats={8}
          width="100%"
        />
      );
    case "flik-waveform":
      return (
        <div className="w-full max-w-[300px]">
          <FlikWaveform
            barCount={24}
            duration={32}
            subtitle="Click bars or press play"
            title="Release Preview"
            variant="player"
          />
        </div>
      );
    case "fluid-notch":
      return (
        <div className="flex size-full flex-col items-center justify-center gap-2">
          <FluidNotch
            accent="#2563eb"
            questions={NOTCH_QUESTIONS}
            title="Review"
            variant="compact"
          />
          <p className="text-muted-foreground text-center font-mono text-[10px]">
            Tap notch to review &amp; fold
          </p>
        </div>
      );
    default:
      return null;
  }
};
