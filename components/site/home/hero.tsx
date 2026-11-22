import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { InstallCommand } from "@/components/site/home/install-command";
import { COLLAGE } from "@/components/site/home/collage-art";
import { HeroCollage } from "@/components/site/home/hero-collage";
import { Reveal } from "@/components/site/home/reveal";
import { Frame, Select } from "@/components/site/home/ui";
import { blocks, components, REGISTRY_URL } from "@/lib/registry";
import { templates } from "@/lib/templates";

export const Hero = () => (
  <section className="relative overflow-hidden">
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[640px] [background:radial-gradient(55%_55%_at_50%_0%,color-mix(in_oklab,var(--primary)_16%,transparent),transparent)]"
    />
    <Frame className="relative pt-12 pb-10 lg:pt-16">
      <div className="mx-auto flex max-w-[60rem] flex-col items-center gap-5 px-6 text-center">
        <Reveal>
          <h1 className="text-[2.5rem] leading-[1.06] font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.8rem]">
            The React component library for <Select>animated</Select> interfaces
          </h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-muted-foreground max-w-xl text-lg text-pretty">
            {components.length} components, {blocks.length} blocks and {templates.length} full templates. Install one with a single command, then edit every line.
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_8px_20px_-6px_rgb(37_99_235/0.55)] transition-all hover:-translate-y-0.5 hover:bg-blue-500"
              href="/components/slide-to-confirm"
            >
              Browse components
              <ArrowRightIcon className="size-4" />
            </Link>
            <Link
              className="bg-foreground text-background inline-flex h-12 items-center rounded-xl px-6 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:opacity-90"
              href="/templates"
            >
              View templates
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="mt-4 px-2">
        <HeroCollage items={COLLAGE} />
      </div>
      <div className="mx-auto mt-2 w-full max-w-xl px-6">
        <InstallCommand url={`${REGISTRY_URL}/r/slide-to-confirm.json`} />
      </div>
    </Frame>
  </section>
);
