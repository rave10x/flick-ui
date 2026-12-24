import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { FeaturedPreview } from "@/components/site/home/featured-previews";
import { components } from "@/lib/registry";

const featured = [
  ["bounce-cards", "bg-[#e7efff] dark:bg-blue-950/50"],
  ["split-flap", "bg-[#dedfe3] dark:bg-zinc-800"],
  ["flik-shutter", "bg-[#f2e9df] dark:bg-stone-800"],
  ["flik-waveform", "bg-[#ece8fa] dark:bg-violet-950/50"],
  ["flik-cards", "bg-[#e0eeec] dark:bg-teal-950/50"],
  ["fluid-notch", "bg-[#e8ebf0] dark:bg-slate-800"],
];

export const ComponentsShowcase = () => (
  <section id="playground" className="mx-auto max-w-[1280px] scroll-mt-16 px-4 pt-10 pb-16 sm:px-6 md:px-10">
    <div className="mb-6 flex items-center justify-between gap-2">
      <h2 className="font-heading text-xl font-semibold tracking-[-0.045em] sm:text-3xl">
        Component playground
      </h2>
      <Link className="inline-flex shrink-0 items-center gap-2 text-sm font-medium hover:text-brand" href="/components/flik-stack">
        View all <ArrowRight size={16} />
      </Link>
    </div>
    <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {featured.map(([slug, background]) => {
        const component = components.find(item => item.slug === slug);
        if (!component) return null;
        return (
          <article key={slug} className="min-w-0">
            <div className={`relative flex h-72 items-center justify-center overflow-hidden rounded-3xl p-3 ${background}`}>
              <FeaturedPreview slug={slug} />
            </div>
            <h3>
              <Link className="group mt-3 flex items-center justify-between px-1 font-medium tracking-tight hover:text-brand" href={`/components/${slug}`}>
                {component.title}
                <ArrowUpRight className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={17} />
              </Link>
            </h3>
          </article>
        );
      })}
    </div>
  </section>
);
