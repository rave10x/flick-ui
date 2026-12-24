"use client";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  Code2Icon,
  CopyIcon,
  EyeIcon,
  HeartIcon,
  Loader2Icon,
  PlusIcon,
  ShoppingBagIcon,
  SlidersHorizontalIcon,
  StarIcon,
  XIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { CartQuantityStepper } from "@/registry/flick/cart-quantity-stepper";
import { CommerceStoryStrip } from "@/registry/flick/commerce-story-strip";
import { DirectionalButton } from "@/registry/flick/directional-button";
import { ElasticTabs } from "@/registry/flick/elastic-tabs";
import { HoldButton } from "@/registry/flick/hold-button";
import { Odometer } from "@/registry/flick/odometer";
import { ShippingProgressBar } from "@/registry/flick/shipping-progress-bar";
import { toast } from "@/registry/flick/toast";

/* -------------------------------------------------------------------------- */
/*  1. Centralized Product & Category Dataset (24 Products, Verified Assets)  */
/* -------------------------------------------------------------------------- */

export type ShowcaseCategory =
  | "fashion"
  | "electronics"
  | "beauty"
  | "furniture"
  | "accessories"
  | "lifestyle";

export type CardVariant =
  | "minimal"
  | "luxury"
  | "editorial"
  | "fashion"
  | "electronics"
  | "beauty"
  | "compact"
  | "horizontal"
  | "featured"
  | "image-focused";

export type AspectRatio = "4/5" | "1/1" | "3/4" | "16/10";

export type ShowcaseMode =
  | "grid"
  | "editorial"
  | "spotlight"
  | "carousel"
  | "trending"
  | "new-arrivals"
  | "best-sellers"
  | "categories"
  | "compare"
  | "bundle";

export interface ShowcaseProduct {
  brand: string;
  category: ShowcaseCategory;
  collectionDate: string;
  colors: { hex: string; name: string }[];
  highlights: string[];
  id: string;
  image: string;
  inStock: boolean;
  isBestseller?: boolean;
  isNew?: boolean;
  originalPrice?: number;
  price: number;
  rating: number;
  reviewCount: number;
  secondaryImage: string;
  sizes: string[];
  subtitle: string;
  title: string;
  trendingRank?: number;
}

export const SHOWCASE_CATEGORIES: {
  description: string;
  image: string;
  slug: ShowcaseCategory;
  title: string;
}[] = [
  {
    description: "Architectural outerwear, merino knitwear, and tailored layers.",
    image: "/demo/person-01.jpg",
    slug: "fashion",
    title: "Fashion",
  },
  {
    description: "Reference audio hardware, tactile keyboards, and studio compute.",
    image: "/hero/stack-01.jpg",
    slug: "electronics",
    title: "Electronics",
  },
  {
    description: "Botanical barrier serums, cold-pressed oils, and daily rituals.",
    image: "/demo/nature-04.jpg",
    slug: "beauty",
    title: "Beauty",
  },
  {
    description: "Kiln-dried solid ash, cast aluminum, and warm luminaires.",
    image: "/demo/home-09.jpg",
    slug: "furniture",
    title: "Furniture",
  },
  {
    description: "Bridle leather carry, sapphire timepieces, and anodized tools.",
    image: "/hero/stack-02.jpg",
    slug: "accessories",
    title: "Accessories",
  },
  {
    description: "Wheel-thrown stoneware, Belgian linen, and travel objects.",
    image: "/demo/hotel-02.jpg",
    slug: "lifestyle",
    title: "Lifestyle",
  },
];

export const SHOWCASE_PRODUCTS: ShowcaseProduct[] = [
  {
    brand: "KANSO",
    category: "electronics",
    collectionDate: "AW26",
    colors: [
      { hex: "#18181b", name: "Obsidian" },
      { hex: "#a1a1aa", name: "Titanium" },
      { hex: "#1d4ed8", name: "Cobalt" },
    ],
    highlights: ["40mm beryllium drivers", "42dB hybrid ANC", "USB-C 24-bit DAC"],
    id: "p-01",
    image: "/hero/stack-01.jpg",
    inStock: true,
    isBestseller: true,
    originalPrice: 340,
    price: 285,
    rating: 4.9,
    reviewCount: 184,
    secondaryImage: "/hero/stack-02.jpg",
    sizes: ["Standard", "Studio"],
    subtitle: "Machined aluminum wireless reference headphones",
    title: "Kanso 04 Headphones",
    trendingRank: 1,
  },
  {
    brand: "ATELIER",
    category: "fashion",
    collectionDate: "Drop 09",
    colors: [
      { hex: "#111111", name: "Black" },
      { hex: "#f4f1ea", name: "Chalk" },
    ],
    highlights: ["Italian calfskin", "Stitched cup sole", "Cork footbed"],
    id: "p-02",
    image: "/demo/travel-02.jpg",
    inStock: true,
    isNew: true,
    price: 185,
    rating: 4.8,
    reviewCount: 92,
    secondaryImage: "/demo/travel-06.jpg",
    sizes: ["40", "41", "42", "43", "44"],
    subtitle: "Unbranded low-top Italian calfskin sneaker",
    title: "Courtyard Low Sneaker",
    trendingRank: 2,
  },
  {
    brand: "FORMA",
    category: "furniture",
    collectionDate: "Permanent",
    colors: [
      { hex: "#d6cfc2", name: "Ash" },
      { hex: "#3f362e", name: "Espresso" },
    ],
    highlights: ["Solid European ash", "Belgian bouclé", "Zero-VOC oil"],
    id: "p-03",
    image: "/demo/home-09.jpg",
    inStock: true,
    isBestseller: true,
    price: 780,
    rating: 4.9,
    reviewCount: 41,
    secondaryImage: "/demo/home-13.jpg",
    sizes: ["Standard"],
    subtitle: "Kiln-dried solid ash lounge chair",
    title: "Sora Ash Lounge Chair",
    trendingRank: 3,
  },
  {
    brand: "MONOLITH",
    category: "electronics",
    collectionDate: "AW26",
    colors: [
      { hex: "#27272a", name: "Graphite" },
      { hex: "#d4d4d8", name: "Silver" },
    ],
    highlights: ["6063 CNC aluminum", "Poron gasket mount", "QMK / VIA"],
    id: "p-04",
    image: "/trace-assets/hero-carrier.jpg",
    inStock: true,
    isNew: true,
    originalPrice: 295,
    price: 265,
    rating: 4.9,
    reviewCount: 112,
    secondaryImage: "/hero/hero-light.jpg",
    sizes: ["Tactile", "Linear"],
    subtitle: "Gasket-mounted 65% wireless mechanical keyboard",
    title: "Tactile 65% Board",
    trendingRank: 4,
  },
  {
    brand: "BOTANICA",
    category: "beauty",
    collectionDate: "Fresh Batch",
    colors: [{ hex: "#92400e", name: "Amber" }],
    highlights: ["Plant squalane", "3% ceramides", "UV amber glass"],
    id: "p-05",
    image: "/demo/nature-04.jpg",
    inStock: true,
    isBestseller: true,
    price: 68,
    rating: 4.9,
    reviewCount: 215,
    secondaryImage: "/demo/nature-10.jpg",
    sizes: ["30 ml", "50 ml"],
    subtitle: "Cold-pressed squalane & blue tansy barrier serum",
    title: "Resilience Serum",
  },
  {
    brand: "ATELIER",
    category: "fashion",
    collectionDate: "AW26",
    colors: [
      { hex: "#1f2937", name: "Charcoal" },
      { hex: "#c2b59b", name: "Sand" },
    ],
    highlights: ["3L Japanese nylon", "20,000mm waterproof", "Taped seams"],
    id: "p-06",
    image: "/demo/nature-06.jpg",
    inStock: true,
    originalPrice: 395,
    price: 340,
    rating: 4.8,
    reviewCount: 47,
    secondaryImage: "/demo/travel-04.jpg",
    sizes: ["S", "M", "L", "XL"],
    subtitle: "Seam-taped 3-layer technical storm parka",
    title: "Meridian Storm Parka",
  },
  {
    brand: "SECTOR",
    category: "accessories",
    collectionDate: "Limited",
    colors: [
      { hex: "#94a3b8", name: "Steel" },
      { hex: "#18181b", name: "DLC Black" },
    ],
    highlights: ["316L stainless steel", "Sapphire crystal", "200m rated"],
    id: "p-07",
    image: "/hero/stack-02.jpg",
    inStock: true,
    isNew: true,
    originalPrice: 520,
    price: 460,
    rating: 4.8,
    reviewCount: 63,
    secondaryImage: "/demo/travel-11.jpg",
    sizes: ["38 mm"],
    subtitle: "Double-domed sapphire automatic field timepiece",
    title: "Sector 38 Field Watch",
  },
  {
    brand: "KURO",
    category: "lifestyle",
    collectionDate: "Studio",
    colors: [
      { hex: "#27272a", name: "Basalt" },
      { hex: "#d6c7b2", name: "Raw Clay" },
    ],
    highlights: ["Wheel-thrown stoneware", "Spiral flow ribs", "600ml server"],
    id: "p-08",
    image: "/demo/food-16.jpg",
    inStock: true,
    price: 92,
    rating: 4.9,
    reviewCount: 77,
    secondaryImage: "/demo/food-19.jpg",
    sizes: ["600 ml"],
    subtitle: "High-fired matte stoneware pour-over set",
    title: "Kuro Carafe Set",
  },
  {
    brand: "MONOLITH",
    category: "electronics",
    collectionDate: "Studio",
    colors: [{ hex: "#1e293b", name: "Slate" }],
    highlights: ["Discrete R2R ladder", "64-step relay dial", "2.4W @ 32Ω"],
    id: "p-09",
    image: "/hero/stack-03.jpg",
    inStock: true,
    price: 390,
    rating: 4.9,
    reviewCount: 41,
    secondaryImage: "/trace-assets/motor-pcb.jpg",
    sizes: ["Standard"],
    subtitle: "Balanced desktop DAC & stepped headphone amp",
    title: "Monolith R2R DAC",
  },
  {
    brand: "FORMA",
    category: "furniture",
    collectionDate: "Studio",
    colors: [
      { hex: "#18181b", name: "Black" },
      { hex: "#b48a46", name: "Brass" },
    ],
    highlights: ["CRI 97+ optical LED", "2700K–5000K dim", "CNC joints"],
    id: "p-10",
    image: "/demo/hotel-00.jpg",
    inStock: true,
    price: 245,
    rating: 4.8,
    reviewCount: 53,
    secondaryImage: "/demo/home-02.jpg",
    sizes: ["Weighted Base"],
    subtitle: "Counterbalanced architectural desk luminaire",
    title: "Cantilever Task Lamp",
  },
  {
    brand: "ATELIER",
    category: "fashion",
    collectionDate: "AW26",
    colors: [
      { hex: "#3c2f2f", name: "Espresso" },
      { hex: "#9ca3af", name: "Heather" },
    ],
    highlights: ["19.5µm merino wool", "Seamless 3D knit", "Pre-washed"],
    id: "p-11",
    image: "/demo/person-02.jpg",
    inStock: true,
    price: 145,
    rating: 4.8,
    reviewCount: 84,
    secondaryImage: "/demo/person-03.jpg",
    sizes: ["S", "M", "L", "XL"],
    subtitle: "Whole-garment seamless extra-fine merino crew",
    title: "Merino Knit Crew",
  },
  {
    brand: "TRANSIT",
    category: "accessories",
    collectionDate: "Drop 09",
    colors: [
      { hex: "#111827", name: "Black" },
      { hex: "#4d5d47", name: "Olive" },
    ],
    highlights: ["1000D Cordura", "Bridle leather", "16-inch vault"],
    id: "p-12",
    image: "/demo/travel-07.jpg",
    inStock: true,
    price: 225,
    rating: 4.7,
    reviewCount: 59,
    secondaryImage: "/demo/travel-15.jpg",
    sizes: ["42 L"],
    subtitle: "Ballistic nylon cabin duffel with laptop vault",
    title: "Transit 42L Weekender",
  },
  {
    brand: "FORMA",
    category: "furniture",
    collectionDate: "Permanent",
    colors: [
      { hex: "#dfd5c6", name: "Bleached Ash" },
      { hex: "#23201e", name: "Ebonized Oak" },
    ],
    highlights: ["Lathe-turned ash", "6mm tray lip", "Felt base"],
    id: "p-13",
    image: "/demo/home-03.jpg",
    inStock: true,
    price: 310,
    rating: 4.8,
    reviewCount: 29,
    secondaryImage: "/demo/home-04.jpg",
    sizes: ["45 cm"],
    subtitle: "Turned solid hardwood bedside plinth table",
    title: "Plinth Ash Side Table",
  },
  {
    brand: "BOTANICA",
    category: "beauty",
    collectionDate: "Fresh Batch",
    colors: [{ hex: "#e7e5e4", name: "Aluminum" }],
    highlights: ["Hinoki cypress", "Unrefined shea", "Recyclable tube"],
    id: "p-14",
    image: "/demo/nature-11.jpg",
    inStock: true,
    isNew: true,
    price: 34,
    rating: 4.9,
    reviewCount: 138,
    secondaryImage: "/demo/nature-14.jpg",
    sizes: ["75 ml", "150 ml"],
    subtitle: "Fast-absorbing botanical hand balm in aluminum",
    title: "Hinoki Hand Balm",
  },
  {
    brand: "KURO",
    category: "lifestyle",
    collectionDate: "Studio",
    colors: [{ hex: "#d6ccb8", name: "Travertine" }],
    highlights: ["Honed natural stone", "Silent 22dB mist", "Hinoki oil"],
    id: "p-15",
    image: "/demo/hotel-02.jpg",
    inStock: true,
    price: 120,
    rating: 4.7,
    reviewCount: 44,
    secondaryImage: "/demo/hotel-04.jpg",
    sizes: ["120 ml"],
    subtitle: "Carved Roman travertine ultrasonic diffuser",
    title: "Travertine Diffuser",
  },
  {
    brand: "TRANSIT",
    category: "accessories",
    collectionDate: "Permanent",
    colors: [
      { hex: "#7c4a2d", name: "Chestnut" },
      { hex: "#18181b", name: "Black" },
    ],
    highlights: ["English bridle leather", "Waxed linen stitch", "6-card capacity"],
    id: "p-16",
    image: "/demo/travel-09.jpg",
    inStock: true,
    price: 75,
    rating: 4.8,
    reviewCount: 68,
    secondaryImage: "/demo/travel-13.jpg",
    sizes: ["Standard"],
    subtitle: "Hand-burnished vegetable-tanned card sleeve",
    title: "Bridle Card Wallet",
  },
  {
    brand: "KURO",
    category: "lifestyle",
    collectionDate: "Permanent",
    colors: [
      { hex: "#e6dfd3", name: "Flax" },
      { hex: "#3f3f46", name: "Charcoal" },
    ],
    highlights: ["Belgian flax", "280 GSM weight", "Enzyme-washed"],
    id: "p-17",
    image: "/demo/hotel-01.jpg",
    inStock: true,
    price: 155,
    rating: 4.8,
    reviewCount: 51,
    secondaryImage: "/demo/hotel-05.jpg",
    sizes: ["140×200 cm"],
    subtitle: "Stonewashed heavyweight Belgian flax blanket",
    title: "Washed Linen Throw",
  },
  {
    brand: "FORMA",
    category: "electronics",
    collectionDate: "AW26",
    colors: [{ hex: "#27272a", name: "Graphite" }],
    highlights: ["16.2\" 120Hz OLED", "64GB Unified", "Dual vapor chamber"],
    id: "p-18",
    image: "/hero/hero-dark.jpg",
    inStock: true,
    originalPrice: 2050,
    price: 1890,
    rating: 4.9,
    reviewCount: 64,
    secondaryImage: "/trace-assets/pi5-board.jpg",
    sizes: ["32GB / 1TB", "64GB / 2TB"],
    subtitle: "14-core creator workstation with calibrated OLED",
    title: "Forma 16 Workstation",
  },
  {
    brand: "ATELIER",
    category: "fashion",
    collectionDate: "Drop 09",
    colors: [{ hex: "#18181b", name: "Pitch Black" }],
    highlights: ["260 GSM combed cotton", "Dropped shoulder", "Ribbed collar"],
    id: "p-19",
    image: "/demo/person-01.jpg",
    inStock: true,
    isBestseller: true,
    originalPrice: 54,
    price: 42,
    rating: 4.9,
    reviewCount: 140,
    secondaryImage: "/demo/person-04.jpg",
    sizes: ["S", "M", "L", "XL"],
    subtitle: "Heavyweight structured cotton jersey tee",
    title: "Heavyweight Studio Tee",
  },
  {
    brand: "MONOLITH",
    category: "electronics",
    collectionDate: "Studio",
    colors: [{ hex: "#18181b", name: "Anodized" }],
    highlights: ["360° ToF sensor", "4000 Hz sample", "USB-C telemetry"],
    id: "p-20",
    image: "/trace-assets/lidar-imu.jpg",
    inStock: false,
    price: 118,
    rating: 4.6,
    reviewCount: 22,
    secondaryImage: "/trace-assets/smart-servo.jpg",
    sizes: ["Module"],
    subtitle: "Precision optical rangefinder for robotics benches",
    title: "360° ToF Sensor Puck",
  },
  {
    brand: "BOTANICA",
    category: "beauty",
    collectionDate: "Fresh Batch",
    colors: [{ hex: "#a8a29e", name: "Stone" }],
    highlights: ["Kaolin + bentonite", "Cedarwood", "Weekly detox"],
    id: "p-21",
    image: "/demo/nature-16.jpg",
    inStock: true,
    price: 52,
    rating: 4.7,
    reviewCount: 39,
    secondaryImage: "/demo/nature-17.jpg",
    sizes: ["100 g"],
    subtitle: "Mineral clay purifying facial treatment",
    title: "Kaolin Clay Mask",
  },
  {
    brand: "TRANSIT",
    category: "accessories",
    collectionDate: "Drop 09",
    colors: [{ hex: "#334155", name: "Slate" }],
    highlights: ["Weatherproof zip", "Microfiber lined", "Modular dividers"],
    id: "p-22",
    image: "/demo/travel-00.jpg",
    inStock: true,
    isNew: true,
    price: 88,
    rating: 4.8,
    reviewCount: 31,
    secondaryImage: "/demo/travel-01.jpg",
    sizes: ["2.5 L"],
    subtitle: "Structured tech & cable organizer pouch",
    title: "Transit Tech Folio",
  },
  {
    brand: "KURO",
    category: "lifestyle",
    collectionDate: "Studio",
    colors: [{ hex: "#d6d3d1", name: "Sand" }],
    highlights: ["Double-walled ceramic", "240ml capacity", "Stackable"],
    id: "p-23",
    image: "/demo/food-17.jpg",
    inStock: true,
    price: 46,
    rating: 4.9,
    reviewCount: 95,
    secondaryImage: "/demo/food-18.jpg",
    sizes: ["Pair"],
    subtitle: "Set of two matte stoneware espresso vessels",
    title: "Kuro Tasting Cups",
  },
  {
    brand: "FORMA",
    category: "furniture",
    collectionDate: "AW26",
    colors: [{ hex: "#78716c", name: "Warm Stone" }],
    highlights: ["Cast aluminum base", "Wool felt pad", "Cable routing"],
    id: "p-24",
    image: "/demo/home-10.jpg",
    inStock: true,
    price: 165,
    rating: 4.8,
    reviewCount: 27,
    secondaryImage: "/demo/hotel-03.jpg",
    sizes: ["Standard"],
    subtitle: "Weighted cast-aluminum monitor & laptop riser",
    title: "Forma Desk Riser",
  },
];

/* -------------------------------------------------------------------------- */
/*  2. Reusable Advanced Product Card (10 Variants)                           */
/* -------------------------------------------------------------------------- */

const RATIO_CLASS: Record<AspectRatio, string> = {
  "1/1": "aspect-square",
  "16/10": "aspect-[16/10]",
  "3/4": "aspect-[3/4]",
  "4/5": "aspect-[4/5]",
};

export function ShowcaseProductCard({
  aspectRatio = "4/5",
  cardVariant = "minimal",
  onQuickAdd,
  onQuickView,
  onToggleWishlist,
  product,
  showBadges = true,
  showQuickView = true,
  showWishlist = true,
  wished = false,
}: {
  aspectRatio?: AspectRatio;
  cardVariant?: CardVariant;
  onQuickAdd: (product: ShowcaseProduct, color: string) => void;
  onQuickView: (product: ShowcaseProduct) => void;
  onToggleWishlist: (id: string) => void;
  product: ShowcaseProduct;
  showBadges?: boolean;
  showQuickView?: boolean;
  showWishlist?: boolean;
  wished?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? "Default");
  const [adding, setAdding] = useState<"idle" | "loading" | "done">("idle");

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPct = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  const triggerAdd = () => {
    if (!product.inStock || adding !== "idle") return;
    setAdding("loading");
    window.setTimeout(() => {
      setAdding("done");
      onQuickAdd(product, selectedColor);
      window.setTimeout(() => setAdding("idle"), 1100);
    }, 240);
  };

  if (cardVariant === "horizontal") {
    return (
      <article className="bg-card group flex gap-4 rounded-2xl border p-3 transition-colors hover:border-foreground/25">
        <div className="bg-muted relative size-24 shrink-0 overflow-hidden rounded-xl @md:size-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={product.title}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            src={product.image}
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <p className="text-muted-foreground font-mono text-[10px] uppercase">{product.brand}</p>
            <h3 className="truncate text-sm font-semibold">{product.title}</h3>
            <p className="text-muted-foreground line-clamp-1 text-xs">{product.subtitle}</p>
          </div>
          <div className="flex items-center justify-between gap-2 pt-2">
            <span className="font-mono text-sm font-semibold tabular-nums">${product.price}</span>
            <div className="flex items-center gap-1.5">
              {showQuickView && (
                <button
                  aria-label={`Quick view ${product.title}`}
                  className="hover:bg-accent inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border"
                  onClick={() => onQuickView(product)}
                  type="button"
                >
                  <EyeIcon className="size-3.5" />
                </button>
              )}
              <button
                className="bg-foreground text-background inline-flex h-8 cursor-pointer items-center rounded-lg px-3 text-xs font-medium disabled:opacity-40"
                disabled={!product.inStock}
                onClick={triggerAdd}
                type="button"
              >
                {product.inStock ? (adding === "done" ? "Added" : "Add") : "Sold out"}
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <motion.article
      className={cn(
        "group flex min-w-0 flex-col gap-3 transition-colors",
        cardVariant === "luxury" && "bg-card rounded-2xl border p-3.5 shadow-sm",
        cardVariant === "compact" && "gap-2",
        cardVariant === "featured" && "bg-card rounded-2xl border p-4 shadow-md"
      )}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className={cn(
          "bg-muted relative overflow-hidden rounded-xl border",
          RATIO_CLASS[aspectRatio]
        )}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Primary & Secondary Hover Swap */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={product.title}
          className={cn(
            "size-full object-cover transition-all duration-500 ease-out",
            hovered ? "scale-[1.03] opacity-0" : "group-hover:scale-[1.04]"
          )}
          loading="lazy"
          src={product.image}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={`${product.title} alternate view`}
          className={cn(
            "pointer-events-none absolute inset-0 size-full object-cover transition-all duration-500 ease-out",
            hovered ? "scale-[1.03] opacity-100" : "opacity-0"
          )}
          loading="lazy"
          src={product.secondaryImage}
        />

        {/* Badges */}
        {showBadges && (
          <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
            {product.trendingRank && (
              <span className="bg-foreground text-background rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold">
                #{product.trendingRank}
              </span>
            )}
            {product.isNew && (
              <span className="bg-background/90 text-foreground rounded-md border px-2 py-0.5 text-[10px] font-medium backdrop-blur-xs">
                New
              </span>
            )}
            {product.isBestseller && (
              <span className="bg-background/90 text-foreground rounded-md border px-2 py-0.5 text-[10px] font-medium backdrop-blur-xs">
                Bestseller
              </span>
            )}
            {hasDiscount && (
              <span className="rounded-md bg-red-600 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                -{discountPct}%
              </span>
            )}
            {!product.inStock && (
              <span className="rounded-md bg-zinc-900/85 px-2 py-0.5 font-mono text-[10px] text-white">
                Sold out
              </span>
            )}
          </div>
        )}

        {/* Top-Right Actions */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          {showWishlist && (
            <motion.button
              aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
              className="bg-background/85 hover:bg-background inline-flex size-8 cursor-pointer items-center justify-center rounded-full border backdrop-blur-xs"
              onClick={() => onToggleWishlist(product.id)}
              type="button"
              whileTap={reduceMotion ? undefined : { scale: 0.8 }}
            >
              <HeartIcon
                className={cn(
                  "size-3.5 transition-colors",
                  wished ? "fill-red-500 text-red-500" : "text-foreground"
                )}
              />
            </motion.button>
          )}
          {showQuickView && (
            <button
              aria-label={`Quick view ${product.title}`}
              className="bg-background/85 hover:bg-background inline-flex size-8 cursor-pointer items-center justify-center rounded-full border opacity-100 backdrop-blur-xs transition-opacity @3xl:opacity-0 @3xl:group-hover:opacity-100"
              onClick={() => onQuickView(product)}
              type="button"
            >
              <EyeIcon className="size-3.5" />
            </button>
          )}
        </div>

        {/* Hover Quick Add */}
        {cardVariant !== "image-focused" && (
          <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 translate-y-2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
            <button
              className={cn(
                "flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border text-xs font-semibold shadow-sm backdrop-blur-sm transition-colors disabled:opacity-50",
                adding === "done"
                  ? "border-emerald-500 bg-emerald-600 text-white"
                  : "bg-background/95 text-foreground hover:bg-foreground hover:text-background"
              )}
              disabled={!product.inStock}
              onClick={triggerAdd}
              type="button"
            >
              {adding === "loading" && <Loader2Icon className="size-3.5 animate-spin" />}
              {adding === "done" && <CheckIcon className="size-3.5" />}
              {adding === "idle" && <PlusIcon className="size-3.5" />}
              <span>
                {!product.inStock
                  ? "Out of stock"
                  : adding === "done"
                    ? "Added"
                    : "Quick add"}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Metadata */}
      {cardVariant !== "image-focused" && (
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground font-mono text-[10px] tracking-wider uppercase">
              {product.brand}
              {cardVariant === "editorial" && ` · ${product.collectionDate}`}
            </span>
            {cardVariant !== "compact" && (
              <span className="text-muted-foreground inline-flex items-center gap-1 text-[11px] tabular-nums">
                <StarIcon className="size-3 fill-amber-400 text-amber-400" />
                {product.rating}
              </span>
            )}
          </div>

          <div className="flex items-start justify-between gap-2">
            <h3 className="truncate text-sm font-semibold tracking-tight">{product.title}</h3>
            <div className="shrink-0 font-mono text-sm font-semibold tabular-nums">
              <span>${product.price}</span>
              {hasDiscount && (
                <span className="text-muted-foreground ml-1 text-xs line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>
          </div>

          {cardVariant !== "compact" && (
            <p className="text-muted-foreground line-clamp-1 text-xs">{product.subtitle}</p>
          )}

          {product.colors.length > 0 && cardVariant !== "compact" && (
            <div className="mt-1 flex items-center gap-1.5">
              {product.colors.map((c) => (
                <button
                  aria-label={`Select ${c.name}`}
                  className={cn(
                    "size-3 cursor-pointer rounded-full border transition-transform",
                    selectedColor === c.name && "ring-foreground ring-1 ring-offset-2"
                  )}
                  key={c.name}
                  onClick={() => setSelectedColor(c.name)}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                  type="button"
                />
              ))}
            </div>
          )}
        </div>
      )}
    </motion.article>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. Main Showcase System + Interactive Developer Playground                */
/* -------------------------------------------------------------------------- */

const MODE_TABS = [
  { label: "Grid", value: "grid" },
  { label: "Editorial", value: "editorial" },
  { label: "Spotlight", value: "spotlight" },
  { label: "Carousel", value: "carousel" },
  { label: "Trending", value: "trending" },
  { label: "New", value: "new-arrivals" },
  { label: "Best Sellers", value: "best-sellers" },
  { label: "Categories", value: "categories" },
  { label: "Compare", value: "compare" },
  { label: "Bundle", value: "bundle" },
];

export default function CommerceProductShowcase() {
  const [mode, setMode] = useState<ShowcaseMode>("grid");
  const [columns, setColumns] = useState<2 | 3 | 4 | 5>(4);
  const [cardVariant, setCardVariant] = useState<CardVariant>("minimal");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("4/5");
  const [showWishlist, setShowWishlist] = useState(true);
  const [showQuickView, setShowQuickView] = useState(true);
  const [showBadges, setShowBadges] = useState(true);
  const [showCode, setShowCode] = useState(false);

  // Filter & Sort state
  const [filterOpen, setFilterOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<ShowcaseCategory | "all">("all");
  const [maxPrice, setMaxPrice] = useState(2000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">(
    "featured"
  );

  // Interactive state: wishlist, bag, quick view
  const [wishlist, setWishlist] = useState<string[]>(["p-01", "p-03"]);
  const [bag, setBag] = useState<{ product: ShowcaseProduct; color: string; qty: number }[]>([
    { color: "Obsidian", product: SHOWCASE_PRODUCTS[0], qty: 1 },
  ]);
  const [bagOpen, setBagOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ShowcaseProduct | null>(null);
  const [qvQty, setQvQty] = useState(1);

  const carouselRef = useRef<HTMLDivElement>(null);
  const [carouselPage, setCarouselPage] = useState(0);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      toast.success(exists ? "Removed from wishlist" : "Saved to wishlist");
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const addToBag = (product: ShowcaseProduct, color: string, qty = 1) => {
    setBag((prev) => {
      const found = prev.find((i) => i.product.id === product.id && i.color === color);
      if (found) {
        return prev.map((i) =>
          i.product.id === product.id && i.color === color
            ? { ...i, qty: Math.min(10, i.qty + qty) }
            : i
        );
      }
      return [...prev, { color, product, qty }];
    });
    toast.success(`Added ${product.title} (${color})`);
  };

  const filteredProducts = useMemo(() => {
    const list = SHOWCASE_PRODUCTS.filter((p) => {
      if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
      if (p.price > maxPrice) return false;
      if (inStockOnly && !p.inStock) return false;
      if (p.rating < minRating) return false;
      return true;
    });
    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "rating") return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [categoryFilter, maxPrice, inStockOnly, minRating, sortBy]);

  const bagCount = bag.reduce((s, i) => s + i.qty, 0);
  const bagTotal = bag.reduce((s, i) => s + i.product.price * i.qty, 0);

  const snippet = `<CommerceProductShowcase
  mode="${mode}"
  columns={${columns}}
  cardVariant="${cardVariant}"
  aspectRatio="${aspectRatio}"
  showWishlist={${showWishlist}}
  showQuickView={${showQuickView}}
  showBadges={${showBadges}}
/>`;

  const gridColsClass = cn(
    "grid gap-5",
    columns === 2 && "@xl:grid-cols-2",
    columns === 3 && "@xl:grid-cols-2 @4xl:grid-cols-3",
    columns === 4 && "@xl:grid-cols-2 @3xl:grid-cols-3 @4xl:grid-cols-4",
    columns === 5 && "@xl:grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-5"
  );

  return (
    <section className="@container mx-auto w-full max-w-[1320px] space-y-8 overflow-x-clip p-4 @md:p-6 @4xl:p-8">
      {/* Story / Drop Strip */}
      <CommerceStoryStrip
        items={SHOWCASE_CATEGORIES.map((c) => ({
          caption: c.title,
          id: c.slug,
          image: c.image,
          label: c.title,
          live: c.slug === "electronics",
        }))}
        onSelect={(item) => {
          setCategoryFilter(item.id as ShowcaseCategory);
          setMode("grid");
        }}
      />

      {/* Interactive Playground Toolbar */}
      <div className="bg-muted/30 space-y-4 rounded-2xl border p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-muted-foreground font-mono text-[10px] tracking-wider uppercase">
              Showcase Playground · 10 Variations · 24 Products
            </p>
            <h2 className="text-xl font-semibold tracking-tight @md:text-2xl">
              Curated Studio Releases
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="hover:bg-accent inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium"
              onClick={() => setShowCode((v) => !v)}
              type="button"
            >
              <Code2Icon className="size-3.5" />
              <span>Code</span>
            </button>
            <button
              className="hover:bg-accent inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs font-medium"
              onClick={() => setBagOpen(true)}
              type="button"
            >
              <ShoppingBagIcon className="size-3.5" />
              <span className="font-mono tabular-nums">{bagCount}</span>
            </button>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="overflow-x-auto pb-1">
          <ElasticTabs
            defaultValue={mode}
            onValueChange={(v) => setMode(v as ShowcaseMode)}
            tabs={MODE_TABS}
          />
        </div>

        {/* Live Configurator Controls */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            aria-label="Grid columns"
            className="bg-background h-8 rounded-lg border px-2.5 outline-none"
            onChange={(e) => setColumns(Number(e.target.value) as 2 | 3 | 4 | 5)}
            value={columns}
          >
            <option value={2}>2 Columns</option>
            <option value={3}>3 Columns</option>
            <option value={4}>4 Columns</option>
            <option value={5}>5 Columns</option>
          </select>

          <select
            aria-label="Card variant"
            className="bg-background h-8 rounded-lg border px-2.5 outline-none"
            onChange={(e) => setCardVariant(e.target.value as CardVariant)}
            value={cardVariant}
          >
            {[
              "minimal",
              "luxury",
              "editorial",
              "fashion",
              "electronics",
              "beauty",
              "compact",
              "horizontal",
              "featured",
              "image-focused",
            ].map((v) => (
              <option key={v} value={v}>
                Card: {v}
              </option>
            ))}
          </select>

          <select
            aria-label="Aspect ratio"
            className="bg-background h-8 rounded-lg border px-2.5 outline-none"
            onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
            value={aspectRatio}
          >
            <option value="4/5">Ratio 4:5</option>
            <option value="1/1">Ratio 1:1</option>
            <option value="3/4">Ratio 3:4</option>
            <option value="16/10">Ratio 16:10</option>
          </select>

          {[
            { label: "Wishlist", set: setShowWishlist, val: showWishlist },
            { label: "Quick View", set: setShowQuickView, val: showQuickView },
            { label: "Badges", set: setShowBadges, val: showBadges },
          ].map((toggle) => (
            <button
              className={cn(
                "h-8 cursor-pointer rounded-lg border px-2.5 font-medium transition-colors",
                toggle.val ? "bg-foreground text-background border-foreground" : "bg-background"
              )}
              key={toggle.label}
              onClick={() => toggle.set(!toggle.val)}
              type="button"
            >
              {toggle.label}
            </button>
          ))}
        </div>

        {showCode && (
          <div className="bg-background relative rounded-xl border p-3 font-mono text-xs">
            <button
              aria-label="Copy snippet"
              className="hover:bg-accent absolute top-2.5 right-2.5 inline-flex size-7 cursor-pointer items-center justify-center rounded-md border"
              onClick={() => {
                navigator.clipboard?.writeText(snippet);
                toast.success("Copied JSX snippet");
              }}
              type="button"
            >
              <CopyIcon className="size-3.5" />
            </button>
            <pre className="overflow-x-auto pr-8">{snippet}</pre>
          </div>
        )}
      </div>

      {/* ================================================================== */}
      {/* A. CLASSIC PRODUCT GRID + FILTERING & SORTING                      */}
      {/* ================================================================== */}
      {mode === "grid" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                className="hover:bg-accent inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs font-medium"
                onClick={() => setFilterOpen((v) => !v)}
                type="button"
              >
                <SlidersHorizontalIcon className="size-3.5" />
                Filters
              </button>
              <span className="text-muted-foreground font-mono text-xs">
                {filteredProducts.length} products
              </span>
              {categoryFilter !== "all" && (
                <button
                  className="bg-muted inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs capitalize"
                  onClick={() => setCategoryFilter("all")}
                  type="button"
                >
                  {categoryFilter} <XIcon className="size-3" />
                </button>
              )}
              {inStockOnly && (
                <button
                  className="bg-muted inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs"
                  onClick={() => setInStockOnly(false)}
                  type="button"
                >
                  In stock <XIcon className="size-3" />
                </button>
              )}
            </div>

            <select
              aria-label="Sort products"
              className="bg-background h-9 rounded-lg border px-3 text-xs outline-none"
              onChange={(e) =>
                setSortBy(e.target.value as "featured" | "price-asc" | "price-desc" | "rating")
              }
              value={sortBy}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          <AnimatePresence>
            {filterOpen && (
              <motion.div
                animate={{ height: "auto", opacity: 1 }}
                className="overflow-hidden rounded-2xl border p-4"
                exit={{ height: 0, opacity: 0 }}
                initial={{ height: 0, opacity: 0 }}
              >
                <div className="grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-4">
                  <div>
                    <p className="mb-1.5 text-xs font-medium">Category</p>
                    <select
                      className="bg-background h-9 w-full rounded-lg border px-2.5 text-xs"
                      onChange={(e) =>
                        setCategoryFilter(e.target.value as ShowcaseCategory | "all")
                      }
                      value={categoryFilter}
                    >
                      <option value="all">All Categories</option>
                      {SHOWCASE_CATEGORIES.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <p className="mb-1.5 text-xs font-medium">Max Price: ${maxPrice}</p>
                    <input
                      className="accent-foreground w-full"
                      max={2000}
                      min={30}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      step={20}
                      type="range"
                      value={maxPrice}
                    />
                  </div>
                  <div>
                    <p className="mb-1.5 text-xs font-medium">Min Rating</p>
                    <select
                      className="bg-background h-9 w-full rounded-lg border px-2.5 text-xs"
                      onChange={(e) => setMinRating(Number(e.target.value))}
                      value={minRating}
                    >
                      <option value={0}>Any rating</option>
                      <option value={4.8}>4.8★ & above</option>
                      <option value={4.9}>4.9★ only</option>
                    </select>
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <label className="flex cursor-pointer items-center gap-2 text-xs">
                      <input
                        checked={inStockOnly}
                        onChange={(e) => setInStockOnly(e.target.checked)}
                        type="checkbox"
                      />
                      In stock only
                    </label>
                    <button
                      className="text-muted-foreground hover:text-foreground cursor-pointer text-xs underline"
                      onClick={() => {
                        setCategoryFilter("all");
                        setMaxPrice(2000);
                        setMinRating(0);
                        setInStockOnly(false);
                      }}
                      type="button"
                    >
                      Clear all
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed py-14 text-center">
              <p className="text-sm font-medium">No products match your filters</p>
              <button
                className="bg-foreground text-background mt-4 h-9 cursor-pointer rounded-lg px-4 text-xs font-medium"
                onClick={() => {
                  setCategoryFilter("all");
                  setMaxPrice(2000);
                  setMinRating(0);
                  setInStockOnly(false);
                }}
                type="button"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className={gridColsClass}>
              {filteredProducts.slice(0, 8).map((p) => (
                <ShowcaseProductCard
                  aspectRatio={aspectRatio}
                  cardVariant={cardVariant}
                  key={p.id}
                  onQuickAdd={addToBag}
                  onQuickView={(prod) => {
                    setQvQty(1);
                    setQuickViewProduct(prod);
                  }}
                  onToggleWishlist={toggleWishlist}
                  product={p}
                  showBadges={showBadges}
                  showQuickView={showQuickView}
                  showWishlist={showWishlist}
                  wished={wishlist.includes(p.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================================================================== */}
      {/* B. EDITORIAL ASYMMETRICAL SHOWCASE                                 */}
      {/* ================================================================== */}
      {mode === "editorial" && (
        <div className="grid gap-8 @4xl:grid-cols-12">
          <div className="space-y-4 @4xl:col-span-5">
            <p className="text-muted-foreground font-mono text-xs uppercase">
              Autumn / Winter · Editorial
            </p>
            <h3 className="text-3xl font-semibold tracking-tight">
              Quiet permanence in aluminum and ash.
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              An asymmetrical pairing of acoustic hardware and architectural furniture designed
              for unhurried studio environments.
            </p>
            <ShowcaseProductCard
              aspectRatio="16/10"
              cardVariant="featured"
              onQuickAdd={addToBag}
              onQuickView={setQuickViewProduct}
              onToggleWishlist={toggleWishlist}
              product={SHOWCASE_PRODUCTS[0]}
              wished={wishlist.includes(SHOWCASE_PRODUCTS[0].id)}
            />
          </div>
          <div className="grid gap-5 @xl:grid-cols-2 @4xl:col-span-7">
            {SHOWCASE_PRODUCTS.slice(1, 5).map((p) => (
              <ShowcaseProductCard
                aspectRatio={aspectRatio}
                cardVariant="editorial"
                key={p.id}
                onQuickAdd={addToBag}
                onQuickView={setQuickViewProduct}
                onToggleWishlist={toggleWishlist}
                product={p}
                wished={wishlist.includes(p.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* C. FEATURED PRODUCT SPOTLIGHT                                      */}
      {/* ================================================================== */}
      {mode === "spotlight" && (
        <div className="bg-muted/25 grid items-center gap-8 rounded-2xl border p-5 @md:p-8 @4xl:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border @4xl:col-span-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={SHOWCASE_PRODUCTS[0].title}
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              src="/hero/hero-dark.jpg"
            />
          </div>
          <div className="space-y-5 @4xl:col-span-5">
            <span className="text-muted-foreground font-mono text-xs uppercase">
              {SHOWCASE_PRODUCTS[0].brand} · Spotlight
            </span>
            <h3 className="text-3xl font-semibold tracking-tight">
              {SHOWCASE_PRODUCTS[0].title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {SHOWCASE_PRODUCTS[0].subtitle}
            </p>
            <ul className="space-y-1.5 text-xs">
              {SHOWCASE_PRODUCTS[0].highlights.map((h) => (
                <li className="flex items-center gap-2" key={h}>
                  <CheckIcon className="size-3.5 text-emerald-500" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <p className="font-mono text-2xl font-semibold">${SHOWCASE_PRODUCTS[0].price}</p>
            <div className="flex flex-wrap gap-3">
              <HoldButton
                confirmedLabel="Added to bag"
                duration={900}
                onComplete={() => addToBag(SHOWCASE_PRODUCTS[0], "Obsidian")}
              >
                Hold to Add · ${SHOWCASE_PRODUCTS[0].price}
              </HoldButton>
              <DirectionalButton
                className="h-12 rounded-xl px-5 text-xs"
                onClick={() => setQuickViewProduct(SHOWCASE_PRODUCTS[0])}
              >
                Quick View
              </DirectionalButton>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* D. HORIZONTAL PRODUCT CAROUSEL                                     */}
      {/* ================================================================== */}
      {mode === "carousel" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground font-mono text-xs">
              Swipe or use arrows · {carouselPage + 1} / 4
            </span>
            <div className="flex gap-2">
              <button
                aria-label="Previous products"
                className="hover:bg-accent inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border"
                onClick={() => {
                  carouselRef.current?.scrollBy({ behavior: "smooth", left: -300 });
                  setCarouselPage((p) => Math.max(0, p - 1));
                }}
                type="button"
              >
                <ArrowLeftIcon className="size-4" />
              </button>
              <button
                aria-label="Next products"
                className="hover:bg-accent inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border"
                onClick={() => {
                  carouselRef.current?.scrollBy({ behavior: "smooth", left: 300 });
                  setCarouselPage((p) => Math.min(3, p + 1));
                }}
                type="button"
              >
                <ArrowRightIcon className="size-4" />
              </button>
            </div>
          </div>
          <div
            className="flex snap-x gap-5 overflow-x-auto pb-3"
            ref={carouselRef}
          >
            {SHOWCASE_PRODUCTS.slice(0, 10).map((p) => (
              <div className="w-[240px] shrink-0 snap-start @md:w-[270px]" key={p.id}>
                <ShowcaseProductCard
                  aspectRatio={aspectRatio}
                  cardVariant={cardVariant}
                  onQuickAdd={addToBag}
                  onQuickView={setQuickViewProduct}
                  onToggleWishlist={toggleWishlist}
                  product={p}
                  wished={wishlist.includes(p.id)}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* E / F / G. TRENDING, NEW ARRIVALS & BEST SELLERS                   */}
      {/* ================================================================== */}
      {(mode === "trending" || mode === "new-arrivals" || mode === "best-sellers") && (
        <div className={gridColsClass}>
          {SHOWCASE_PRODUCTS.filter((p) =>
            mode === "trending"
              ? Boolean(p.trendingRank)
              : mode === "new-arrivals"
                ? Boolean(p.isNew)
                : Boolean(p.isBestseller)
          ).map((p) => (
            <ShowcaseProductCard
              aspectRatio={aspectRatio}
              cardVariant={mode === "new-arrivals" ? "editorial" : cardVariant}
              key={p.id}
              onQuickAdd={addToBag}
              onQuickView={setQuickViewProduct}
              onToggleWishlist={toggleWishlist}
              product={p}
              wished={wishlist.includes(p.id)}
            />
          ))}
        </div>
      )}

      {/* ================================================================== */}
      {/* H. SHOP BY CATEGORY SHOWCASE                                       */}
      {/* ================================================================== */}
      {mode === "categories" && (
        <div className="grid gap-5 @xl:grid-cols-2 @4xl:grid-cols-3">
          {SHOWCASE_CATEGORIES.map((cat) => (
            <button
              className="group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-2xl border text-left"
              key={cat.slug}
              onClick={() => {
                setCategoryFilter(cat.slug);
                setMode("grid");
              }}
              type="button"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={cat.title}
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                src={cat.image}
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/75 via-black/20 to-transparent p-5 text-white">
                <h3 className="text-lg font-semibold">{cat.title}</h3>
                <p className="mt-1 line-clamp-1 text-xs text-zinc-200">{cat.description}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium">
                  Shop {cat.title} <ArrowRightIcon className="size-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* ================================================================== */}
      {/* I. PRODUCT COMPARISON SHOWCASE                                     */}
      {/* ================================================================== */}
      {mode === "compare" && (
        <div className="overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead className="border-b">
              <tr>
                <th className="text-muted-foreground p-4 font-medium">Specification</th>
                {SHOWCASE_PRODUCTS.slice(0, 3).map((p) => (
                  <th className="p-4 align-top" key={p.id}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt={p.title}
                      className="mb-2 aspect-[4/3] w-full rounded-xl object-cover"
                      src={p.image}
                    />
                    <p className="font-semibold">{p.title}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y text-xs">
              <tr>
                <td className="text-muted-foreground p-4">Price</td>
                {SHOWCASE_PRODUCTS.slice(0, 3).map((p) => (
                  <td className="p-4 font-mono font-semibold" key={p.id}>
                    ${p.price}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="text-muted-foreground p-4">Rating</td>
                {SHOWCASE_PRODUCTS.slice(0, 3).map((p) => (
                  <td className="p-4" key={p.id}>
                    {p.rating} ★ ({p.reviewCount})
                  </td>
                ))}
              </tr>
              <tr>
                <td className="text-muted-foreground p-4">Key Highlight</td>
                {SHOWCASE_PRODUCTS.slice(0, 3).map((p) => (
                  <td className="p-4" key={p.id}>
                    {p.highlights[0]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="text-muted-foreground p-4">Action</td>
                {SHOWCASE_PRODUCTS.slice(0, 3).map((p) => (
                  <td className="p-4" key={p.id}>
                    <button
                      className="bg-foreground text-background h-8 cursor-pointer rounded-lg px-3 font-medium"
                      onClick={() => addToBag(p, p.colors[0]?.name ?? "Default")}
                      type="button"
                    >
                      Add to bag
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* ================================================================== */}
      {/* J. BUNDLE & COLLECTION SHOWCASE                                    */}
      {/* ================================================================== */}
      {mode === "bundle" && (
        <div className="bg-card rounded-2xl border p-6">
          <div className="flex flex-col justify-between gap-4 @3xl:flex-row @3xl:items-center">
            <div>
              <span className="text-muted-foreground font-mono text-xs uppercase">
                Monolith Studio Bundle · 3 Products
              </span>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                Complete Acoustic Desk Setup
              </h3>
              <p className="text-muted-foreground text-xs">
                Combined value $940 · Save $110 when bundled.
              </p>
            </div>
            <button
              className="bg-foreground text-background h-11 cursor-pointer rounded-xl px-6 text-xs font-semibold"
              onClick={() => {
                [SHOWCASE_PRODUCTS[0], SHOWCASE_PRODUCTS[3], SHOWCASE_PRODUCTS[8]].forEach((p) =>
                  addToBag(p, p.colors[0]?.name ?? "Default")
                );
                setBagOpen(true);
              }}
              type="button"
            >
              Add Bundle · $830
            </button>
          </div>
          <div className="mt-6 grid gap-5 @3xl:grid-cols-3">
            {[SHOWCASE_PRODUCTS[0], SHOWCASE_PRODUCTS[3], SHOWCASE_PRODUCTS[8]].map((p) => (
              <div className="flex items-center gap-3 rounded-xl border p-3" key={p.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt={p.title} className="size-16 rounded-lg object-cover" src={p.image} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{p.title}</p>
                  <p className="text-muted-foreground font-mono text-xs">${p.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* QUICK VIEW MODAL / BOTTOM SHEET                                    */}
      {/* ================================================================== */}
      <AnimatePresence>
        {quickViewProduct && (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProduct(null)}
          >
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              aria-modal="true"
              className="bg-background grid w-full max-w-2xl gap-6 rounded-t-2xl border p-5 shadow-2xl sm:grid-cols-2 sm:rounded-2xl sm:p-6"
              exit={{ opacity: 0, y: 20 }}
              initial={{ opacity: 0, y: 24 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
            >
              <div className="bg-muted aspect-square overflow-hidden rounded-xl border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={quickViewProduct.title}
                  className="size-full object-cover"
                  src={quickViewProduct.image}
                />
              </div>
              <div className="flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground font-mono text-xs uppercase">
                      {quickViewProduct.brand}
                    </span>
                    <button
                      aria-label="Close quick view"
                      className="cursor-pointer rounded-lg border p-1"
                      onClick={() => setQuickViewProduct(null)}
                      type="button"
                    >
                      <XIcon className="size-4" />
                    </button>
                  </div>
                  <h3 className="mt-1 text-xl font-semibold">{quickViewProduct.title}</h3>
                  <p className="text-muted-foreground mt-1 text-xs">
                    {quickViewProduct.subtitle}
                  </p>
                  <p className="mt-3 font-mono text-lg font-semibold">
                    ${quickViewProduct.price}
                  </p>
                </div>

                <div className="space-y-3">
                  <CartQuantityStepper onChange={setQvQty} value={qvQty} />
                  <button
                    className="bg-foreground text-background h-11 w-full cursor-pointer rounded-xl text-xs font-semibold"
                    onClick={() => {
                      addToBag(
                        quickViewProduct,
                        quickViewProduct.colors[0]?.name ?? "Default",
                        qvQty
                      );
                      setQuickViewProduct(null);
                      setBagOpen(true);
                    }}
                    type="button"
                  >
                    Add to Bag · ${quickViewProduct.price * qvQty}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================================================================== */}
      {/* SLIDE-OUT BAG DRAWER                                               */}
      {/* ================================================================== */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
            exit={{ opacity: 0 }}
            onClick={() => setBagOpen(false)}
          >
            <motion.aside
              animate={{ x: 0 }}
              className="bg-background flex h-full w-full flex-col border-l p-5 shadow-2xl sm:max-w-md"
              exit={{ x: "100%" }}
              initial={{ x: "100%" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-semibold">Shopping Bag ({bagCount})</h3>
                <button
                  aria-label="Close bag"
                  className="cursor-pointer rounded-lg border p-1.5"
                  onClick={() => setBagOpen(false)}
                  type="button"
                >
                  <XIcon className="size-4" />
                </button>
              </div>
              <div className="mt-4">
                <ShippingProgressBar subtotal={bagTotal} threshold={150} />
              </div>
              <div className="mt-4 flex-1 divide-y overflow-y-auto">
                {bag.map((item) => (
                  <div
                    className="flex items-center gap-3 py-3"
                    key={`${item.product.id}-${item.color}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt={item.product.title}
                      className="size-14 rounded-lg border object-cover"
                      src={item.product.image}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{item.product.title}</p>
                      <p className="text-muted-foreground text-xs">{item.color}</p>
                    </div>
                    <CartQuantityStepper
                      onChange={(n) =>
                        setBag((prev) =>
                          prev.map((x) =>
                            x.product.id === item.product.id && x.color === item.color
                              ? { ...x, qty: n }
                              : x
                          )
                        )
                      }
                      onRemove={() =>
                        setBag((prev) =>
                          prev.filter(
                            (x) => !(x.product.id === item.product.id && x.color === item.color)
                          )
                        )
                      }
                      value={item.qty}
                    />
                  </div>
                ))}
              </div>
              <div className="border-t pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-muted-foreground text-sm">Subtotal (Demo)</span>
                  <div className="flex items-baseline gap-0.5 font-mono text-xl font-semibold">
                    <span>$</span>
                    <Odometer value={bagTotal} />
                  </div>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
