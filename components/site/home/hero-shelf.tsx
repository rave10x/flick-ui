"use client";

import {
  AudioLinesIcon,
  CameraIcon,
  LayersIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { FlikCard } from "@/registry/flick/flik-cards";
import type { FlikDockItem } from "@/registry/flick/flik-dock";
import { FlikDock } from "@/registry/flick/flik-dock";
import { FlikShutter } from "@/registry/flick/flik-shutter";
import type { FlikStackItem } from "@/registry/flick/flik-stack";
import { FlikStack } from "@/registry/flick/flik-stack";
import { FlikWaveform } from "@/registry/flick/flik-waveform";
import { FuseButton } from "@/registry/flick/fuse-button";
import { SafetySwitch } from "@/registry/flick/safety-switch";

const HERO_STACK: FlikStackItem[] = [
  {
    badge: "Optics",
    description: "Drag, tilt, or click to inspect in a focused modal.",
    id: "obsidian",
    image: "/hero/stack-01.jpg",
    imageAlt: "Dark smoked sapphire glass cube with cobalt refraction",
    meta: "3D Deck · Interactive",
    title: "Obsidian Lens",
  },
  {
    badge: "Hardware",
    description: "Tactile spring physics tuned for pointer and touch.",
    id: "torus",
    image: "/hero/stack-02.jpg",
    imageAlt: "Sculpted matte titanium geometric ring",
    meta: "Spring Physics",
    title: "Kinetic Ring",
  },
  {
    badge: "Liquid",
    description: "Refractive prism curves with keyboard navigation.",
    id: "prism",
    image: "/hero/stack-03.jpg",
    imageAlt: "Iridescent liquid mercury and prism ribbons",
    meta: "Swipe & Reset",
    title: "Prism Wave",
  },
  {
    badge: "Editorial",
    description: "Art-directed scenes ready to drop into any page.",
    id: "portal",
    image: "/404/portal-dark.jpg",
    imageAlt: "Atmospheric dark cobalt architectural archway",
    meta: "Flick UI",
    title: "Void Portal",
  },
];

type StageId = "stack" | "shutter" | "prism" | "waveform" | "controls";

const STAGE_META: Record<StageId, { href: string; label: string; hint: string }> = {
  controls: {
    hint: "Lift guard or light fuse",
    href: "/components/safety-switch",
    label: "Tactile Controls",
  },
  prism: {
    hint: "Move pointer to refract",
    href: "/components/flik-cards",
    label: "Flik Cards · Prism",
  },
  shutter: {
    hint: "Hover or tap slats",
    href: "/components/flik-shutter",
    label: "Flik Shutter",
  },
  stack: {
    hint: "Drag, tilt, or click card",
    href: "/components/flik-stack",
    label: "Flik Stack",
  },
  waveform: {
    hint: "Click bars to scrub",
    href: "/components/flik-waveform",
    label: "Flik Waveform",
  },
};

export const HeroShelf = () => {
  const [active, setActive] = useState<StageId>("stack");
  const meta = STAGE_META[active];

  const dockItems: FlikDockItem[] = [
    {
      icon: <LayersIcon className="size-4" />,
      id: "stack",
      label: "3D Stack",
      onClick: () => setActive("stack"),
    },
    {
      icon: <CameraIcon className="size-4" />,
      id: "shutter",
      label: "Shutter",
      onClick: () => setActive("shutter"),
    },
    {
      icon: <SparklesIcon className="size-4" />,
      id: "prism",
      label: "Prism",
      onClick: () => setActive("prism"),
    },
    {
      icon: <AudioLinesIcon className="size-4" />,
      id: "waveform",
      label: "Waveform",
      onClick: () => setActive("waveform"),
    },
    {
      dividerBefore: true,
      icon: <ShieldCheckIcon className="size-4" />,
      id: "controls",
      label: "Controls",
      onClick: () => setActive("controls"),
    },
  ];

  return (
    <div className="relative flex flex-col items-center">
      {/* Minimal stage readout */}
      <div className="mb-3 flex w-full max-w-md items-center justify-between px-1">
        <Link
          className="font-mono text-[11px] font-medium tracking-wider uppercase text-foreground/80 transition-colors hover:text-blue-600"
          href={meta.href}
        >
          {meta.label} ↗
        </Link>
        <span className="text-muted-foreground font-mono text-[11px]">{meta.hint}</span>
      </div>

      {/* Unboxed interactive stage */}
      <div className="relative flex min-h-[380px] w-full max-w-md items-center justify-center">
        <AnimatePresence mode="wait">
          {active === "stack" && (
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="flex w-full justify-center"
              exit={{ opacity: 0, scale: 0.96, y: -6 }}
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              key="stack"
              transition={{ duration: 0.22 }}
            >
              <FlikStack
                cardClassName="shadow-[0_28px_60px_-20px_rgba(17,19,24,0.32)]"
                cardHeight={316}
                cardWidth={248}
                items={HERO_STACK}
                loop
                showControls={false}
                stackSpacing={12}
                variant="showcase"
              />
            </motion.div>
          )}

          {active === "shutter" && (
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="w-full"
              exit={{ opacity: 0, scale: 0.96, y: -6 }}
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              key="shutter"
              transition={{ duration: 0.22 }}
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
                height={280}
                mode="peek"
                orientation="vertical"
                slats={12}
                width="100%"
              />
            </motion.div>
          )}

          {active === "prism" && (
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="w-full max-w-sm"
              exit={{ opacity: 0, scale: 0.96, y: -6 }}
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              key="prism"
              transition={{ duration: 0.22 }}
            >
              <FlikCard
                accent="#2563eb"
                badge="Prism"
                className="w-full"
                description="Specular refraction & depth zoom."
                footer="4 card variants"
                image="/demo/hotel-03.jpg"
                imageAlt="Minimalist sunlit architectural interior"
                tilt={12}
                title="Glass Sweep"
                variant="prism"
              />
            </motion.div>
          )}

          {active === "waveform" && (
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="w-full max-w-sm"
              exit={{ opacity: 0, scale: 0.96, y: -6 }}
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              key="waveform"
              transition={{ duration: 0.22 }}
            >
              <FlikWaveform
                barCount={32}
                duration={24}
                subtitle="Click bars to scrub"
                title="Studio Voice 01"
                variant="voice"
              />
            </motion.div>
          )}

          {active === "controls" && (
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="flex w-full max-w-sm flex-col items-center gap-4"
              exit={{ opacity: 0, scale: 0.96, y: -6 }}
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              key="controls"
              transition={{ duration: 0.22 }}
            >
              <SafetySwitch className="w-full justify-between" label="Production deploy" />
              <FuseButton className="w-full">Archive workspace</FuseButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating magnetic dock acts as live stage switcher */}
      <div className="relative z-20 mt-4">
        <FlikDock
          activeId={active}
          ariaLabel="Hero interactive showcase switcher"
          baseSize={38}
          distance={100}
          items={dockItems}
          magnification={56}
          variant="glass"
        />
      </div>
    </div>
  );
};
