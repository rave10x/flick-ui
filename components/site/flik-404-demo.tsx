"use client";

import { useState } from "react";

import { CopyButton } from "@/components/site/copy-button";
import { PropsTable, type PropDoc } from "@/components/site/props-table";
import { cn } from "@/lib/utils";
import { Flik404, type Flik404Variant } from "@/registry/flick/flik-404";

const PROPS_404: PropDoc[] = [
  {
    default: '"editorial"',
    description:
      'Page architecture: "editorial" (theme-adaptive split layout) | "portal" (dark obsidian hero + route scanner) | "minimal" (centered sculptural frame).',
    name: "variant",
    type: "Flik404Variant",
  },
  {
    default: '"404"',
    description: "HTTP or custom status code badge.",
    name: "code",
    type: "string",
  },
  {
    default: '"This doorway leads nowhere."',
    description: "Main 404 headline.",
    name: "title",
    type: "string",
  },
  {
    default: "default copy",
    description: "Supporting explanation below the headline.",
    name: "description",
    type: "string",
  },
  {
    default: '"/404/sculpt-light.jpg"',
    description: "Light-mode visual artwork URL shown inside the 3D pointer-tilt frame.",
    name: "image",
    type: "string",
  },
  {
    default: '"/404/portal-dark.jpg"',
    description: "Dark-mode visual artwork URL (also used by the dark portal variant).",
    name: "darkImage",
    type: "string",
  },
  {
    default: '"/"',
    description: "Destination URL for the primary back button.",
    name: "backHref",
    type: "string",
  },
  {
    default: '"Back home"',
    description: "Label on the primary back button.",
    name: "backLabel",
    type: "string",
  },
  {
    default: "3 route cards",
    description: "Array of helpful destination links ({ label, href, description }).",
    name: "links",
    type: "Flik404Link[]",
  },
  {
    default: "—",
    description: "Optional extra action button rendered beside the primary actions.",
    name: "extraAction",
    type: "ReactNode",
  },
];

const SnippetBlock = ({ code }: { code: string }) => (
  <div className="bg-card relative overflow-hidden rounded-xl border">
    <div className="absolute top-1.5 right-1.5 z-10">
      <CopyButton value={code} />
    </div>
    <pre className="overflow-x-auto p-4 pr-12 font-mono text-[12.5px] leading-relaxed">
      <code>{code}</code>
    </pre>
  </div>
);

export const Flik404Demo = () => {
  const [variant, setVariant] = useState<Flik404Variant>("editorial");

  return (
    <div className="@container flex w-full flex-col items-center gap-4 p-3 @sm:p-5">
      <div
        aria-label="404 page designs"
        className="bg-muted/80 inline-flex gap-1 rounded-xl border p-1"
        role="tablist"
      >
        {(
          [
            { id: "editorial", label: "Editorial" },
            { id: "portal", label: "Portal (Dark)" },
            { id: "minimal", label: "Minimal" },
          ] as const
        ).map((item) => (
          <button
            aria-selected={variant === item.id}
            className={cn(
              "cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
              variant === item.id
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
            key={item.id}
            onClick={() => setVariant(item.id)}
            role="tab"
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>

      <Flik404 className="py-4 @sm:py-6" variant={variant} />
    </div>
  );
};

export const Flik404Docs = () => {
  const [variant, setVariant] = useState<Flik404Variant>("portal");
  const [code, setCode] = useState("404");

  const customSnippet = `// app/not-found.tsx
import { Flik404 } from "@/components/ui/flik-404";

export default function NotFound() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <Flik404
        variant="${variant}"
        code="${code}"
        image="/404/sculpt-light.jpg"
        darkImage="/404/portal-dark.jpg"
      />
    </main>
  );
}`;

  return (
    <div className="flex flex-col gap-12 border-t pt-10">
      {/* How & Where to Use */}
      <section className="flex scroll-mt-24 flex-col gap-5" id="how-to-use">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            How &amp; where to use
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Drop straight into Next.js App Router&apos;s <code className="font-mono text-foreground">app/not-found.tsx</code> or custom error boundaries.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              badge: "app/not-found.tsx",
              text: "Render Flik404 as your global Next.js 404 fallback — it automatically adapts between light and dark artwork.",
              title: "Global App Router 404",
            },
            {
              badge: "variant=\"portal\"",
              text: "Use the high-contrast obsidian portal design with an interactive route re-scan cue for developer docs and SaaS dashboards.",
              title: "Dark Studio & Docs Routes",
            },
            {
              badge: "links={...}",
              text: "Surface your 3 highest-traffic pages (Docs, Pricing, Changelog) so lost visitors convert instead of bouncing.",
              title: "Guided Recovery Links",
            },
            {
              badge: "Live on this site",
              text: "Try visiting any nonexistent route on this site (like /missing-page) to see Flik404 live as the real 404 page.",
              title: "Built Into Flick UI",
            },
          ].map((item) => (
            <div className="bg-card rounded-2xl border p-5" key={item.title}>
              <code className="bg-muted/70 text-foreground rounded-md border px-2 py-0.5 font-mono text-[11px]">
                {item.badge}
              </code>
              <h3 className="mt-2.5 text-sm font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Portal & Minimal Gallery */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="examples">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Portal &amp; minimal variations
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Switch between the dark obsidian portal and centered Swiss minimal layout.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <Flik404 variant="portal" />
          <div className="bg-card rounded-3xl border">
            <Flik404 variant="minimal" />
          </div>
        </div>
      </section>

      {/* Customization playground */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="playground">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Next.js integration snippet
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Pick a preset and status code to generate your <code className="font-mono text-foreground">app/not-found.tsx</code> file.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["editorial", "portal", "minimal"] as const).map((v) => (
            <button
              aria-pressed={variant === v}
              className={cn(
                "cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-xs capitalize transition-colors",
                variant === v
                  ? "border-blue-500/50 bg-blue-500/10 text-blue-600 dark:text-blue-400"
                  : "bg-card text-muted-foreground hover:text-foreground"
              )}
              key={v}
              onClick={() => setVariant(v)}
              type="button"
            >
              {v}
            </button>
          ))}
          {(["404", "410", "500"] as const).map((c) => (
            <button
              aria-pressed={code === c}
              className={cn(
                "cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-xs transition-colors",
                code === c
                  ? "border-foreground/30 bg-muted text-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground"
              )}
              key={c}
              onClick={() => setCode(c)}
              type="button"
            >
              Code: {c}
            </button>
          ))}
        </div>

        <SnippetBlock code={customSnippet} />
      </section>

      <PropsTable
        description="Props accepted by Flik404."
        props={PROPS_404}
      />
    </div>
  );
};
