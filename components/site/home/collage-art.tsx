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
  <div className={`bg-card flex size-full flex-col overflow-hidden rounded-2xl border [mask-image:linear-gradient(to_bottom,#000_62%,transparent_96%)] ${SHADOW}`}>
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

/* Wide hero: one template window leads, bled off the bottom. Two small
   satellites of different kinds straddle its edges, each over chrome only. */
export const COLLAGE: CollageItem[] = [
  { ...templateCard("fathom", "Fathom", 820), cx: 550, cy: 262, depth: 0.1, href: "/templates/fathom", id: "fathom", label: "Fathom template", rot: 0 },
  {
    cx: 150,
    cy: 372,
    depth: 0.7,
    h: 72,
    href: "/components/slide-to-confirm",
    id: "slide",
    label: "Slide to confirm component",
    node: (
      <Plate className="flex items-center gap-3 rounded-full p-2 pr-7">
        <span className="grid size-14 place-items-center rounded-full bg-blue-600 text-white">
          <ChevronsRightIcon className="size-5" />
        </span>
        <span className="text-sm font-semibold whitespace-nowrap">Slide to pay</span>
      </Plate>
    ),
    rot: 0,
    w: 244,
  },
  {
    cx: 952,
    cy: 58,
    depth: 0.8,
    h: 52,
    href: "/components/toast",
    id: "toast",
    label: "Toast component",
    node: (
      <div className={`bg-foreground text-background flex size-full items-center gap-2.5 rounded-xl px-4 ${SHADOW}`}>
        <CheckIcon className="size-4 text-emerald-400" />
        <span className="text-sm font-medium whitespace-nowrap">Changes saved</span>
      </div>
    ),
    rot: 0,
    w: 172,
  },
];
