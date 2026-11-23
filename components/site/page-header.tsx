import type { ReactNode } from "react";

import { Reveal } from "@/components/site/home/reveal";

const GRID =
  "[background-image:linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_6%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_6%,transparent)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(60%_90%_at_50%_0%,#000,transparent)]";

/** Shared hero for listing pages: quiet grid, mono eyebrow, tight display type. */
export const PageHeader = ({
  children,
  count,
  description,
  eyebrow,
  title,
}: {
  children?: ReactNode;
  count?: string;
  description: string;
  eyebrow: string;
  title: ReactNode;
}) => (
  <section className="relative overflow-hidden border-b">
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${GRID}`} />
    <Reveal className="relative mx-auto flex w-full max-w-[1080px] flex-col items-center gap-5 px-6 pt-20 pb-14 text-center lg:pt-28">
      <p className="text-muted-foreground flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase">
        {eyebrow}
        {count && (
          <span className="bg-background rounded-full border px-2 py-0.5 tracking-normal normal-case">{count}</span>
        )}
      </p>
      <h1 className="max-w-3xl text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.045em] text-balance sm:text-6xl">
        {title}
      </h1>
      <p className="text-muted-foreground max-w-xl text-[17px] leading-relaxed text-pretty">{description}</p>
      {children}
    </Reveal>
  </section>
);
