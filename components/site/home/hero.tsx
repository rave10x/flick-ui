import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { InstallCommand } from "@/components/site/home/install-command";
import { HeroShelf } from "@/components/site/home/hero-shelf";
import { Reveal } from "@/components/site/home/reveal";
import { Frame, Select } from "@/components/site/home/ui";
import { blocks, components, getInstallTarget } from "@/lib/registry";
import { templates } from "@/lib/templates";

export const Hero = () => (
  <section className="relative overflow-hidden">
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[560px] [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_6%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_6%,transparent)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(60%_80%_at_50%_0%,#000,transparent)]"
    />
    <Frame className="relative pt-12 pb-10 lg:pt-16">
      <div className="mx-auto flex max-w-[60rem] flex-col items-center gap-5 px-6 text-center">
        <Reveal>
          <h1 className="text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.045em] text-balance sm:text-5xl lg:text-[4rem]">
            The React component library for <Select>animated</Select> interfaces
          </h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-muted-foreground max-w-xl text-[17px] leading-relaxed text-pretty">
            {components.length} components, {blocks.length} blocks and {templates.length} full templates. Install one with a single command, then edit every line.
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="flex justify-center gap-2.5 sm:gap-3">
            <Link
              className="bg-foreground text-background inline-flex h-11 items-center gap-2 rounded-md px-4 whitespace-nowrap sm:px-5 text-sm font-medium transition-colors hover:opacity-85"
              href="/components/slide-to-confirm"
            >
              Browse components
              <ArrowRightIcon className="size-4 max-sm:hidden" />
            </Link>
            <Link
              className="bg-background hover:bg-accent inline-flex h-11 items-center rounded-md border px-4 whitespace-nowrap sm:px-5 text-sm font-medium transition-colors"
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
      <div className="mx-auto mt-8 w-full max-w-xl px-6">
        <InstallCommand target={getInstallTarget("slide-to-confirm")} />
      </div>
    </Frame>
  </section>
);
