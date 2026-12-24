import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { Frame, SectionRule } from "@/components/site/home/ui";
import { DirectionalButton } from "@/registry/flick/directional-button";

const COLUMNS = [
  {
    links: [
      { href: "/components/flik-stack", label: "Components" },
      { href: "/blocks", label: "Blocks" },
      { href: "/illustrations", label: "Illustrations" },
      { href: "/templates", label: "Templates" },
    ],
    title: "Library",
  },
  {
    links: [
      { href: "/templates/fathom", label: "Fathom — agency" },
      { href: "/templates/tidemark", label: "Tidemark — marketing" },
      { href: "/templates/folio", label: "Folio — portfolio" },
      { href: "/templates/joist", label: "Joist — coworking" },
      { href: "/templates/kern", label: "Kern — design engineer" },
      { href: "/templates/trace", label: "Trace — robotics hardware" },
    ],
    title: "Templates",
  },
];

export const CtaFooter = () => (
  <>
    <section>
      <SectionRule />
      <Frame className="px-6 py-20 md:px-10">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-4xl">
              Start building with Flick UI
            </h2>
            <p className="text-muted-foreground mt-3 text-base text-pretty sm:text-[17px]">
              Pick a component, block, or full template and add it to your Next.js project in one
              command.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/components/flik-stack">
              <DirectionalButton
                activeTextClassName="text-white"
                className="bg-foreground text-background h-11 rounded-xl border-0 px-5 text-sm font-medium shadow-sm"
                fillClassName="bg-blue-600"
              >
                <span className="inline-flex items-center gap-2">
                  Browse components
                  <ArrowRightIcon className="size-4" />
                </span>
              </DirectionalButton>
            </Link>
            <Link
              className="bg-background hover:bg-accent inline-flex h-11 items-center rounded-xl border px-5 text-sm font-medium transition-colors"
              href="/templates"
            >
              View templates
            </Link>
          </div>
        </div>
      </Frame>
    </section>

    <footer className="border-t">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-6 py-14 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-xs">
          <p className="text-lg font-semibold tracking-tight">Flick UI</p>
          <p className="text-muted-foreground mt-3 text-sm text-pretty">
            Animated React components, blocks, and templates you copy directly into your project.
          </p>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="text-muted-foreground font-mono text-xs tracking-[0.14em] uppercase">
              {column.title}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    className="text-foreground/80 hover:text-foreground transition-colors"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className="text-muted-foreground mx-auto flex max-w-[90rem] flex-wrap items-center justify-between gap-2 px-6 py-5 text-sm">
          <span>© 2026 Flick UI</span>
          <span>Built with Next.js, Tailwind CSS, and Motion.</span>
        </div>
      </div>
    </footer>
  </>
);
