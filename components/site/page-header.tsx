import type { ReactNode } from "react";

import { Reveal } from "@/components/site/home/reveal";

/** Shared hero for listing pages: clean editorial layout with tight display type. */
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
  <section className="border-b">
    <Reveal className="mx-auto flex w-full max-w-[1080px] flex-col items-center gap-4 px-6 pt-16 pb-12 text-center lg:pt-24 lg:pb-14">
      <h1 className="max-w-3xl text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-6xl">
        {title}
      </h1>
      <p className="text-muted-foreground max-w-xl text-[17px] leading-relaxed text-pretty">
        {description}
      </p>
      {count && (
        <p className="text-muted-foreground font-mono text-xs">
          {eyebrow} · {count}
        </p>
      )}
      {children}
    </Reveal>
  </section>
);
