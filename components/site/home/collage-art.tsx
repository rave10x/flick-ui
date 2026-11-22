import { CheckIcon, ChevronsRightIcon } from "lucide-react";
import type { ReactNode } from "react";

export interface CollageItem {
  /** Center x/y inside the 1100 by 540 stage. */
  cx: number;
  cy: number;
  /** 0 is far away, 1 is close to the viewer. Closer cards react more. */
  depth: number;
  h: number;
  href: string;
  id: string;
  label: string;
  node: ReactNode;
  rot: number;
  w: number;
}

const SHADOW =
  "shadow-[inset_0_1px_0_rgb(255_255_255/0.55),0_34px_70px_-30px_rgb(15_23_42/0.5),0_10px_24px_-12px_rgb(15_23_42/0.3)]";

const BAR = 30;

const Browser = ({ src, width }: { src: string; width: number }) => (
  <div className={`bg-card flex size-full flex-col overflow-hidden rounded-2xl border ${SHADOW}`}>
    <div className="bg-muted/80 flex shrink-0 items-center gap-1.5 border-b px-3" style={{ height: BAR }}>
      {[0, 1, 2].map((dot) => (
        <span className="bg-foreground/20 size-2 rounded-full" key={dot} />
      ))}
    </div>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" className="min-h-0 flex-1 object-cover object-top" draggable={false} height={655} src={src} width={width} />
  </div>
);

const Plate = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`bg-card size-full border ${SHADOW} ${className}`}>{children}</div>
);

const templateCard = (id: string, label: string, w: number): Pick<CollageItem, "h" | "node" | "w"> => ({
  h: Math.round(w / 1.795) + BAR,
  node: <Browser src={`/templates/${id}-1.jpg`} width={w} />,
  w,
});

export const COLLAGE: CollageItem[] = [
  { ...templateCard("tidemark", "Tidemark", 400), cx: 185, cy: 190, depth: 0.2, href: "/templates/tidemark", id: "tidemark", label: "Tidemark template", rot: -5 },
  { ...templateCard("folio", "Folio", 400), cx: 915, cy: 175, depth: 0.2, href: "/templates/folio", id: "folio", label: "Folio template", rot: 5 },
  { ...templateCard("fathom", "Fathom", 620), cx: 550, cy: 255, depth: 0.5, href: "/templates/fathom", id: "fathom", label: "Fathom template", rot: 0 },
  { ...templateCard("joist", "Joist", 340), cx: 930, cy: 410, depth: 0.7, href: "/templates/joist", id: "joist", label: "Joist template", rot: -3 },
  {
    cx: 118,
    cy: 410,
    depth: 1,
    h: 150,
    href: "/components/knob",
    id: "knob",
    label: "Knob component",
    node: (
      <Plate className="grid place-items-center rounded-3xl">
        <div className="size-[104px] rounded-full p-2 [background:conic-gradient(from_210deg,#2563eb_0deg_200deg,color-mix(in_oklab,var(--foreground)_14%,transparent)_200deg_300deg,transparent_300deg)]">
          <div className="bg-card relative grid size-full place-items-center rounded-full border shadow-inner">
            <span className="absolute top-2 h-4 w-1 rounded-full bg-blue-600" />
            <span className="text-sm font-semibold tabular-nums">62</span>
          </div>
        </div>
      </Plate>
    ),
    rot: 0,
    w: 150,
  },
  {
    cx: 345,
    cy: 478,
    depth: 0.9,
    h: 68,
    href: "/components/slide-to-confirm",
    id: "slide",
    label: "Slide to confirm component",
    node: (
      <Plate className="flex items-center gap-3 rounded-full p-1.5 pr-6">
        <span className="grid size-[54px] place-items-center rounded-full bg-blue-600 text-white">
          <ChevronsRightIcon className="size-5" />
        </span>
        <span className="text-sm font-semibold whitespace-nowrap">Slide to pay</span>
      </Plate>
    ),
    rot: -2,
    w: 232,
  },
  {
    cx: 745,
    cy: 486,
    depth: 0.85,
    h: 78,
    href: "/components/odometer",
    id: "odometer",
    label: "Odometer component",
    node: (
      <Plate className="grid place-items-center rounded-2xl font-mono text-[26px] font-bold tabular-nums">$12,480</Plate>
    ),
    rot: 2,
    w: 188,
  },
  {
    cx: 590,
    cy: 78,
    depth: 0.95,
    h: 54,
    href: "/components/toast",
    id: "toast",
    label: "Toast component",
    node: (
      <div className={`bg-foreground text-background flex size-full items-center gap-2.5 rounded-2xl px-4 ${SHADOW}`}>
        <CheckIcon className="size-4 text-emerald-400" />
        <span className="text-sm font-medium whitespace-nowrap">Changes saved</span>
      </div>
    ),
    rot: 0,
    w: 176,
  },
];
