import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { IslandDemo } from "@/components/site/island-demo";
import { OdometerDemo } from "@/components/site/odometer-demo";
import { RadialDemo } from "@/components/site/radial-demo";
import { ToastDemo } from "@/components/site/toast-demo";
import { groups } from "@/lib/registry";
import { AvatarFan } from "@/registry/flick/avatar-fan";
import { KeyCap } from "@/registry/flick/key-cap";
import { Knob } from "@/registry/flick/knob";
import { ScrollVelocityText } from "@/registry/flick/scroll-velocity-text";
import { SlideToConfirm } from "@/registry/flick/slide-to-confirm";
import type { ReactNode } from "react";

const GRID =
  "[background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_9%,transparent)_1px,transparent_1px)] [background-size:22px_22px]";

const Tile = ({
  category,
  children,
  className,
  tone = "card",
}: {
  category: string;
  children: ReactNode;
  className?: string;
  tone?: "card" | "accent";
}) => {
  const group = groups.find((item) => item.name === category);
  const first = group?.items[0];
  return (
    <section
      className={`relative flex flex-col overflow-hidden rounded-2xl border ${
        tone === "accent" ? "bg-blue-600 text-white" : `bg-card ${GRID}`
      } ${className ?? ""}`}
    >
      <div className="flex min-h-56 flex-1 items-center justify-center p-8">{children}</div>
      <div
        className={`flex items-center justify-between gap-4 border-t px-6 py-4 ${
          tone === "accent" ? "border-white/20" : ""
        }`}
      >
        <div>
          <h3 className="font-semibold">{category}</h3>
          <p className={`text-sm ${tone === "accent" ? "text-white/75" : "text-muted-foreground"}`}>
            {group?.items.map((item) => item.title).join(", ")}
          </p>
        </div>
        {first && (
          <Link
            aria-label={`Open ${category}`}
            className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
              tone === "accent" ? "border-white/30 hover:bg-white/15" : "hover:bg-accent"
            }`}
            href={`/components/${first.slug}`}
          >
            <ArrowRightIcon className="size-4" />
          </Link>
        )}
      </div>
    </section>
  );
};

const Home = () => (
  <main className="flex-1">
    <section className="mx-auto grid w-full max-w-[90rem] items-center gap-12 px-6 pt-16 pb-20 lg:grid-cols-[1fr_1.05fr] lg:pt-24">
      <div className="flex flex-col items-start gap-6">
        <h1 className="text-5xl font-bold tracking-tight text-balance sm:text-6xl">
          Animated React components you own.
        </h1>
        <p className="text-muted-foreground max-w-md text-lg text-pretty">
          Pre-styled, copy-paste components built with Motion and Tailwind. Install any of them with one command, then change anything.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_8px_20px_-6px_rgb(37_99_235/0.55)] transition-colors hover:bg-blue-500"
            href="/components/slide-to-confirm"
          >
            Browse components
            <ArrowRightIcon className="size-4" />
          </Link>
          <Link
            className="bg-card hover:bg-accent inline-flex h-12 items-center rounded-xl border px-6 text-sm font-semibold transition-colors"
            href="/components/toast"
          >
            Next.js kit
          </Link>
        </div>
      </div>

      <div className={`bg-card flex flex-col items-center gap-8 rounded-2xl border p-8 shadow-sm sm:p-10 ${GRID}`}>
        <IslandDemo auto controls={false} />
        <OdometerDemo controls={false} />
        <SlideToConfirm />
      </div>
    </section>

    <section className="mx-auto grid w-full max-w-[90rem] gap-4 px-6 pb-24 lg:grid-cols-12">
      <Tile category="Controls" className="lg:col-span-7">
        <div className="flex flex-wrap items-center justify-center gap-10">
          <Knob defaultValue={62} label="Gain" />
          <div className="flex gap-2">
            <KeyCap keyName="Meta" label="⌘" />
            <KeyCap keyName="k" label="K" />
          </div>
        </div>
      </Tile>
      <Tile category="Surfaces" className="lg:col-span-5" tone="accent">
        <RadialDemo />
      </Tile>
      <Tile category="Data & media" className="lg:col-span-5">
        <div className="pt-8">
          <AvatarFan
            people={[
              { name: "Mira Okafor", role: "Design" },
              { name: "Jon Reyes", role: "Engineering" },
              { name: "Ana Ferreira", role: "Product" },
              { name: "Sam Whitfield", role: "Data" },
            ]}
          />
        </div>
      </Tile>
      <Tile category="Motion" className="lg:col-span-7">
        <div className="w-full">
          <ScrollVelocityText className="text-4xl font-bold tracking-tight">
            Scroll to feel it
          </ScrollVelocityText>
        </div>
      </Tile>
      <Tile category="Next.js kit" className="lg:col-span-12">
        <ToastDemo />
      </Tile>
    </section>

    <footer className="border-t">
      <div className="text-muted-foreground mx-auto flex max-w-[90rem] items-center justify-between px-6 py-6 text-sm">
        <span>Flick UI</span>
        <span>Built with Next.js, Tailwind and Motion.</span>
      </div>
    </footer>
  </main>
);

export default Home;
