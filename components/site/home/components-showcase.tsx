import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";

import { FeaturedPreview } from "@/components/site/home/featured-previews";
import { Reveal } from "@/components/site/home/reveal";
import { DashedRule, Frame, Select, SectionTitle } from "@/components/site/home/ui";
import { components } from "@/lib/registry";

const FEATURED = [
  "flik-404",
  "flik-cards",
  "flik-rolodex",
  "flik-shutter",
  "flik-waveform",
  "fluid-notch",
];

export const ComponentsShowcase = () => {
  const featured = FEATURED.flatMap((slug) =>
    components.filter((component) => component.slug === slug)
  );

  return (
    <section>
      <DashedRule />
      <Frame>
        <SectionTitle
          badge="Components"
          count={`${components.length} components`}
          text="Original interactive controls, 3D surfaces, audio waveforms, and art-directed 404 pages — every single preview is live."
          title={
            <>
              Signature <Select>components</Select> you can test right here
            </>
          }
        />
        <div className="px-4 pb-10 sm:px-6 md:px-10">
          <div className="bg-border grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((component, index) => (
              <Reveal className="bg-background min-w-0" delay={(index % 3) * 0.06} key={component.slug}>
                <article className="group hover:bg-muted/35 relative flex h-full min-w-0 flex-col gap-4 p-3.5 transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-inset sm:p-4">
                  <div className="bg-muted/35 relative z-10 flex h-[17.5rem] min-w-0 items-center justify-center overflow-hidden rounded-xl border p-2.5 sm:h-[18.5rem] sm:p-3">
                    <FeaturedPreview slug={component.slug} />
                    <span className="bg-background/90 text-muted-foreground pointer-events-none absolute top-2.5 left-2.5 z-10 rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-wide backdrop-blur">
                      {component.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 px-1 pb-1">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-semibold tracking-tight">
                        <Link
                          className="outline-none after:absolute after:inset-0"
                          href={`/components/${component.slug}`}
                        >
                          {component.title}
                        </Link>
                      </h3>
                      <ArrowUpRightIcon
                        aria-hidden="true"
                        className="text-muted-foreground group-hover:text-foreground size-4 shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {component.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="flex justify-center px-6 pb-20 md:px-10">
          <Link
            className="bg-foreground text-background inline-flex h-11 items-center gap-2 rounded-md px-5 text-sm font-medium transition-opacity hover:opacity-85"
            href="/components/flik-stack"
          >
            Browse all {components.length} components
            <ArrowRightIcon className="size-4" />
          </Link>
        </Reveal>
      </Frame>
    </section>
  );
};
