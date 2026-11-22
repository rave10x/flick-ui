import { CheckIcon, EyeIcon } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

import { InstallCommand } from "@/components/site/home/install-command";
import { CtaFooter } from "@/components/site/home/cta-footer";
import { Mark, Reveal } from "@/components/site/home/reveal";
import { REGISTRY_URL } from "@/lib/registry";
import { templates } from "@/lib/templates";
import templateMeta from "@/registry/templates/meta.json";

export const metadata: Metadata = {
  description: "Complete, responsive page templates you install with one command.",
  title: "Templates — Flick UI",
};

const INCLUDES = [
  "Responsive layouts that stack into one column on small screens",
  "Light and dark mode that follows the system setting",
  "Theme changes that spread from the corner of the screen",
  "Free Unsplash photos, easy to swap in one file",
];

const TemplatesPage = () => (
  <main className="flex-1">
    <section className="mx-auto w-full max-w-[90rem] px-6 pt-16 pb-12 lg:pt-24">
      <Reveal className="flex max-w-3xl flex-col gap-5">
        <p className="text-muted-foreground font-mono text-xs tracking-[0.18em] uppercase">
          Templates
        </p>
        <h1 className="text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-6xl">
          Whole pages, <Mark>one command</Mark>
        </h1>
        <p className="text-muted-foreground max-w-xl text-lg text-pretty">
          Each template is a complete page with real copy, light and dark mode and micro-interactions.
          Install it into a Next.js project and replace the content with your own.
        </p>
      </Reveal>
    </section>

    <div className="mx-auto flex w-full max-w-[90rem] flex-col gap-24 px-6 pb-28">
      {templates.map((template) => {
        const meta = templateMeta.find((item) => item.slug === template.slug);
        const { name, subtitle } = template;
        return (
          <article
            className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]"
            id={template.slug}
            key={template.slug}
          >
            <Reveal>
              <div className="bg-muted min-w-0 rounded-2xl border p-3 pb-0 shadow-[0_30px_80px_-40px_color-mix(in_oklab,var(--primary)_50%,transparent)]">
                <div className="mb-2 flex items-center gap-1.5 px-1">
                  {[0, 1, 2].map((dot) => (
                    <span className="bg-foreground/15 size-2 rounded-full" key={dot} />
                  ))}
                </div>
                <Link href={`/templates/${template.id}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={`${name} template preview`}
                    className="aspect-[16/9] w-full rounded-t-lg border border-b-0 object-cover object-top transition-opacity hover:opacity-90"
                    height={655}
                    loading="lazy"
                    src={template.panes[0]}
                    width={1176}
                  />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="flex min-w-0 flex-col gap-5">
                <span className="w-fit rounded-full bg-blue-600/10 px-2.5 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                  {template.kind}
                </span>
                <h2 className="text-3xl font-bold tracking-tight">{name}</h2>
                <p className="text-muted-foreground text-pretty">{subtitle}</p>
                <p className="text-muted-foreground text-sm text-pretty">{template.description}</p>
                <ul className="flex flex-wrap gap-2">
                  {template.tags.map((tag) => (
                    <li className="bg-card rounded-md border px-2 py-1 text-xs" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3">
                  <Link
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_8px_20px_-8px_rgb(37_99_235/0.6)] transition-all hover:-translate-y-0.5 hover:bg-blue-500"
                    href={`/templates/${template.id}`}
                  >
                    <EyeIcon className="size-4" />
                    Live preview
                  </Link>
                </div>
                <InstallCommand url={`${REGISTRY_URL}/r/${template.slug}.json`} />
                <p className="text-muted-foreground text-xs">
                  Adds {meta?.files.length} files and replaces <code className="font-mono">app/page.tsx</code> and{" "}
                  <code className="font-mono">app/layout.tsx</code>.
                </p>
              </div>
            </Reveal>
          </article>
        );
      })}

      <Reveal>
        <section className="bg-card rounded-2xl border p-8 sm:p-10">
          <h2 className="text-xl font-semibold tracking-tight">Every template includes</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {INCLUDES.map((item) => (
              <li className="flex items-start gap-3 text-sm" key={item}>
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-blue-600 text-white">
                  <CheckIcon className="size-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
    </div>
    <CtaFooter />
  </main>
);

export default TemplatesPage;
