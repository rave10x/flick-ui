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
    <Frame className="px-5 pt-10 pb-14 sm:px-8 lg:px-12 lg:pt-16 lg:pb-20">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="flex flex-col items-start text-left lg:col-span-6">
          <Reveal>
            <h1 className="font-[family-name:var(--font-heading)] text-[2.75rem] leading-[1.01] font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:text-[4.25rem]">
              Physical, tactile
              <br className="hidden sm:inline" /> UI for React.
            </h1>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="text-muted-foreground mt-5 max-w-lg text-[16px] leading-[1.6] text-pretty sm:text-[17px]">
              Spring-driven controls, 3D surfaces, and motion primitives you own in a single file.
              Built for Next.js, Tailwind CSS, and Motion.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/components/flik-stack">
                <DirectionalButton
                  activeTextClassName="text-white"
                  className="bg-foreground text-background h-12 rounded-xl border-0 px-6 text-sm font-medium shadow-[0_8px_20px_-8px_rgba(17,19,24,0.35)]"
                  fillClassName="bg-[#386BFF]"
                >
                  <span className="group/btn inline-flex items-center gap-2">
                    Browse components
                    <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                  </span>
                </DirectionalButton>
              </Link>

              <CalloutLink
                className="text-foreground/80 hover:text-foreground h-11 px-2 text-sm font-medium transition-colors"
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
            <div className="mt-9 w-full max-w-md">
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
