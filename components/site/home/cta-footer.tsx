import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/site/home/reveal";

const COLUMNS = [
  {
    links: [
      { href: "/components/slide-to-confirm", label: "Components" },
      { href: "/blocks", label: "Blocks" },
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
    ],
    title: "Templates",
  },
];

export const CtaFooter = () => (
  <>
    <section className="mx-auto w-full max-w-[90rem] px-6 pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-6 py-16 text-center text-white sm:py-24">
          <div
            aria-hidden
            className="absolute inset-0 opacity-25 [background-image:radial-gradient(white_1px,transparent_1.2px)] [background-size:16px_16px] [mask-image:radial-gradient(60%_70%_at_50%_50%,black,transparent)]"
          />
          <h2 className="relative mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            Start building with Flick
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-lg text-white/80">
            Pick a component or a full template and have it running in your project in a minute.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-blue-700 shadow-lg transition-transform hover:-translate-y-0.5"
              href="/components/slide-to-confirm"
            >
              Browse components
              <ArrowRightIcon className="size-4" />
            </Link>
            <Link
              className="inline-flex h-12 items-center rounded-xl border border-white/35 px-6 text-sm font-semibold transition-colors hover:bg-white/10"
              href="/templates"
            >
              View templates
            </Link>
          </div>
        </div>
      </Reveal>
    </section>

    <footer className="border-t">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-6 py-14 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-xs">
          <p className="text-lg font-semibold tracking-tight">Flick UI</p>
          <p className="text-muted-foreground mt-3 text-sm text-pretty">
            Pre-styled, animated React components, blocks and templates you copy into your
            project.
          </p>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="text-muted-foreground font-mono text-xs tracking-[0.16em] uppercase">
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
          <span>Built with Next.js, Tailwind and Motion. Photos via Unsplash.</span>
        </div>
      </div>
      <div aria-hidden className="overflow-hidden select-none">
        <p className="mx-auto max-w-[1280px] translate-y-[8%] bg-gradient-to-b from-foreground/20 to-transparent bg-clip-text text-center text-[24vw] leading-[0.82] font-bold tracking-tighter text-transparent">
          Flick
        </p>
      </div>
    </footer>
  </>
);
