import { ArrowUpRightIcon, LayersIcon, TerminalIcon } from "lucide-react";
import Link from "next/link";

import { CopyButton } from "@/components/site/copy-button";

export interface TocEntry {
  href: string;
  label: string;
}

export const DocsRail = ({
  command,
  dependencies,
  toc,
}: {
  command: string;
  dependencies: string[];
  toc: TocEntry[];
}) => (
  <aside className="sticky top-24 hidden max-h-[calc(100vh-7rem)] w-64 shrink-0 overflow-y-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:block">
    <div className="flex flex-col gap-5">
      {/* On this page */}
      <div className="flex flex-col gap-2.5 px-1">
        <p className="text-muted-foreground font-mono text-[11px] font-medium tracking-wider uppercase">
          On this page
        </p>
        <nav aria-label="On this page" className="flex flex-col border-l">
          {toc.map((entry) => (
            <a
              className="text-muted-foreground hover:text-foreground hover:border-foreground -ml-px border-l border-transparent py-1.5 pl-3.5 text-xs font-medium transition-colors"
              href={entry.href}
              key={entry.href}
            >
              {entry.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Quick CLI card */}
      <div className="bg-card flex flex-col gap-2.5 rounded-2xl border p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase">
            <TerminalIcon className="size-3.5" />
            Registry CLI
          </span>
          <CopyButton className="size-7" value={command} />
        </div>
        <code className="bg-muted/70 text-foreground block truncate rounded-lg border px-2.5 py-2 font-mono text-[11.5px]">
          {command}
        </code>
        {dependencies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {dependencies.map((dep) => (
              <span
                className="bg-muted/50 text-muted-foreground rounded-md border px-2 py-0.5 font-mono text-[11px]"
                key={dep}
              >
                {dep}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Flick Templates & Builder card */}
      <div className="bg-card relative overflow-hidden rounded-2xl border p-4">
        <div
          aria-hidden="true"
          className="bg-muted/40 mb-3.5 flex h-24 items-center justify-center overflow-hidden rounded-xl border [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_10%,transparent)_1px,transparent_1px)] [background-size:14px_14px]"
        >
          <div className="flex items-center gap-2">
            <div className="bg-background h-14 w-20 -rotate-3 rounded-lg border p-2 shadow-sm">
              <div className="bg-primary/20 h-2 w-8 rounded-full" />
              <div className="bg-muted mt-2 h-1.5 w-12 rounded" />
              <div className="bg-muted mt-1 h-1.5 w-9 rounded" />
            </div>
            <div className="bg-background h-14 w-20 rotate-3 rounded-lg border p-2 shadow-sm">
              <div className="bg-foreground/80 h-2 w-10 rounded-full" />
              <div className="bg-muted mt-2 h-1.5 w-12 rounded" />
              <div className="bg-muted mt-1 h-1.5 w-10 rounded" />
            </div>
          </div>
        </div>

        <p className="text-muted-foreground inline-flex items-center gap-1 font-mono text-[11px]">
          <LayersIcon className="size-3 text-blue-500" />
          Flick UI Kit
        </p>
        <h3 className="mt-1 text-sm font-semibold tracking-tight">
          Ship faster with Templates
        </h3>
        <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
          5 full-page Next.js templates &amp; custom theme builder. Install any page via <code className="font-mono">@flick</code>.
        </p>
        <Link
          className="bg-primary text-primary-foreground mt-3.5 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl text-xs font-medium transition-opacity hover:opacity-90"
          href="/templates"
        >
          Browse templates
          <ArrowUpRightIcon className="size-3.5" />
        </Link>
      </div>
    </div>
  </aside>
);
