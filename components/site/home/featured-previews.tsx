"use client";

import { useState } from "react";
import { BounceCards } from "@/registry/flick/bounce-cards";
import { SplitFlap } from "@/registry/flick/split-flap";
import { FlikCard } from "@/registry/flick/flik-cards";
import { FlikShutter } from "@/registry/flick/flik-shutter";
import { FlikWaveform } from "@/registry/flick/flik-waveform";
import type { FluidNotchQuestion } from "@/registry/flick/fluid-notch";
import { FluidNotch } from "@/registry/flick/fluid-notch";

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

const words = ["FLICK", "HELLO", "REACT", "BUILD"];

function FlipBoard() {
  const [index, setIndex] = useState(0);
  return (
    <button
      className="cursor-pointer rounded-lg shadow-xl transition-transform hover:-translate-y-1 active:translate-y-0"
      aria-label="Flip to next word"
      onClick={() => setIndex((index + 1) % words.length)}
    >
      <SplitFlap value={words[index]} />
    </button>
  );
}

export const FeaturedPreview = ({ slug }: { slug: string }) => {
  switch (slug) {
    case "split-flap":
      return <FlipBoard />;
    case "bounce-cards":
      return (
        <BounceCards
          className="scale-110"
          images={[
            { src: "/demo/travel-04.jpg", alt: "City avenue at sunset" },
            { src: "/demo/travel-07.jpg", alt: "Paris bridge at dusk" },
            { src: "/demo/travel-11.jpg", alt: "Galata Tower in Istanbul" },
          ]}
        />
      );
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
    case "flik-shutter":
      return (
        <FlikShutter
          backBadge="Night"
          backImage="/demo/travel-03.jpg"
          backImageAlt="View from an airplane"
          backTitle="Window seat"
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
