"use client";

import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExpandIcon,
  HeartIcon,
  Loader2Icon,
  MapPinIcon,
  RulerIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  StarIcon,
  TruckIcon,
  XIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { CartQuantityStepper } from "@/registry/flick/cart-quantity-stepper";
import { FoldAccordion } from "@/registry/flick/fold-accordion";
import { HoldButton } from "@/registry/flick/hold-button";
import { Odometer } from "@/registry/flick/odometer";
import { ProductSwatchCard } from "@/registry/flick/product-swatch-card";
import { ShippingProgressBar } from "@/registry/flick/shipping-progress-bar";
import { SlideToConfirm } from "@/registry/flick/slide-to-confirm";
import { toast } from "@/registry/flick/toast";

/* -------------------------------------------------------------------------- */
/*  Product & Image Configuration (swap assets & copy in one place)           */
/* -------------------------------------------------------------------------- */

// Local product studies keep the demo self-contained. Replace with your catalog URLs.
const artwork = {
  headphones: ['#555e6c', '<path d="M23 60V44a27 27 0 1 1 54 0v16" fill="none" stroke="url(#metal)" stroke-width="8"/><path d="M23 54V44a27 27 0 0 1 54 0v10" fill="none" stroke="#20232b" stroke-width="4"/><g transform="rotate(-10 29 66)"><rect x="17" y="49" width="17" height="34" rx="8"/><rect x="26" y="47" width="13" height="38" rx="6" fill="#23242a"/><path d="M22 58v9" stroke="#ff753d" stroke-width="1.4"/></g><g transform="rotate(10 71 66)"><rect x="66" y="49" width="17" height="34" rx="8"/><rect x="61" y="47" width="13" height="38" rx="6" fill="#23242a"/><circle cx="78" cy="62" r="3" fill="url(#metal)"/></g>'],
  keyboard: ['#4b5260', '<rect x="9" y="29" width="82" height="42" rx="4"/><rect x="12" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="19" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="26" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="33" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="40" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="47" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="54" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="61" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="68" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="75" y="33" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="82" y="33" width="6" height="6" rx="1" fill="#fa6220"/><rect x="12" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="19" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="26" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="33" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="40" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="47" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="54" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="61" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="68" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="75" y="40" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="82" y="40" width="6" height="6" rx="1" fill="#fa6220"/><rect x="12" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="19" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="26" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="33" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="40" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="47" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="54" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="61" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="68" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="75" y="47" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="82" y="47" width="6" height="6" rx="1" fill="#fa6220"/><rect x="12" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="19" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="26" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="33" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="40" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="47" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="54" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="61" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="68" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="75" y="54" width="6" height="6" rx="1" fill="#fff6e2"/><rect x="82" y="54" width="6" height="6" rx="1" fill="#fa6220"/><rect x="31" y="61" width="34" height="6" rx="1" fill="#f2ebda"/>'],
  lamp: ['#e85829', '<path d="M32 80L58 65L36 29L63 24" fill="none" stroke="#292727" stroke-width="4"/><path d="M50 42Q54 12 68 15L83 29Z"/><rect x="16" y="78" width="42" height="5" rx="2"/>'],
  watch: ['#50372e', '<rect x="38" y="7" width="24" height="86" rx="6"/><circle cx="50" cy="50" r="25" fill="url(#metal)"/><circle cx="50" cy="50" r="21" fill="#20232a"/><circle cx="50" cy="50" r="18" fill="none" stroke="white" stroke-dasharray="1 8.425" stroke-width="2"/><path d="M39 44L50 50L63 42" stroke="white" fill="none" stroke-width="2"/>'],
  riser: ['#6b727a', '<path d="M14 67V36H86V67H79V44H21V67Z"/>'],
  dac: ['#6e7780', '<rect x="12" y="33" width="76" height="34" rx="5"/><circle cx="69" cy="50" r="12" fill="url(#metal)"/><circle cx="23" cy="51" r="4" fill="#121212"/><path d="M34 51H47" stroke="#90ffd1" stroke-width="2"/>'],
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

const PRODUCT_CONFIG = {
  brand: "KANSO ACOUSTICS",
  compareAtPrice: 340,
  description:
    "Reference over-ear wireless headphones machined from bead-blasted aluminum with 40mm beryllium drivers and lambskin memory cushions.",
  gallery: [
    { alt: "Obsidian headphones", angle: "Obsidian", src: productArt("headphones", 0) },
    { alt: "Titanium headphones", angle: "Titanium", src: productArt("headphones", 1) },
    { alt: "Cobalt headphones", angle: "Cobalt", src: productArt("headphones", 2) },
    { alt: "Studio headphones", angle: "Studio", src: productArt("headphones", 3) },
  ],
  colors: [
    { hex: "#18181b", imageIndex: 0, name: "Obsidian" },
    { hex: "#a1a1aa", imageIndex: 1, name: "Titanium" },
    { hex: "#1d4ed8", imageIndex: 2, name: "Cobalt" },
  ],
  editions: [
    { available: true, label: "Wired Studio", priceDelta: 0 },
    { available: true, label: "Wireless ANC", priceDelta: 0 },
    { available: true, label: "Balanced Pro", priceDelta: 45 },
    { available: false, label: "Founder Run", priceDelta: 90 },
  ],
  highlights: [
    {
      body: "Custom 40mm beryllium-coated dynamic drivers tuned for flat studio reference response.",
      num: "01",
      title: "Reference Acoustics",
    },
    {
      body: "Hybrid 42dB active noise cancellation with instant single-tap ambient transparency.",
      num: "02",
      title: "Adaptive Isolation",
    },
    {
      body: "CNC-milled 6061 aluminum yokes and replaceable magnetic lambskin earpads.",
      num: "03",
      title: "Serviceable Build",
    },
    {
      body: "42 hours continuous ANC playback; 10 minutes on USB-C delivers 5 hours.",
      num: "04",
      title: "42-Hour Endurance",
    },
  ],
  hotspots: [
    {
      body: "40mm beryllium diaphragm eliminates breakup resonance up to 40kHz.",
      id: "driver",
      title: "Beryllium Driver",
      x: 32,
      y: 66,
    },
    {
      body: "Single-piece anodized aluminum gimbal with zero-play stainless detents.",
      id: "yoke",
      title: "CNC Aluminum Yoke",
      x: 62,
      y: 28,
    },
    {
      body: "Stepped tactile rotary dial for volume and instant transparency toggle.",
      id: "dial",
      title: "Knurled Control Dial",
      x: 66,
      y: 66,
    },
  ],
  price: 285,
  rating: 4.9,
  reviewCount: 184,
  specs: [
    { label: "Materials", value: "CNC 6061 Aluminum, Lambskin, Stainless Steel" },
    { label: "Transducer", value: "40mm Dynamic Beryllium-Coated" },
    { label: "Frequency Range", value: "10 Hz – 40,000 Hz" },
    { label: "Weight", value: "285 g (without cable)" },
    { label: "Origin", value: "Engineered in Tokyo · Assembled in Kyoto" },
    { label: "Care", value: "Wipe with dry microfiber; condition pads quarterly" },
  ],
  stockCount: 14,
  title: "Kanso 04 Reference Headphones",
};

const BUNDLE_ITEMS = [
  { id: "kanso-04", image: productArt("headphones"), price: 285, title: "Kanso 04 Headphones" },
  { id: "desk-dac", image: productArt("dac"), price: 140, title: "Monolith USB-C DAC" },
  { id: "stand", image: productArt("riser"), price: 65, title: "Machined Desk Stand" },
];

const RELATED = [
  {
    badge: "New",
    colors: [
      { hex: "#111111", name: "Black" },
      { hex: "#d4d4d8", name: "Silver" },
    ],
    compareAtPrice: 295,
    id: "tactile-65",
    image: productArt("keyboard"),
    price: 265,
    secondaryImage: productArt("keyboard", 1),
    subtitle: "Gasket-mounted 65% wireless mechanical keyboard",
    title: "Tactile 65% Keyboard",
  },
  {
    colors: [
      { hex: "#18181b", name: "Obsidian" },
      { hex: "#b48a46", name: "Brass" },
    ],
    id: "desk-lamp",
    image: productArt("lamp"),
    price: 245,
    secondaryImage: productArt("lamp", 1),
    subtitle: "Stepless CRI 97+ architectural task luminaire",
    title: "Cantilever Desk Lamp",
  },
  {
    badge: "Limited",
    colors: [
      { hex: "#18181b", name: "DLC Black" },
      { hex: "#94a3b8", name: "Steel" },
    ],
    compareAtPrice: 520,
    id: "sector-watch",
    image: productArt("watch"),
    price: 460,
    secondaryImage: productArt("watch", 1),
    subtitle: "38mm sapphire automatic field watch",
    title: "Sector 38 Timepiece",
  },
];

interface ReviewItem {
  author: string;
  body: string;
  date: string;
  hasPhoto?: boolean;
  id: string;
  photo?: string;
  rating: number;
  title: string;
  verified: boolean;
}

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    author: "Aarav Mehta",
    body: "Zero plastic creak, clamping force stays comfortable through 6-hour editing sessions, and USB-C lossless mode is effortless.",
    date: "2026-12-08",
    hasPhoto: true,
    id: "r1",
    photo: "/hero/stack-01.jpg",
    rating: 5,
    title: "Studio clarity without fatigue",
    verified: true,
  },
  {
    author: "Claire Moreau",
    body: "The machined aluminum dial and magnetic earpads feel like an heirloom camera lens.",
    date: "2026-11-24",
    id: "r2",
    rating: 5,
    title: "Tactile finish is unmatched",
    verified: true,
  },
  {
    author: "Devon Rao",
    body: "Sub-bass extension is tight and accurate. Would love a longer braided balanced cable in the box.",
    date: "2026-11-11",
    id: "r3",
    rating: 4,
    title: "Accurate midrange and isolation",
    verified: true,
  },
];

interface BagEntry {
  id: string;
  image: string;
  price: number;
  qty: number;
  title: string;
  variant: string;
}

export default function CommerceProductDetail() {
  const reduceMotion = useReducedMotion();

  const [imageIndex, setImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoom, setZoom] = useState({ active: false, x: 50, y: 50 });

  const [color, setColor] = useState(PRODUCT_CONFIG.colors[0].name);
  const [edition, setEdition] = useState(PRODUCT_CONFIG.editions[1].label);
  const [qty, setQty] = useState(1);
  const [wished, setWished] = useState(false);

  const [addingState, setAddingState] = useState<"idle" | "loading" | "success">("idle");
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [pincode, setPincode] = useState("");
  const [deliveryResult, setDeliveryResult] = useState<string | null>(null);
  const [activeHotspot, setActiveHotspot] = useState(PRODUCT_CONFIG.hotspots[0].id);

  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState<BagEntry[]>([]);

  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [reviewFilter, setReviewFilter] = useState<"all" | "5" | "4" | "photos">("all");
  const [reviewSort, setReviewSort] = useState<"recent" | "rating">("recent");
  const [writeOpen, setWriteOpen] = useState(false);
  const [draftReview, setDraftReview] = useState({ author: "", body: "", rating: 5, title: "" });

  const editionObj =
    PRODUCT_CONFIG.editions.find((e) => e.label === edition) ?? PRODUCT_CONFIG.editions[0];
  const unitPrice = PRODUCT_CONFIG.price + editionObj.priceDelta;
  const discountPct = Math.round(
    ((PRODUCT_CONFIG.compareAtPrice - PRODUCT_CONFIG.price) / PRODUCT_CONFIG.compareAtPrice) * 100
  );

  const bagCount = bag.reduce((sum, item) => sum + item.qty, 0);
  const bagSubtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  const stepImage = (dir: number) =>
    setImageIndex((i) => (i + dir + PRODUCT_CONFIG.gallery.length) % PRODUCT_CONFIG.gallery.length);

  const addToBag = (entry: Omit<BagEntry, "qty">, count = 1) => {
    setBag((prev) => {
      const existing = prev.find((x) => x.id === entry.id && x.variant === entry.variant);
      if (existing) {
        return prev.map((x) =>
          x.id === entry.id && x.variant === entry.variant
            ? { ...x, qty: Math.min(10, x.qty + count) }
            : x
        );
      }
      return [...prev, { ...entry, qty: count }];
    });
  };

  const handlePrimaryAdd = () => {
    if (addingState !== "idle") return;
    setAddingState("loading");
    window.setTimeout(() => {
      addToBag(
        {
          id: "kanso-04",
          image: PRODUCT_CONFIG.gallery[imageIndex].src,
          price: unitPrice,
          title: PRODUCT_CONFIG.title,
          variant: `${color} · ${edition}`,
        },
        qty
      );
      setAddingState("success");
      setBagOpen(true);
      toast.success(`Added ${qty}× ${PRODUCT_CONFIG.title}`);
      window.setTimeout(() => setAddingState("idle"), 1200);
    }, 360);
  };

  const filteredReviews = reviews
    .filter((r) => {
      if (reviewFilter === "5") return r.rating === 5;
      if (reviewFilter === "4") return r.rating === 4;
      if (reviewFilter === "photos") return Boolean(r.hasPhoto);
      return true;
    })
    .sort((a, b) =>
      reviewSort === "rating"
        ? b.rating - a.rating
        : b.date.localeCompare(a.date)
    );

  const activeSpot =
    PRODUCT_CONFIG.hotspots.find((h) => h.id === activeHotspot) ?? PRODUCT_CONFIG.hotspots[0];

  return (
    <div className="@container bg-background text-foreground relative mx-auto w-full max-w-[1320px] overflow-x-clip px-4 py-6 pb-20 @md:px-6 @md:py-8 @4xl:px-10 @4xl:pb-16">
      {/* Top Utility Bar */}
      <div className="mb-6 flex items-center justify-between gap-3 border-b pb-4 text-xs">
        <span className="text-muted-foreground min-w-0 truncate font-mono tracking-wider uppercase">
          {PRODUCT_CONFIG.brand} / Audio / Kanso 04
        </span>
        <button
          className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 hover:bg-accent inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 font-medium transition-colors"
          onClick={() => setBagOpen(true)}
          type="button"
        >
          <ShoppingBagIcon className="size-3.5" />
          <span>Bag</span>
          <motion.span
            animate={{ scale: bagCount > 0 ? [1, 1.25, 1] : 1 }}
            className="bg-foreground text-background grid size-5 place-items-center rounded-full font-mono text-[10px] tabular-nums"
            key={bagCount}
          >
            {bagCount}
          </motion.span>
        </button>
      </div>

      {/* ================================================================== */}
      {/* 1. PRODUCT HERO (58% Left Gallery / 42% Right Sticky Info)         */}
      {/* ================================================================== */}
      <section className="grid items-start gap-8 @3xl:gap-10 @4xl:grid-cols-12 @4xl:gap-12">
        {/* Left: Immersive Product Gallery */}
        <div className="flex min-w-0 flex-col-reverse gap-3 @xl:flex-row @4xl:col-span-7">
          <div className="flex snap-x gap-2.5 overflow-x-auto pb-1 @xl:flex-col @xl:overflow-visible @xl:pb-0">
            {PRODUCT_CONFIG.gallery.map((item, idx) => {
              const active = imageIndex === idx;
              return (
                <button
                  aria-label={`View ${item.angle}`}
                  className={cn(
                    "relative size-16 shrink-0 snap-start cursor-pointer overflow-hidden rounded-xl border transition-opacity @xl:size-20",
                    active ? "opacity-100" : "opacity-55 hover:opacity-100"
                  )}
                  key={item.src}
                  onClick={() => setImageIndex(idx)}
                  type="button"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt={item.alt} className="size-full object-cover" src={item.src} />
                  {active && (
                    <motion.span
                      className="ring-foreground pointer-events-none absolute inset-0 rounded-xl ring-2 ring-inset"
                      layoutId="pdp-thumb-ring"
                      transition={{ damping: 28, stiffness: 380, type: "spring" }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            className="bg-muted relative aspect-[4/5] w-full flex-1 overflow-hidden rounded-2xl border @xl:aspect-square @4xl:aspect-[5/5]"
            onPointerLeave={() => setZoom((z) => ({ ...z, active: false }))}
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse") return;
              const rect = e.currentTarget.getBoundingClientRect();
              setZoom({
                active: true,
                x: ((e.clientX - rect.left) / rect.width) * 100,
                y: ((e.clientY - rect.top) / rect.height) * 100,
              });
            }}
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.img
                alt={PRODUCT_CONFIG.gallery[imageIndex].alt}
                animate={{ opacity: 1 }}
                className="size-full cursor-zoom-in touch-pan-y object-cover transition-transform duration-200"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                exit={{ opacity: 0 }}
                initial={reduceMotion ? false : { opacity: 0 }}
                key={PRODUCT_CONFIG.gallery[imageIndex].src}
                onClick={() => setLightboxOpen(true)}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50) stepImage(1);
                  if (info.offset.x > 50) stepImage(-1);
                }}
                src={PRODUCT_CONFIG.gallery[imageIndex].src}
                style={{
                  transform: zoom.active ? "scale(1.38)" : "scale(1)",
                  transformOrigin: `${zoom.x}% ${zoom.y}%`,
                }}
                transition={{ duration: 0.22 }}
              />
            </AnimatePresence>

            {/* Image Counter & Controls */}
            <span className="bg-background/85 pointer-events-none absolute top-3 left-3 max-w-[calc(100%-4.5rem)] truncate rounded-full border px-2.5 py-1 font-mono text-[10px] tabular-nums backdrop-blur-xs @md:top-4 @md:left-4 @md:px-3 @md:text-[11px]">
              0{imageIndex + 1} / 0{PRODUCT_CONFIG.gallery.length}
              <span className="hidden @md:inline">
                {" "}
                · {PRODUCT_CONFIG.gallery[imageIndex].angle}
              </span>
            </span>

            <button
              aria-label="Expand fullscreen gallery"
              className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 bg-background/85 hover:bg-background absolute top-3 right-3 inline-flex size-8 cursor-pointer items-center justify-center rounded-full border backdrop-blur-xs transition-colors @md:top-4 @md:right-4 @md:size-9"
              onClick={() => setLightboxOpen(true)}
              type="button"
            >
              <ExpandIcon className="size-4" />
            </button>

            <button
              aria-label="Previous image"
              className="bg-background/80 hover:bg-background absolute top-1/2 left-3 inline-flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border backdrop-blur-xs"
              onClick={() => stepImage(-1)}
              type="button"
            >
              <ChevronLeftIcon className="size-4" />
            </button>
            <button
              aria-label="Next image"
              className="bg-background/80 hover:bg-background absolute top-1/2 right-3 inline-flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border backdrop-blur-xs"
              onClick={() => stepImage(1)}
              type="button"
            >
              <ChevronRightIcon className="size-4" />
            </button>
          </div>
        </div>

        {/* Right: Sticky Product Information Panel */}
        <div className="flex min-w-0 flex-col gap-6 @4xl:sticky @4xl:top-8 @4xl:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
                {PRODUCT_CONFIG.brand}
              </span>
              <a
                className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
                href="#pdp-reviews"
              >
                <StarIcon className="size-3.5 fill-amber-400 text-amber-400" />
                <span className="tabular-nums">
                  {PRODUCT_CONFIG.rating} ({PRODUCT_CONFIG.reviewCount} reviews)
                </span>
              </a>
            </div>

            <h1 className="mt-2 text-2xl font-semibold leading-[1.03] tracking-[-0.055em] text-balance @md:text-4xl @4xl:text-5xl">
              {PRODUCT_CONFIG.title}
            </h1>
            <p className="text-muted-foreground mt-2.5 text-sm leading-relaxed text-pretty">
              {PRODUCT_CONFIG.description}
            </p>

            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <span className="font-mono text-2xl font-semibold tabular-nums">
                ${unitPrice}
              </span>
              <span className="text-muted-foreground font-mono text-base line-through tabular-nums">
                ${PRODUCT_CONFIG.compareAtPrice}
              </span>
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                Save {discountPct}%
              </span>
            </div>
            <p className="text-muted-foreground mt-1 text-xs">
              Taxes included · Complimentary express shipping over $150
            </p>
          </div>

          {/* Color Selector */}
          <div className="space-y-2.5">
            <p className="text-xs font-medium">
              Finish: <span className="text-muted-foreground">{color}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {PRODUCT_CONFIG.colors.map((c) => {
                const active = color === c.name;
                return (
                  <button
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors",
                      active ? "border-foreground bg-muted/50" : "hover:bg-accent"
                    )}
                    key={c.name}
                    onClick={() => {
                      setColor(c.name);
                      setImageIndex(c.imageIndex);
                    }}
                    type="button"
                  >
                    <span
                      className="size-3.5 rounded-full border"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Edition / Size Selector + Size Guide */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium">
                Edition: <span className="text-muted-foreground">{edition}</span>
              </p>
              <button
                className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 text-muted-foreground hover:text-foreground inline-flex cursor-pointer items-center gap-1 text-xs underline underline-offset-4"
                onClick={() => setSizeGuideOpen(true)}
                type="button"
              >
                <RulerIcon className="size-3" />
                Fit & acoustic guide
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {PRODUCT_CONFIG.editions.map((ed) => {
                const active = edition === ed.label;
                return (
                  <button
                    className={cn(
                      "relative cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                      !ed.available && "cursor-not-allowed opacity-40 line-through",
                      active && ed.available
                        ? "text-background border-transparent"
                        : "hover:bg-accent"
                    )}
                    disabled={!ed.available}
                    key={ed.label}
                    onClick={() => setEdition(ed.label)}
                    type="button"
                  >
                    {active && ed.available && (
                      <motion.span
                        className="bg-foreground absolute inset-0 -z-10 rounded-xl"
                        layoutId="pdp-edition-pill"
                        transition={{ damping: 28, stiffness: 420, type: "spring" }}
                      />
                    )}
                    <span className="relative flex items-center justify-between">
                      <span>{ed.label}</span>
                      {ed.priceDelta > 0 && ed.available && (
                        <span className="font-mono opacity-75">+${ed.priceDelta}</span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Stock */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CartQuantityStepper onChange={setQty} value={qty} />
            <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
              {PRODUCT_CONFIG.stockCount} units ready to dispatch
            </span>
          </div>

          {/* Primary Purchase Controls */}
          <div className="flex flex-col gap-2.5">
            <div className="flex gap-2.5">
              <motion.button
                className={cn(
                  "inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                  addingState === "success"
                    ? "bg-emerald-600 text-white"
                    : "bg-foreground text-background hover:opacity-90"
                )}
                onClick={handlePrimaryAdd}
                type="button"
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              >
                {addingState === "loading" && <Loader2Icon className="size-4 animate-spin" />}
                {addingState === "success" && <CheckIcon className="size-4" />}
                {addingState === "idle" && `Add to Cart · $${unitPrice * qty}`}
                {addingState === "loading" && "Adding to bag…"}
                {addingState === "success" && "Added to bag"}
              </motion.button>

              <motion.button
                aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
                className="hover:bg-accent inline-flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-colors"
                onClick={() => {
                  const next = !wished;
                  setWished(next);
                  toast.success(next ? "Saved to wishlist" : "Removed from wishlist");
                }}
                type="button"
                whileTap={reduceMotion ? undefined : { scale: 0.84 }}
              >
                <HeartIcon
                  className={cn("size-4.5", wished && "fill-red-500 text-red-500")}
                />
              </motion.button>
            </div>

            <HoldButton
              className="w-full"
              confirmedLabel="Instant order placed (Demo)"
              duration={1000}
              onComplete={() =>
                toast.success(`Express order placed: ${qty}× ${PRODUCT_CONFIG.title}`)
              }
            >
              Hold to Buy Now · ${unitPrice * qty}
            </HoldButton>
          </div>

          {/* Delivery Availability Checker + Reassurance */}
          <div className="bg-muted/30 space-y-3 rounded-2xl border p-4 text-xs">
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (!pincode.trim()) return;
                setDeliveryResult(
                  `Arrives by Friday for postal code ${pincode.trim().toUpperCase()}.`
                );
              }}
            >
              <div className="relative flex-1">
                <MapPinIcon className="text-muted-foreground absolute top-1/2 left-3 size-3.5 -translate-y-1/2" />
                <input
                  className="bg-background h-9 w-full rounded-lg border pr-3 pl-8 text-xs outline-none focus:ring-2 focus:ring-ring"
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Check delivery postal code…"
                  value={pincode}
                />
              </div>
              <button
                className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 hover:bg-accent h-9 cursor-pointer rounded-lg border px-3 font-medium"
                type="submit"
              >
                Check
              </button>
            </form>
            {deliveryResult && (
              <p className="font-medium text-emerald-600 dark:text-emerald-400">
                {deliveryResult}
              </p>
            )}
            <div className="text-muted-foreground flex flex-wrap gap-x-5 gap-y-1.5 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <TruckIcon className="size-3.5" /> Free 2-day courier
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheckIcon className="size-3.5" /> 30-day studio trial & 2-year warranty
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 2. PRODUCT HIGHLIGHTS                                              */}
      {/* ================================================================== */}
      <motion.section
        className="mt-16 border-t border-dashed pt-10 @4xl:mt-20 @4xl:pt-14"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ amount: 0.12, once: true }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div className="grid gap-6 @xl:grid-cols-2 @4xl:grid-cols-4 @4xl:gap-8">
          {PRODUCT_CONFIG.highlights.map((item) => (
            <div className="min-w-0 space-y-2 border-l pl-4 @4xl:pl-5" key={item.num}>
              <span className="text-muted-foreground font-mono text-xs">{item.num}</span>
              <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ================================================================== */}
      {/* 3. PRODUCT STORY (ASYMMETRICAL EDITORIAL)                          */}
      {/* ================================================================== */}
      <motion.section
        className="mt-16 grid items-center gap-8 border-t pt-12 @4xl:mt-20 @4xl:grid-cols-12 @4xl:gap-10 @4xl:pt-16"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ amount: 0.12, once: true }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div className="overflow-hidden rounded-2xl border @4xl:col-span-7">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Kanso 04 studio lifestyle"
            className="aspect-[16/10] w-full object-cover"
            src="/hero/hero-dark.jpg"
          />
        </div>
        <div className="space-y-4 @4xl:col-span-5">
          <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
            Design Philosophy
          </p>
          <h2 className="text-2xl font-semibold tracking-tight @md:text-3xl">
            Machined to be serviced, never replaced.
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Every structural joint on the Kanso 04 is fastened with Torx hardware rather than glue.
            Earpads attach magnetically, the battery cell swaps in four minutes, and the
            bead-blasted aluminum chassis develops a quiet patina over years of studio use.
          </p>
        </div>
      </motion.section>

      {/* ================================================================== */}
      {/* 4. INTERACTIVE HOTSPOT ANATOMY                                     */}
      {/* ================================================================== */}
      <motion.section
        className="mt-16 grid items-center gap-8 border-t pt-12 @4xl:mt-20 @4xl:grid-cols-12 @4xl:gap-10 @4xl:pt-16"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ amount: 0.12, once: true }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div className="space-y-5 @4xl:col-span-5">
          <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
            Acoustic Anatomy
          </p>
          <h2 className="text-2xl font-semibold tracking-tight @md:text-3xl">
            {activeSpot.title}
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">{activeSpot.body}</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {PRODUCT_CONFIG.hotspots.map((spot, idx) => (
              <button
                className={cn(
                  "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  activeHotspot === spot.id
                    ? "bg-foreground text-background border-foreground"
                    : "hover:bg-accent"
                )}
                key={spot.id}
                onClick={() => setActiveHotspot(spot.id)}
                type="button"
              >
                0{idx + 1} · {spot.title}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-muted relative aspect-[16/10] overflow-hidden rounded-2xl border @4xl:col-span-7">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Acoustic anatomy diagram"
            className="size-full object-cover"
            src="/hero/stack-02.jpg"
          />
          {PRODUCT_CONFIG.hotspots.map((spot, idx) => {
            const active = activeHotspot === spot.id;
            return (
              <button
                aria-label={spot.title}
                className={cn(
                  "absolute grid size-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full border font-mono text-xs font-bold shadow-lg transition-transform",
                  active
                    ? "bg-foreground text-background scale-115 border-white"
                    : "bg-background/90 text-foreground hover:scale-105"
                )}
                key={spot.id}
                onClick={() => setActiveHotspot(spot.id)}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                type="button"
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </motion.section>

      {/* ================================================================== */}
      {/* 5. SPECIFICATIONS TABLE                                            */}
      {/* ================================================================== */}
      <section className="mt-16 border-t border-dashed pt-10 @4xl:mt-20 @4xl:pt-14">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">Specifications</h2>
        <dl className="divide-y rounded-2xl border px-4 @md:px-6">
          {PRODUCT_CONFIG.specs.map((row) => (
            <div className="grid gap-1 py-4 text-sm @xl:grid-cols-3" key={row.label}>
              <dt className="text-muted-foreground font-medium">{row.label}</dt>
              <dd className="@xl:col-span-2">{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ================================================================== */}
      {/* 6. FREQUENTLY BOUGHT TOGETHER                                      */}
      {/* ================================================================== */}
      <section className="mt-16 rounded-2xl border p-5 @md:p-8 @4xl:mt-20">
        <div className="flex flex-col justify-between gap-4 @2xl:flex-row @2xl:items-center">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Frequently bought together</h2>
            <p className="text-muted-foreground text-xs">
              Bundle all three studio pieces and save $40 automatically.
            </p>
          </div>
          <button
            className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 bg-foreground text-background inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-xl px-5 text-xs font-semibold transition-opacity hover:opacity-85 @2xl:w-auto"
            onClick={() => {
              BUNDLE_ITEMS.forEach((b) =>
                addToBag({ id: b.id, image: b.image, price: b.price, title: b.title, variant: "Studio" })
              );
              setBagOpen(true);
              toast.success("Studio bundle added to bag");
            }}
            type="button"
          >
            Add bundle · $450 (Save $40)
          </button>
        </div>
        <div className="mt-6 grid gap-4 @2xl:grid-cols-3">
          {BUNDLE_ITEMS.map((item) => (
            <div className="flex items-center gap-3 rounded-xl border p-3" key={item.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={item.title} className="size-14 rounded-lg object-cover" src={item.image} />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{item.title}</p>
                <p className="text-muted-foreground font-mono text-xs">${item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================== */}
      {/* 7. RELATED PRODUCTS                                                */}
      {/* ================================================================== */}
      <section className="mt-16 border-t border-dashed pt-10 @4xl:mt-20 @4xl:pt-14">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">Pair with</h2>
        <div className="grid gap-6 @2xl:grid-cols-2 @4xl:grid-cols-3">
          {RELATED.map((item) => (
            <ProductSwatchCard
              badge={item.badge}
              className="max-w-none"
              colors={item.colors}
              compareAtPrice={item.compareAtPrice}
              image={item.image}
              key={item.id}
              onQuickAdd={(c, s) => {
                addToBag({
                  id: item.id,
                  image: item.image,
                  price: item.price,
                  title: item.title,
                  variant: `${c}${s ? ` · ${s}` : ""}`,
                });
                toast.success(`Added ${item.title}`);
              }}
              price={item.price}
              secondaryImage={item.secondaryImage}
              subtitle={item.subtitle}
              title={item.title}
            />
          ))}
        </div>
      </section>

      {/* ================================================================== */}
      {/* 8. CUSTOMER REVIEWS                                                */}
      {/* ================================================================== */}
      <section className="mt-16 scroll-mt-12 border-t pt-12 @4xl:mt-20 @4xl:pt-14" id="pdp-reviews">
        <div className="grid gap-8 @4xl:grid-cols-12 @4xl:gap-10">
          <div className="space-y-4 @4xl:col-span-4">
            <h2 className="text-2xl font-semibold tracking-tight">Customer reviews</h2>
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-semibold tabular-nums">{PRODUCT_CONFIG.rating}</span>
              <span className="text-muted-foreground text-sm">
                out of 5 · {reviews.length + 181} ratings
              </span>
            </div>

            {/* Rating Breakdown Bars */}
            <div className="space-y-1.5 pt-2 text-xs">
              {[
                { pct: 86, stars: 5 },
                { pct: 11, stars: 4 },
                { pct: 3, stars: 3 },
              ].map((row) => (
                <div className="flex items-center gap-2" key={row.stars}>
                  <span className="w-8 font-mono">{row.stars} ★</span>
                  <div className="bg-muted h-1.5 flex-1 overflow-hidden rounded-full">
                    <div className="bg-foreground h-full" style={{ width: `${row.pct}%` }} />
                  </div>
                  <span className="text-muted-foreground w-8 text-right font-mono">{row.pct}%</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "5", label: "5 ★" },
                  { id: "4", label: "4 ★" },
                  { id: "photos", label: "With Photos" },
                ] as const
              ).map((f) => (
                <button
                  className={cn(
                    "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium",
                    reviewFilter === f.id && "bg-foreground text-background border-foreground"
                  )}
                  key={f.id}
                  onClick={() => setReviewFilter(f.id)}
                  type="button"
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <select
                aria-label="Sort reviews"
                className="bg-background h-9 rounded-lg border px-2.5 text-xs outline-none"
                onChange={(e) => setReviewSort(e.target.value as "recent" | "rating")}
                value={reviewSort}
              >
                <option value="recent">Most Recent</option>
                <option value="rating">Highest Rated</option>
              </select>
              <button
                className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 hover:bg-accent h-9 cursor-pointer rounded-lg border px-3.5 text-xs font-medium"
                onClick={() => setWriteOpen((v) => !v)}
                type="button"
              >
                Write a review
              </button>
            </div>

            {writeOpen && (
              <form
                className="bg-card space-y-2.5 rounded-xl border p-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!draftReview.author || !draftReview.body) return;
                  setReviews((prev) => [
                    {
                      author: draftReview.author,
                      body: draftReview.body,
                      date: "2026-12-24",
                      id: `rev-${prev.length + 1}`,
                      rating: draftReview.rating,
                      title: draftReview.title || "Verified Review",
                      verified: true,
                    },
                    ...prev,
                  ]);
                  setDraftReview({ author: "", body: "", rating: 5, title: "" });
                  setWriteOpen(false);
                  toast.success("Review published");
                }}
              >
                <input
                  className="bg-background w-full rounded-lg border px-3 py-2 text-xs"
                  onChange={(e) => setDraftReview((d) => ({ ...d, author: e.target.value }))}
                  placeholder="Your name"
                  required
                  value={draftReview.author}
                />
                <input
                  className="bg-background w-full rounded-lg border px-3 py-2 text-xs"
                  onChange={(e) => setDraftReview((d) => ({ ...d, title: e.target.value }))}
                  placeholder="Review headline"
                  value={draftReview.title}
                />
                <textarea
                  className="bg-background w-full rounded-lg border px-3 py-2 text-xs"
                  onChange={(e) => setDraftReview((d) => ({ ...d, body: e.target.value }))}
                  placeholder="Share your experience…"
                  required
                  rows={3}
                  value={draftReview.body}
                />
                <button
                  className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 bg-foreground text-background h-9 w-full cursor-pointer rounded-lg text-xs font-medium"
                  type="submit"
                >
                  Submit review
                </button>
              </form>
            )}
          </div>

          <div className="space-y-4 @4xl:col-span-8">
            {filteredReviews.map((rev) => (
              <div className="rounded-2xl border p-5" key={rev.id}>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{rev.title}</span>
                    <span className="text-xs text-amber-500">{"★".repeat(rev.rating)}</span>
                  </div>
                  <span className="text-muted-foreground font-mono text-[11px]">{rev.date}</span>
                </div>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{rev.body}</p>
                {rev.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    alt="Customer upload"
                    className="mt-3 size-16 rounded-lg border object-cover"
                    src={rev.photo}
                  />
                )}
                <p className="text-muted-foreground mt-3 text-xs">
                  {rev.author} {rev.verified && "· Verified Purchase"}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 9. FAQ ACCORDION                                                   */}
      {/* ================================================================== */}
      <section className="mt-16 border-t border-dashed pt-10 @4xl:mt-20 @4xl:pt-14">
        <div className="grid gap-8 @4xl:grid-cols-12">
          <div className="@4xl:col-span-4">
            <h2 className="text-2xl font-semibold tracking-tight">Common questions</h2>
            <p className="text-muted-foreground mt-2 text-sm">
              Materials, warranty coverage, shipping, and care.
            </p>
          </div>
          <div className="@4xl:col-span-8">
            <FoldAccordion
              className="max-w-none"
              defaultOpen="warranty"
              items={[
                {
                  content:
                    "Every Kanso 04 includes a 2-year hardware warranty and replaceable earpads, headbands, and battery modules.",
                  id: "warranty",
                  title: "Warranty & Repairability",
                },
                {
                  content:
                    "Orders dispatch within 24 hours with complimentary 2-day express courier above $150 and 30-day prepaid returns.",
                  id: "shipping",
                  title: "Shipping & 30-Day Studio Trial",
                },
                {
                  content:
                    "Wipe the bead-blasted aluminum chassis with a dry microfiber cloth. Condition lambskin cushions every 3 months.",
                  id: "care",
                  title: "Materials & Care",
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* STICKY MOBILE PURCHASE BAR                                         */}
      {/* ================================================================== */}
      <div className="bg-background/95 sticky inset-x-0 bottom-0 z-30 mt-8 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 backdrop-blur-md @3xl:hidden">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium">{PRODUCT_CONFIG.title}</p>
          <p className="font-mono text-sm font-semibold tabular-nums">${unitPrice * qty}</p>
        </div>
        <button
          className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 bg-foreground text-background h-10 shrink-0 cursor-pointer rounded-xl px-5 text-xs font-semibold"
          onClick={handlePrimaryAdd}
          type="button"
        >
          Add to Cart
        </button>
      </div>

      {/* ================================================================== */}
      {/* FULLSCREEN LIGHTBOX                                                */}
      {/* ================================================================== */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
          >
            <button
              aria-label="Close fullscreen gallery"
              className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 absolute top-5 right-5 inline-flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white"
              onClick={() => setLightboxOpen(false)}
              type="button"
            >
              <XIcon className="size-5" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={PRODUCT_CONFIG.gallery[imageIndex].alt}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain"
              src={PRODUCT_CONFIG.gallery[imageIndex].src}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================================================================== */}
      {/* SIZE & FIT GUIDE MODAL                                             */}
      {/* ================================================================== */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
            exit={{ opacity: 0 }}
            onClick={() => setSizeGuideOpen(false)}
          >
            <motion.div
              animate={{ opacity: 1, scale: 1 }}
              className="bg-background w-full max-w-md rounded-2xl border p-6 shadow-[0_2px_4px_#0001,0_24px_44px_-14px_#12182652]"
              exit={{ opacity: 0, scale: 0.96 }}
              initial={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-semibold">Fit & Acoustic Guide</h3>
                <button
                  aria-label="Close guide"
                  className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 cursor-pointer"
                  onClick={() => setSizeGuideOpen(false)}
                  type="button"
                >
                  <XIcon className="size-4" />
                </button>
              </div>
              <div className="mt-4 space-y-2 text-xs leading-relaxed">
                <p>
                  <strong>Ear Cup Inner Aperture:</strong> 64 × 44 mm oval memory foam.
                </p>
                <p>
                  <strong>Headband Adjustment:</strong> 12 micro-detents covering 52–63 cm head
                  circumference.
                </p>
                <p>
                  <strong>Edition Difference:</strong> Balanced Pro adds a 4.4mm Pentaconn
                  braided studio cable and low-latency USB-C DAC tuning.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================================================================== */}
      {/* SLIDE-OUT CART DRAWER (SIMULATED CHECKOUT)                         */}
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
              aria-label="Shopping bag"
              className="bg-background flex h-full w-full flex-col border-l p-4 shadow-[0_2px_4px_#0001,0_24px_44px_-14px_#12182652] sm:max-w-md sm:p-6"
              exit={{ x: "100%" }}
              initial={{ x: "100%" }}
              onClick={(e) => e.stopPropagation()}
              transition={{ damping: 30, stiffness: 320, type: "spring" }}
            >
              <div className="flex items-center justify-between border-b pb-4">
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
                <ShippingProgressBar subtotal={bagSubtotal} threshold={150} />
              </div>

              <div className="mt-4 flex-1 divide-y overflow-y-auto">
                {bag.length === 0 ? (
                  <p className="text-muted-foreground py-12 text-center text-sm">
                    Your bag is empty.
                  </p>
                ) : (
                  bag.map((item) => (
                    <div className="flex items-center gap-3 py-4" key={`${item.id}-${item.variant}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        alt={item.title}
                        className="size-16 rounded-xl border object-cover"
                        src={item.image}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{item.title}</p>
                        <p className="text-muted-foreground text-xs">{item.variant}</p>
                        <p className="font-mono text-xs">${item.price}</p>
                      </div>
                      <CartQuantityStepper
                        onChange={(next) =>
                          setBag((prev) =>
                            prev.map((x) =>
                              x.id === item.id && x.variant === item.variant
                                ? { ...x, qty: next }
                                : x
                            )
                          )
                        }
                        onRemove={() =>
                          setBag((prev) =>
                            prev.filter((x) => !(x.id === item.id && x.variant === item.variant))
                          )
                        }
                        value={item.qty}
                      />
                    </div>
                  ))
                )}
              </div>

              {bag.length > 0 && (
                <div className="space-y-4 border-t pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted-foreground text-sm">Subtotal (Simulated)</span>
                    <div className="flex items-baseline gap-0.5 font-mono text-xl font-semibold">
                      <span>$</span>
                      <Odometer value={bagSubtotal} />
                    </div>
                  </div>
                  <SlideToConfirm
                    label={`Slide to place demo order · $${bagSubtotal}`}
                    onConfirm={() => {
                      toast.success("Simulated order confirmed");
                      setBag([]);
                      setBagOpen(false);
                    }}
                    successLabel="Order confirmed"
                  />
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
