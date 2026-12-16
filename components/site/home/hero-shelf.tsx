"use client";

import {
  ArrowUpRightIcon,
  CompassIcon,
  HomeIcon,
  LayersIcon,
  SparklesIcon,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { FlikCard } from "@/registry/flick/flik-cards";
import type { FlikDockItem } from "@/registry/flick/flik-dock";
import { FlikDock } from "@/registry/flick/flik-dock";
import { FlikShutter } from "@/registry/flick/flik-shutter";
import type { FlikStackItem } from "@/registry/flick/flik-stack";
import { FlikStack } from "@/registry/flick/flik-stack";
import { FlikWaveform } from "@/registry/flick/flik-waveform";

const HERO_STACK: FlikStackItem[] = [
  {
    badge: "01 · Optics",
    description: "Drag, tilt, or click to inspect in a focused modal.",
    id: "obsidian",
    image: "/hero/stack-01.jpg",
    imageAlt: "Dark smoked sapphire glass cube with cobalt refraction",
    meta: "3D Deck · Interactive",
    title: "Obsidian Lens",
  },
  {
    badge: "02 · Hardware",
    description: "Tactile spring physics tuned for pointer and touch.",
    id: "torus",
    image: "/hero/stack-02.jpg",
    imageAlt: "Sculpted matte titanium geometric ring",
    meta: "Zero Jitter",
    title: "Kinetic Ring",
  },
  {
    badge: "03 · Liquid",
    description: "Refractive prism curves with keyboard navigation.",
    id: "prism",
    image: "/hero/stack-03.jpg",
    imageAlt: "Iridescent liquid mercury and prism ribbons",
    meta: "Swipe & Reset",
    title: "Prism Wave",
  },
  {
    badge: "04 · Editorial",
    description: "Art-directed scenes ready to drop into any page.",
    id: "portal",
    image: "/404/portal-dark.jpg",
    imageAlt: "Atmospheric dark cobalt architectural archway",
    meta: "Flik Visuals",
    title: "Void Portal",
  },
];

const ShelfTile = ({
  children,
  className,
  href,
  label,
  overflowVisible = false,
  tag,
}: {
  children: ReactNode;
  className?: string;
  href: string;
  label: string;
  overflowVisible?: boolean;
  tag?: string;
}) => (
  <div
    className={cn(
      "bg-card/80 flex min-w-0 flex-col rounded-2xl border p-4 shadow-[0_18px_46px_-26px_rgb(15_23_42/0.4)] backdrop-blur-md transition-colors hover:border-foreground/20 dark:shadow-[0_22px_48px_-22px_rgb(0_0_0/0.8)]",
      !overflowVisible && "overflow-hidden",
      className
    )}
  >
    <div className="mb-3 flex items-center justify-between gap-2">
      <div className="flex min-w-0 items-center gap-2">
        <span className="truncate font-mono text-[11px] font-medium tracking-wider uppercase text-foreground/85">
          {label}
        </span>
        {tag ? (
          <span className="text-muted-foreground hidden rounded-full border px-2 py-0.5 font-mono text-[10px] sm:inline-block">
            {tag}
          </span>
        ) : null}
      </div>
      <Link
        aria-label={`Open ${label}`}
        className="text-muted-foreground hover:text-foreground inline-flex size-6 shrink-0 items-center justify-center rounded-md border transition-colors"
        href={href}
      >
        <ArrowUpRightIcon className="size-3.5" />
      </Link>
    </div>
    <div className="flex min-w-0 flex-1 flex-col justify-center">{children}</div>
  </div>
);

export const HeroShelf = () => {
  const [activeDock, setActiveDock] = useState("stack");

  const dockItems: FlikDockItem[] = [
    {
      icon: <HomeIcon className="size-4" />,
      id: "home",
      label: "Overview",
      onClick: () => setActiveDock("home"),
    },
    {
      icon: <LayersIcon className="size-4" />,
      id: "stack",
      label: "3D Stack",
      onClick: () => setActiveDock("stack"),
    },
    {
      dividerBefore: true,
      icon: <SparklesIcon className="size-4" />,
      id: "prism",
      label: "Prism",
      onClick: () => setActiveDock("prism"),
    },
    {
      icon: <CompassIcon className="size-4" />,
      id: "explore",
      label: "Scroll",
      onClick: () => setActiveDock("explore"),
    },
  ];

  return (
    <div className="mx-auto grid max-w-[1080px] grid-cols-1 gap-4 px-4 sm:px-6 lg:grid-cols-12">
      <ShelfTile
        className="lg:col-span-5"
        href="/components/flik-stack"
        label="Flik Stack"
        tag="Drag & Tilt"
      >
        <div className="relative flex min-h-[380px] items-center justify-center py-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-8 bottom-16 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(37,99,235,0.16),transparent_68%)]"
          />
          <FlikStack
            cardHeight={300}
            cardWidth={228}
            items={HERO_STACK}
            loop
            showControls
            stackSpacing={12}
            variant="showcase"
          />
        </div>
      </ShelfTile>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
        <ShelfTile
          href="/components/flik-shutter"
          label="Flik Shutter"
          tag="Hover + Click"
        >
          <FlikShutter
            backBadge="After"
            backImage="/demo/travel-03.jpg"
            backImageAlt="Dusk mountain view"
            backTitle="Dusk Shift"
            className="w-full"
            frontBadge="Before"
            frontImage="/demo/nature-04.jpg"
            frontImageAlt="Daylight alpine basin"
            frontTitle="Daylight Frame"
            height={178}
            mode="peek"
            orientation="vertical"
            slats={10}
            width="100%"
          />
        </ShelfTile>

        <ShelfTile
          href="/components/flik-cards"
          label="Flik Cards"
          tag="Prism"
        >
          <FlikCard
            accent="#2563eb"
            badge="Prism"
            className="w-full"
            description="Specular refraction & depth zoom."
            footer="4 card variants"
            image="/demo/hotel-03.jpg"
            imageAlt="Minimalist sunlit architectural interior"
            tilt={10}
            title="Glass Sweep"
            variant="prism"
          />
        </ShelfTile>

        <ShelfTile
          href="/components/flik-waveform"
          label="Flik Waveform"
          tag="Audio Scrub"
        >
          <FlikWaveform
            barCount={28}
            duration={24}
            subtitle="Click bars to scrub"
            title="Studio Voice 01"
            variant="voice"
          />
        </ShelfTile>

        <ShelfTile
          className="relative z-20"
          href="/components/flik-dock"
          label="Flik Dock"
          overflowVisible
          tag="Spring Magnify"
        >
          <div className="flex min-h-[144px] flex-col items-center justify-center gap-3 pt-8 pb-2">
            <FlikDock
              activeId={activeDock}
              ariaLabel="Hero magnetic dock"
              baseSize={36}
              distance={100}
              items={dockItems}
              magnification={54}
              variant="glass"
            />
            <p className="text-muted-foreground text-center font-mono text-[10px]">
              Hover icons for spring physics
            </p>
          </div>
        </ShelfTile>
      </div>
    </div>
  );
};
