import type { ReactNode } from "react";

/** Centered page container with subtle hairline side borders on wide viewports. */
export const Frame = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className="border-border/60 mx-auto w-full max-w-[1280px] xl:border-x">
    <div className={className}>{children}</div>
  </div>
);

export const SectionRule = () => (
  <div aria-hidden className="border-border/60 mx-auto w-full max-w-[1280px] border-t" />
);

export const SectionTitle = ({
  count,
  text,
  title,
}: {
  count?: string;
  text?: string;
  title: ReactNode;
}) => (
  <div className="flex flex-col items-start gap-3 px-6 pt-20 pb-12 md:px-10">
    <div className="flex flex-wrap items-baseline justify-between gap-4 self-stretch">
      <h2 className="max-w-3xl text-3xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
        {title}
      </h2>
      {count && (
        <span className="text-muted-foreground font-mono text-xs">{count}</span>
      )}
    </div>
    {text && <p className="text-muted-foreground max-w-xl text-[17px] leading-relaxed text-pretty">{text}</p>}
  </div>
);
