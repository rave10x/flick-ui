import { ArrowUpRightIcon } from "lucide-react";

export interface BentoTile {
  image?: string;
  /** Layout: big is 2x2, tall is 1x2, wide spans the full row, small is 1x1. */
  size: "big" | "small" | "tall" | "wide";
  text: string;
  title: string;
}

const TILES: BentoTile[] = [
  { size: "big", text: "Clean and bright, ready in four minutes", title: "Pour-over" },
  { size: "small", text: "Dense, sweet and milky", title: "Cappuccino" },
  { size: "tall", text: "Smooth, with a little art", title: "Latte" },
  { size: "small", text: "Pairs with anything baked", title: "Brunch" },
  { size: "wide", text: "Visit the roastery bar", title: "At the café" },
];

const SPANS = {
  big: "col-span-2 row-span-2",
  small: "",
  tall: "row-span-2",
  wide: "col-span-2 lg:col-span-4",
} as const;

const FALLBACKS = [
  "from-blue-700 to-slate-900",
  "from-sky-700 to-slate-800",
  "from-teal-700 to-slate-900",
  "from-slate-600 to-slate-900",
  "from-blue-800 to-sky-900",
];

/** A bento of five tiles that fills a 4 by 3 grid exactly (2 by 5 on small screens). */
export default function BentoGallery({ tiles = TILES }: { tiles?: BentoTile[] }) {
  return (
    <section className="mx-auto w-full max-w-[88rem] px-6 py-20 md:px-10">
      <h2 className="mb-10 max-w-2xl text-[clamp(2.25rem,1.2rem+4vw,4.5rem)] leading-none font-bold tracking-[-0.05em] text-balance">
        Ways to enjoy
      </h2>
      <div className="grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 lg:grid-cols-4">
        {tiles.map((tile, index) => (
          <article
            className={`group relative isolate overflow-hidden rounded-[1.35rem] shadow-md text-white ${SPANS[tile.size]}`}
            key={tile.title}
          >
            {tile.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt=""
                className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
                src={tile.image}
              />
            ) : (
              <div
                className={`absolute inset-0 -z-20 bg-gradient-to-br transition-transform duration-700 ease-out group-hover:scale-105 ${FALLBACKS[index % FALLBACKS.length]}`}
              />
            )}
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
            <span className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-black/25 ring-1 ring-white/40 backdrop-blur transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRightIcon className="size-4" />
            </span>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="text-xl leading-tight font-semibold sm:text-2xl">{tile.title}</h3>
              <p className="mt-1 text-sm text-white/80">{tile.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
