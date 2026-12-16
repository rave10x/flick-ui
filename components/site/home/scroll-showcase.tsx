"use client";

import { useState } from "react";

import { DashedRule, Frame, SectionBadge, Select } from "@/components/site/home/ui";
import { ContainerScroll } from "@/registry/flick/container-scroll";
import { FlikCard } from "@/registry/flick/flik-cards";
import type { FlikRolodexItem } from "@/registry/flick/flik-rolodex";
import { FlikRolodex } from "@/registry/flick/flik-rolodex";
import { FlikShutter } from "@/registry/flick/flik-shutter";
import { FlikSlider } from "@/registry/flick/flik-slider";
import { FlikWaveform } from "@/registry/flick/flik-waveform";

const ROLODEX_NOTES: FlikRolodexItem[] = [
  {
    badge: "v4.2 · Motion",
    description: "GPU transforms across stacks, shutters, and 3D scroll views.",
    id: "motion",
    image: "/demo/home-09.jpg",
    imageAlt: "Architectural interior photography",
    meta: "60fps verified",
    subtitle: "Spring physics",
    title: "Built for real input",
  },
  {
    badge: "v4.1 · Surfaces",
    description: "Refractive prism cards, kinetic shutters, and tactile dials.",
    id: "surfaces",
    image: "/demo/hotel-02.jpg",
    imageAlt: "Modern concrete studio terrace",
    meta: "Light & Dark",
    subtitle: "Tactile contrast",
    title: "Editorial clarity",
  },
  {
    badge: "v4.0 · Registry",
    description: "Single-command install with @flick/* directly via shadcn CLI.",
    id: "cli",
    image: "/demo/nature-06.jpg",
    imageAlt: "Alpine peaks and still lake",
    meta: "Zero lock-in",
    subtitle: "Full source",
    title: "Yours to customize",
  },
];

export const ScrollShowcase = () => {
  const [tilt, setTilt] = useState(12);

  return (
    <section>
      <DashedRule />
      <Frame className="py-10 sm:py-14">
        <ContainerScroll
          className="py-4 @sm:py-8"
          frame="device"
          fullWidth
          headerTravel={24}
          startAngle={18}
          titleComponent={
            <div className="flex flex-col items-center gap-4 px-2">
              <SectionBadge count="3D Perspective" label="Container Scroll" />
              <h2 className="text-3xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
                Scroll-driven <Select>3D stage</Select> out of the box
              </h2>
              <p className="text-muted-foreground max-w-xl text-sm leading-relaxed text-pretty sm:text-base">
                Every interactive primitive fits together cleanly. Flip kinetic shutters, tune 3D prism tilt, scrub waveforms, and browse the rolodex.
              </p>
            </div>
          }
          viewportClassName="h-auto"
        >
          <div className="grid grid-cols-1 gap-4 p-4 sm:p-6 lg:grid-cols-12">
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
              <FlikShutter
                backBadge="Warm Tone"
                backImage="/demo/home-13.jpg"
                backImageAlt="Minimalist sunlit living room"
                backTitle="Interior Light"
                className="w-full"
                frontBadge="Flip Slats"
                frontImage="/demo/hotel-00.jpg"
                frontImageAlt="Architectural pavilion pool"
                frontTitle="Domino Shutter"
                height={264}
                mode="flip"
                orientation="horizontal"
                slats={8}
                width="100%"
              />

              <div className="bg-muted/30 flex flex-1 flex-col justify-between gap-4 rounded-xl border p-4">
                <FlikSlider
                  label="Card 3D Tilt Angle"
                  max={22}
                  min={2}
                  onValueChange={setTilt}
                  showTicks
                  step={2}
                  unit="°"
                  value={tilt}
                />
                <FlikWaveform
                  barCount={30}
                  duration={24}
                  subtitle="Scrub bars live"
                  title="Stage Audio"
                  variant="compact"
                />
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
              <FlikCard
                accent="#2563eb"
                badge="Prism · Live Tilt"
                className="w-full"
                description="Sweep your pointer across the frame or tune the angle slider."
                footer={`${tilt}° max tilt`}
                image="/demo/travel-01.jpg"
                imageAlt="Coastal cliffside overlook"
                tilt={tilt}
                title="Kinetic Surface"
                variant="prism"
              />

              <div className="flex flex-1 items-center justify-center rounded-xl border bg-muted/20 p-3">
                <FlikRolodex
                  cardHeight={172}
                  cardWidth="100%"
                  className="w-full"
                  items={ROLODEX_NOTES}
                  showWheel
                  variant="editorial"
                />
              </div>
            </div>
          </div>
        </ContainerScroll>
      </Frame>
    </section>
  );
};
