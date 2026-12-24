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

// Local product studies keep the demo self-contained. Replace with your catalog URLs.
const artwork = {
  headphones: ['#555e6c', '<path d="M23 60V44a27 27 0 1 1 54 0v16" fill="none" stroke="url(#metal)" stroke-width="8"/><path d="M23 54V44a27 27 0 0 1 54 0v10" fill="none" stroke="#20232b" stroke-width="4"/><g transform="rotate(-10 29 66)"><rect x="17" y="49" width="17" height="34" rx="8"/><rect x="26" y="47" width="13" height="38" rx="6" fill="#23242a"/><path d="M22 58v9" stroke="#ff753d" stroke-width="1.4"/></g><g transform="rotate(10 71 66)"><rect x="66" y="49" width="17" height="34" rx="8"/><rect x="61" y="47" width="13" height="38" rx="6" fill="#23242a"/><circle cx="78" cy="62" r="3" fill="url(#metal)"/></g>'],
  sneaker: ['#e3ded5', '<path d="M13 66L16 40Q28 51 40 38L42 31H51L65 49 83 55Q89 57 88 69Q66 76 12 71Z"/><path d="M13 64Q54 68 88 62L88 69Q66 76 12 71Z" fill="#fff9e8"/><path d="M47 38L54 36M51 43L58 41M56 48L63 46M20 51L42 60L52 53" stroke="#2d3840" fill="none" stroke-width="2"/>'],
  chair: ['#b98550', '<path d="M24 25Q53 16 68 26L71 58H24Z"/><path d="M24 59L21 83M70 59L75 83M17 39L28 57M81 39L69 57" stroke="#6c3b25" stroke-width="4"/><rect x="20" y="49" width="57" height="14" rx="5"/>'],
  keyboard: ['#4b5260', '<rect x="9" y="29" width="82" height="42" rx="4"/><rect x="12" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="19" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="26" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="33" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="40" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="47" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="54" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="61" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="68" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="75" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="82" y="33" width="6" height="6" rx="1" fill="#fa6220"/><rect x="12" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="19" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="26" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="33" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="40" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="47" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="54" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="61" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="68" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="75" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="82" y="40" width="6" height="6" rx="1" fill="#fa6220"/><rect x="12" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="19" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="26" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="33" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="40" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="47" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="54" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="61" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="68" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="75" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="82" y="47" width="6" height="6" rx="1" fill="#fa6220"/><rect x="12" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="19" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="26" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="33" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="40" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="47" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="54" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="61" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="68" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="75" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="82" y="54" width="6" height="6" rx="1" fill="#fa6220"/><rect x="31" y="61" width="34" height="6" rx="1" fill="#f2ebda"/>'],
  serum: ['#b7582b', '<rect x="44" y="13" width="12" height="20" rx="6" fill="#222"/><rect x="38" y="25" width="24" height="14" rx="2"/><rect x="32" y="38" width="36" height="47" rx="8"/><path d="M32 49H68V73H32Z" fill="#f6eedc"/><text x="50" y="62" fill="#342619" stroke="none" font-size="5" text-anchor="middle">R / 01</text>'],
  parka: ['#47624c', '<path d="M37 27Q36 6 50 10Q64 7 63 27L76 35L85 73L74 76L66 54L69 86H31L33 54L25 76L14 73L24 35Z"/><path d="M36 24L50 35L64 24M50 35V86M35 61L44 67M64 61L55 67" fill="none" stroke="#eee"/>'],
  watch: ['#50372e', '<rect x="38" y="7" width="24" height="86" rx="6"/><circle cx="50" cy="50" r="25" fill="url(#metal)"/><circle cx="50" cy="50" r="21" fill="#20232a"/><circle cx="50" cy="50" r="18" fill="none" stroke="white" stroke-dasharray="1 8.425" stroke-width="2"/><path d="M39 44L50 50L63 42" stroke="white" fill="none" stroke-width="2"/>'],
  carafe: ['#34353a', '<path d="M27 19H73L57 43L74 77Q75 84 65 84H35Q26 83 27 77L43 43Z"/><rect x="37" y="42" width="26" height="9" rx="2" fill="#996438"/>'],
  dac: ['#6e7780', '<rect x="12" y="33" width="76" height="34" rx="5"/><circle cx="69" cy="50" r="12" fill="url(#metal)"/><circle cx="23" cy="51" r="4" fill="#121212"/><path d="M34 51H47" stroke="#90ffd1" stroke-width="2"/>'],
  lamp: ['#e85829', '<path d="M32 80L58 65L36 29L63 24" fill="none" stroke="#292727" stroke-width="4"/><path d="M50 42Q54 12 68 15L83 29Z"/><rect x="16" y="78" width="42" height="5" rx="2"/>'],
  knit: ['#4c6bb4', '<path d="M39 21Q50 30 61 21L77 29L88 75L75 78L67 51L68 83H32L33 51L25 78L12 75L23 29Z"/><path d="M39 21Q50 38 61 21M32 77H69" stroke="#2225" fill="none" stroke-width="3"/>'],
  duffel: ['#424555', '<rect x="11" y="36" width="78" height="40" rx="10"/><path d="M34 75V38Q34 8 50 16Q66 8 66 38V75" stroke="#222" stroke-width="5" fill="none"/>'],
  table: ['#b48359', '<path d="M27 35H73L64 80H36Z"/><ellipse cx="50" cy="34" rx="36" ry="12"/>'],
  balm: ['#c69a81', '<path d="M31 16H69L61 73H39Z"/><rect x="39" y="73" width="22" height="12" fill="#262522"/><path d="M38 40H62M38 44H58" stroke="white"/>'],
  diffuser: ['#cec2ac', '<path d="M25 68Q25 40 45 38H55Q75 40 75 68V79H25Z"/><path d="M51 31Q57 22 48 13" stroke="white" stroke-width="2" fill="none"/>'],
  wallet: ['#844023', '<rect x="16" y="28" width="68" height="45" rx="5"/><path d="M16 40L84 54V68Q84 73 78 73H21Q16 73 16 67Z"/><path d="M19 31V70H81V31Z" stroke="#ffdda6" stroke-dasharray="1 1" fill="none"/>'],
  throw: ['#507160', '<rect x="20" y="22" width="60" height="55" rx="6"/><path d="M20 54H80M20 61H80M32 23V77M38 23V77" stroke="#fff8" stroke-width="3"/>'],
  laptop: ['#2c66ee', '<rect x="17" y="25" width="66" height="46" rx="3" stroke="#18181b" stroke-width="3"/><path d="M9 71H91L86 76H14Z" fill="url(#metal)"/>'],
  tee: ['#282a36', '<path d="M39 19Q50 28 61 19L77 26L89 44L73 52L68 45L69 82H31L32 45L27 52L11 44L23 26Z"/><text x="50" y="48" text-anchor="middle" fill="white" stroke="none" font-size="8">Flick</text>'],
  sensor: ['#69686e', '<path d="M22 37H78V68Q50 84 22 68Z"/><ellipse cx="50" cy="37" rx="28" ry="10"/><path d="M22 49Q50 60 78 49V59Q50 70 22 59Z" fill="#201f28"/>'],
  mask: ['#a48362', '<rect x="24" y="39" width="52" height="31" rx="6"/><rect x="23" y="29" width="54" height="14" rx="3" fill="#232323"/>'],
  folio: ['#38433f', '<rect x="17" y="23" width="66" height="54" rx="5"/><path d="M17 40L50 57L83 40" fill="none" stroke="#fafafa"/><circle cx="50" cy="53" r="3" fill="#da9d56"/>'],
  cups: ['#43302c', '<path d="M15 29H53L47 63H21Z"/><path d="M46 42H84L78 76H52Z"/>'],
  riser: ['#6b727a', '<path d="M14 67V36H86V67H79V44H21V67Z"/>'],
} as const;

function productArt(item: keyof typeof artwork, angle = 0) {
  const [color, drawing] = artwork[item];
  const paper = ["#e2e6eb", "#f1e7d8", "#d9e0d5", "#d7e1f4"][angle];
  const ink = angle === 1 ? "#aab2be" : angle === 2 ? "#284bbb" : color;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="metal"><stop stop-color="#666975"/><stop offset=".38" stop-color="#f3f3f5"/><stop offset="1" stop-color="#787b80"/></linearGradient>
      <linearGradient id="surface" x2="1" y2=".3"><stop stop-color="#15171c"/><stop offset=".09" stop-color="${ink}"/><stop offset=".4" stop-color="${ink}"/><stop offset=".9" stop-color="${ink}"/><stop offset="1" stop-color="#121217"/></linearGradient>
      <radialGradient id="shadow"><stop stop-opacity=".18"/><stop offset="1" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="100" height="100" fill="${paper}"/>
    <ellipse cx="50" cy="88" rx="37" ry="5" fill="url(#shadow)"/>
    <g transform="rotate(${[-9,12,-16,0][angle]} 50 50)" fill="url(#surface)" stroke="#0005" stroke-width=".35">${drawing}</g>
  </svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

export const SHOWCASE_CATEGORIES: {
  description: string;
  image: string;
  slug: ShowcaseCategory;
  title: string;
}[] = [
  {
    description: "Architectural outerwear, merino knitwear, and tailored layers.",
    image: productArt("knit"),
    slug: "fashion",
    title: "Fashion",
  },
  {
    description: "Reference audio hardware, tactile keyboards, and studio compute.",
    image: productArt("headphones"),
    slug: "electronics",
    title: "Electronics",
  },
  {
    description: "Botanical barrier serums, cold-pressed oils, and daily rituals.",
    image: productArt("serum"),
    slug: "beauty",
    title: "Beauty",
  },
  {
    description: "Kiln-dried solid ash, cast aluminum, and warm luminaires.",
    image: productArt("chair"),
    slug: "furniture",
    title: "Furniture",
  },
  {
    description: "Bridle leather carry, sapphire timepieces, and anodized tools.",
    image: productArt("watch"),
    slug: "accessories",
    title: "Accessories",
  },
  {
    description: "Wheel-thrown stoneware, Belgian linen, and travel objects.",
    image: productArt("carafe"),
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
    image: productArt("headphones"),
    inStock: true,
    isBestseller: true,
    originalPrice: 340,
    price: 285,
    rating: 4.9,
    reviewCount: 184,
    secondaryImage: productArt("headphones", 1),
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
    image: productArt("sneaker"),
    inStock: true,
    isNew: true,
    price: 185,
    rating: 4.8,
    reviewCount: 92,
    secondaryImage: productArt("sneaker", 1),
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
    image: productArt("chair"),
    inStock: true,
    isBestseller: true,
    price: 780,
    rating: 4.9,
    reviewCount: 41,
    secondaryImage: productArt("chair", 1),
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
    image: productArt("keyboard"),
    inStock: true,
    isNew: true,
    originalPrice: 295,
    price: 265,
    rating: 4.9,
    reviewCount: 112,
    secondaryImage: productArt("keyboard", 1),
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
    image: productArt("serum"),
    inStock: true,
    isBestseller: true,
    price: 68,
    rating: 4.9,
    reviewCount: 215,
    secondaryImage: productArt("serum", 1),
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
    image: productArt("parka"),
    inStock: true,
    originalPrice: 395,
    price: 340,
    rating: 4.8,
    reviewCount: 47,
    secondaryImage: productArt("parka", 1),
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
    image: productArt("watch"),
    inStock: true,
    isNew: true,
    originalPrice: 520,
    price: 460,
    rating: 4.8,
    reviewCount: 63,
    secondaryImage: productArt("watch", 1),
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
    image: productArt("carafe"),
    inStock: true,
    price: 92,
    rating: 4.9,
    reviewCount: 77,
    secondaryImage: productArt("carafe", 1),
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
    image: productArt("dac"),
    inStock: true,
    price: 390,
    rating: 4.9,
    reviewCount: 41,
    secondaryImage: productArt("dac", 1),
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
    image: productArt("lamp"),
    inStock: true,
    price: 245,
    rating: 4.8,
    reviewCount: 53,
    secondaryImage: productArt("lamp", 1),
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
    image: productArt("knit"),
    inStock: true,
    price: 145,
    rating: 4.8,
    reviewCount: 84,
    secondaryImage: productArt("knit", 1),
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
    image: productArt("duffel"),
    inStock: true,
    price: 225,
    rating: 4.7,
    reviewCount: 59,
    secondaryImage: productArt("duffel", 1),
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
    image: productArt("table"),
    inStock: true,
    price: 310,
    rating: 4.8,
    reviewCount: 29,
    secondaryImage: productArt("table", 1),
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
    image: productArt("balm"),
    inStock: true,
    isNew: true,
    price: 34,
    rating: 4.9,
    reviewCount: 138,
    secondaryImage: productArt("balm", 1),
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
    image: productArt("diffuser"),
    inStock: true,
    price: 120,
    rating: 4.7,
    reviewCount: 44,
    secondaryImage: productArt("diffuser", 1),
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
    image: productArt("wallet"),
    inStock: true,
    price: 75,
    rating: 4.8,
    reviewCount: 68,
    secondaryImage: productArt("wallet", 1),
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
    image: productArt("throw"),
    inStock: true,
    price: 155,
    rating: 4.8,
    reviewCount: 51,
    secondaryImage: productArt("throw", 1),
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
    image: productArt("laptop"),
    inStock: true,
    originalPrice: 2050,
    price: 1890,
    rating: 4.9,
    reviewCount: 64,
    secondaryImage: productArt("laptop", 1),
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
    image: productArt("tee"),
    inStock: true,
    isBestseller: true,
    originalPrice: 54,
    price: 42,
    rating: 4.9,
    reviewCount: 140,
    secondaryImage: productArt("tee", 1),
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
    image: productArt("sensor"),
    inStock: false,
    price: 118,
    rating: 4.6,
    reviewCount: 22,
    secondaryImage: productArt("sensor", 1),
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
    image: productArt("mask"),
    inStock: true,
    price: 52,
    rating: 4.7,
    reviewCount: 39,
    secondaryImage: productArt("mask", 1),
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
    image: productArt("folio"),
    inStock: true,
    isNew: true,
    price: 88,
    rating: 4.8,
    reviewCount: 31,
    secondaryImage: productArt("folio", 1),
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
    image: productArt("cups"),
    inStock: true,
    price: 46,
    rating: 4.9,
    reviewCount: 95,
    secondaryImage: productArt("cups", 1),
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
    image: productArt("riser"),
    inStock: true,
    price: 165,
    rating: 4.8,
    reviewCount: 27,
    secondaryImage: productArt("riser", 1),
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
      <article className="bg-card group flex gap-4 rounded-2xl border p-3 motion-safe:transition-colors hover:border-foreground/25">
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
                  className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 hover:bg-accent inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border"
                  onClick={() => onQuickView(product)}
                  type="button"
                >
                  <EyeIcon className="size-3.5" />
                </button>
              )}
              <button
                className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 bg-foreground text-background inline-flex h-8 cursor-pointer items-center rounded-lg px-3 text-xs font-medium disabled:opacity-40"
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
              className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 bg-background/85 hover:bg-background inline-flex size-8 cursor-pointer items-center justify-center rounded-full border opacity-100 backdrop-blur-xs transition-opacity @3xl:opacity-0 @3xl:group-hover:opacity-100"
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
    <section className="@container mx-auto w-full max-w-[1320px] space-y-10 overflow-x-clip p-4 @md:p-6 @4xl:p-8">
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
            <h2 className="text-2xl font-semibold tracking-[-0.05em] @md:text-4xl">
              Curated Studio Releases
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 hover:bg-accent inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium"
              onClick={() => setShowCode((v) => !v)}
              type="button"
            >
              <Code2Icon className="size-3.5" />
              <span>Code</span>
            </button>
            <button
              className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 hover:bg-accent inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs font-medium"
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
              className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 hover:bg-accent absolute top-2.5 right-2.5 inline-flex size-7 cursor-pointer items-center justify-center rounded-md border"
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
                className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 hover:bg-accent inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs font-medium"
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
                  className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 bg-muted inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs capitalize"
                  onClick={() => setCategoryFilter("all")}
                  type="button"
                >
                  {categoryFilter} <XIcon className="size-3" />
                </button>
              )}
              {inStockOnly && (
                <button
                  className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 bg-muted inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs"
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
                      className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 text-muted-foreground hover:text-foreground cursor-pointer text-xs underline"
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
                className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 bg-foreground text-background mt-4 h-9 cursor-pointer rounded-lg px-4 text-xs font-medium"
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
                className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 hover:bg-accent inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border"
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
                className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 hover:bg-accent inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border"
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
              className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-2xl border text-left"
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
                      className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 bg-foreground text-background h-8 cursor-pointer rounded-lg px-3 font-medium"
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
              className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 bg-foreground text-background h-11 cursor-pointer rounded-xl px-6 text-xs font-semibold"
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
              className="bg-background grid w-full max-w-2xl gap-6 rounded-t-2xl border p-5 shadow-[0_2px_4px_#0001,0_24px_44px_-14px_#12182652] sm:grid-cols-2 sm:rounded-2xl sm:p-6"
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
                      className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 cursor-pointer rounded-lg border p-1"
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
                    className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 bg-foreground text-background h-11 w-full cursor-pointer rounded-xl text-xs font-semibold"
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
              className="bg-background flex h-full w-full flex-col border-l p-5 shadow-[0_2px_4px_#0001,0_24px_44px_-14px_#12182652] sm:max-w-md"
              exit={{ x: "100%" }}
              initial={{ x: "100%" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-semibold">Shopping Bag ({bagCount})</h3>
                <button
                  aria-label="Close bag"
                  className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 cursor-pointer rounded-lg border p-1.5"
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
