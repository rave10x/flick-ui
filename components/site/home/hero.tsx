import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { HeroShelf } from "@/components/site/home/hero-shelf";
import { InstallCommand } from "@/components/site/home/install-command";
import { Reveal } from "@/components/site/home/reveal";
import { Frame } from "@/components/site/home/ui";
import { getInstallTarget } from "@/lib/registry";
import { templates } from "@/lib/templates";
import { CalloutLink } from "@/registry/flick/callout-link";
import { DirectionalButton } from "@/registry/flick/directional-button";

export const Hero = () => (
  <section className="relative overflow-x-clip">
    <Frame className="px-5 pt-12 pb-16 sm:px-8 lg:px-12 lg:pt-20 lg:pb-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col items-start text-left lg:col-span-6">
          <Reveal>
            <h1 className="text-[2.65rem] leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:text-[4.15rem]">
              Physical, tactile UI for React.
            </h1>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="text-muted-foreground mt-5 max-w-lg text-[16px] leading-relaxed text-pretty sm:text-[17px]">
              Spring-driven controls, 3D surfaces, and motion primitives you own in a single file.
              Built for Next.js, Tailwind CSS, and Motion.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/components/flik-stack">
                <DirectionalButton
                  activeTextClassName="text-white"
                  className="bg-foreground text-background h-12 rounded-xl border-0 px-6 text-sm font-medium shadow-sm"
                  fillClassName="bg-blue-600"
                >
                  <span className="inline-flex items-center gap-2">
                    Browse components
                    <ArrowRightIcon className="size-4" />
                  </span>
                </DirectionalButton>
              </Link>

              <CalloutLink
                className="h-11 px-2 text-sm font-medium"
                href="/templates"
                preview={{
                  description:
                    "Full multi-section Next.js sites built with Flick UI components.",
                  tag: `${templates.length} templates`,
                  title: "Production Templates",
                  url: "flick-ui.vercel.app/templates",
                }}
              >
                View templates
              </CalloutLink>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-8 w-full max-w-md">
              <InstallCommand target={getInstallTarget("flik-stack")} />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <HeroShelf />
        </div>
      </div>
    </Frame>
  </section>
);
