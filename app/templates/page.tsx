import { ArrowUpRightIcon, CheckIcon } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

import { CopyButton } from "@/components/site/copy-button";
import { CtaFooter } from "@/components/site/home/cta-footer";
import { Reveal } from "@/components/site/home/reveal";
import { PageHeader } from "@/components/site/page-header";
import { buildSocialMetadata } from "@/lib/og/metadata";
import { getInstallCommand } from "@/lib/registry";
import { templates } from "@/lib/templates";
import templateMeta from "@/registry/templates/meta.json";

export const metadata: Metadata = buildSocialMetadata(
  "Templates — Flick UI",
  "Complete, responsive page templates you install with one command.",
  "/templates"
);

const INCLUDES = [
  "Layouts that stack into one column on small screens",
  "Light mode by default, with a dark mode toggle",
  "Theme changes that spread from the corner of the screen",
  "Custom illustrations, project mockups and product photography",
];

const TemplatesPage = () => (
  <main className="flex-1">
    <PageHeader
      count={`${templates.length} templates`}
      description="Each template is a complete page with real copy, light and dark mode and micro-interactions. Install it into a Next.js project and replace the content with your own."
      eyebrow="Templates"
      title="Whole pages, one command"
    />

    <div className="mx-auto w-full max-w-[1080px] px-4 py-14 sm:px-6">
      <div className="bg-border grid gap-px overflow-hidden rounded-2xl border md:grid-cols-2">
        {templates.map((template, index) => {
          const meta = templateMeta.find((item) => item.slug === template.slug);
          const command = getInstallCommand(template.slug);
          return (
            <Reveal
              className={`bg-background ${index === 0 ? "md:col-span-2" : ""}`}
              delay={(index % 2) * 0.06}
              key={template.slug}
            >
              <article className="group flex h-full flex-col gap-6 p-4 sm:p-5" id={template.slug}>
                <Link
                  className="bg-muted relative block overflow-hidden rounded-xl border"
                  href={`/templates/${template.id}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={`${template.name} template preview`}
                    className={`w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025] ${index === 0 ? "aspect-[2/1]" : "aspect-[16/10]"}`}
                    height={655}
                    loading={index < 2 ? "eager" : "lazy"}
                    src={template.panes[0]}
                    width={1176}
                  />
                  <span className="bg-foreground text-background absolute right-3 bottom-3 inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100">
                    Live preview <ArrowUpRightIcon className="size-3.5" />
                  </span>
                </Link>
                <div className="flex flex-1 flex-col gap-3 px-1">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-xl font-semibold tracking-tight">{template.name}</h2>
                    <span className="text-muted-foreground rounded-full border px-2.5 py-0.5 font-mono text-[11px]">
                      {template.kind}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm text-pretty">{template.subtitle}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {template.tags.map((tag) => (
                      <li className="text-muted-foreground rounded-md border px-2 py-0.5 font-mono text-[11px]" key={tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-muted/50 flex items-center justify-between gap-2 rounded-lg border py-1 pr-1 pl-3">
                  <code className="text-muted-foreground min-w-0 truncate font-mono text-xs">
                    <span className="text-foreground">$</span> {command}
                  </code>
                  <CopyButton value={command} />
                </div>
                <p className="text-muted-foreground -mt-3 px-1 text-xs">
                  Adds {meta?.files.length} files and replaces <code className="font-mono">app/page.tsx</code> and{" "}
                  <code className="font-mono">app/layout.tsx</code>.
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal>
        <section className="mt-14 grid gap-8 border-t pt-12 md:grid-cols-[1fr_1.4fr]">
          <h2 className="text-2xl font-semibold tracking-[-0.03em]">Every template includes</h2>
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {INCLUDES.map((item) => (
              <li className="flex items-start gap-3 text-sm" key={item}>
                <span className="bg-foreground text-background mt-0.5 grid size-5 shrink-0 place-items-center rounded-full">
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
