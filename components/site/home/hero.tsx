import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { InstallCommand } from "@/components/site/home/install-command";
import { HeroShelf } from "@/components/site/home/hero-shelf";
import { Reveal } from "@/components/site/home/reveal";
import { Frame, Select } from "@/components/site/home/ui";
import { blocks, components, getInstallTarget } from "@/lib/registry";
import { templates } from "@/lib/templates";

export const Hero = () => (
  <section className="relative overflow-x-clip">
    {/* Theme-aware bespoke hero sculpture artwork */}
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[760px] overflow-hidden [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.92)_48%,transparent_100%)]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        className="size-full object-cover object-center opacity-75 dark:hidden"
        src="/hero/hero-light.jpg"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        className="hidden size-full object-cover object-center opacity-85 dark:block"
        src="/hero/hero-dark.jpg"
      />
      {/* Soft top-center wash so headline contrast stays crisp */}
      <div className="from-background/70 via-background/30 to-transparent absolute inset-0 bg-gradient-to-b" />
    </div>

    {/* Subtle architectural grid overlay */}
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[560px] [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_5%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_5%,transparent)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(60%_80%_at_50%_0%,#000,transparent)]"
    />

    <Frame className="relative pt-10 pb-10 lg:pt-14">
      <div className="mx-auto flex max-w-[60rem] flex-col items-center gap-5 px-5 text-center sm:px-6">
        <Reveal>
          <Link
            className="bg-background/85 hover:bg-accent/70 text-muted-foreground inline-flex max-w-full items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md transition-colors"
            href="/components/flik-stack"
          >
            <span className="size-1.5 shrink-0 rounded-full bg-blue-600" />
            <span className="truncate">
              New: Flik Stack, Flik Shutter, Flik Cards &amp; Container Scroll
            </span>
            <ArrowRightIcon className="size-3 shrink-0" />
          </Link>
        </Reveal>
        <Reveal delay={0.04}>
          <h1 className="text-[2.35rem] leading-[1.05] font-semibold tracking-[-0.045em] text-balance sm:text-5xl lg:text-[4rem]">
            The React component library for <Select>animated</Select> interfaces
          </h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-muted-foreground max-w-xl text-[16px] leading-relaxed text-pretty sm:text-[17px]">
            {components.length} interactive components, {blocks.length} tactile blocks and {templates.length} full templates. Install any piece with a single CLI command.
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            <Link
              className="bg-foreground text-background inline-flex h-11 items-center gap-2 rounded-md px-4 text-sm font-medium whitespace-nowrap transition-colors hover:opacity-85 sm:px-5"
              href="/components/flik-stack"
            >
              Browse components
              <ArrowRightIcon className="size-4 max-sm:hidden" />
            </Link>
            <Link
              className="bg-background hover:bg-accent inline-flex h-11 items-center rounded-md border px-4 text-sm font-medium whitespace-nowrap transition-colors sm:px-5"
              href="/templates"
            >
              View templates
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="mt-10">
        <HeroShelf />
      </div>
      <div className="mx-auto mt-8 w-full max-w-xl px-4 sm:px-6">
        <InstallCommand target={getInstallTarget("flik-stack")} />
      </div>
    </Frame>
  </section>
);
