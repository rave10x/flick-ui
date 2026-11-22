import { ArrowRightIcon, SparklesIcon } from "lucide-react";
import Link from "next/link";

import { HeroWall } from "@/components/site/home/hero-wall";
import type { WallItem } from "@/components/site/home/hero-wall";
import { Reveal } from "@/components/site/home/reveal";
import { Frame, Select } from "@/components/site/home/ui";
import { CountUp } from "@/components/site/home/count-up";
import { OdometerDemo } from "@/components/site/odometer-demo";
import { blocks, components } from "@/lib/registry";
import { templates } from "@/lib/templates";
import { KeyCap } from "@/registry/flick/key-cap";
import { Knob } from "@/registry/flick/knob";

const STATS = [
  { label: "Components", value: components.length },
  { label: "Page blocks", value: blocks.length },
  { label: "Templates", value: templates.length },
];

const TECH = ["Next.js", "React", "Tailwind", "Motion", "shadcn CLI"];

const buildWall = (): WallItem[] => {
  const pane = (id: string, index: number, title: string, tag: string): WallItem => ({
    href: `/templates/${id}`,
    image: `/templates/${id}-${index}.jpg`,
    tag,
    title,
  });
  return [
    pane("fathom", 1, "Agency landing page", "Template"),
    { href: "/components/knob", node: <Knob defaultValue={62} label="Gain" />, tag: "Control", title: "Knob" },
    pane("tidemark", 3, "Case study grid", "Template"),
    pane("tidemark", 1, "Marketing agency", "Template"),
    {
      href: "/components/key-cap",
      node: (
        <div className="flex gap-2">
          <KeyCap keyName="Meta" label="⌘" />
          <KeyCap keyName="k" label="K" />
        </div>
      ),
      tag: "Control",
      title: "Key cap",
    },
    pane("folio", 2, "Project list", "Template"),
    pane("folio", 1, "Developer portfolio", "Template"),
    { href: "/components/odometer", node: <OdometerDemo controls={false} />, tag: "Data", title: "Odometer" },
    pane("fathom", 3, "Services grid", "Template"),
    pane("folio", 3, "Bento about", "Template"),
    pane("fathom", 2, "Interactive process", "Template"),
    pane("tidemark", 2, "Services list", "Template"),
    pane("joist", 1, "Coworking landing page", "Template"),
    pane("joist", 2, "Interactive floor plan", "Template"),
  ];
};

export const Hero = () => (
  <section className="relative overflow-hidden">
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[640px] [background:radial-gradient(55%_60%_at_78%_10%,color-mix(in_oklab,var(--primary)_18%,transparent),transparent)]"
    />
    <Frame className="relative px-6 pt-16 pb-20 md:px-10 lg:min-h-[720px] lg:pt-24">
      <div className="relative z-10 flex flex-col items-start gap-7 lg:w-[46%]">
        <Reveal>
          <Link
            className="bg-card hover:bg-accent group inline-flex items-center gap-2.5 rounded-xl border py-1.5 pr-3 pl-2 text-sm shadow-sm transition-colors"
            href="/templates"
          >
            <span className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white">
              <SparklesIcon className="size-3" />
              New
            </span>
            <span className="font-medium whitespace-nowrap">Full-page templates</span>
            <span className="text-muted-foreground hidden sm:inline">with live preview</span>
            <ArrowRightIcon className="text-muted-foreground size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="text-[2.7rem] leading-[1.06] font-bold tracking-tight text-balance sm:text-6xl lg:text-[3.9rem]">
            The React component library for <Select>animated</Select> interfaces.
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="text-muted-foreground max-w-lg text-lg leading-relaxed text-pretty">
            {components.length} pre-styled components, {blocks.length} page blocks and {templates.length} complete templates,
            built with React, Tailwind CSS and Motion. Install any of them with one command, then edit every line.
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="flex flex-wrap gap-3">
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
        <Reveal delay={0.24}>
          <dl className="flex gap-9 pt-2">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dd className="text-3xl font-bold tracking-tight">
                  <CountUp to={stat.value} />
                </dd>
                <dt className="text-muted-foreground text-xs">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="text-muted-foreground flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <span>Built on</span>
            {TECH.map((item) => (
              <span className="text-foreground/80 font-medium" key={item}>
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </Frame>
    <div className="absolute inset-y-0 right-0 hidden w-[56vw] lg:block">
      <HeroWall items={buildWall()} />
    </div>
  </section>
);
