"use client";

import { useState } from "react";

import { CartQuantityStepper } from "@/registry/flick/cart-quantity-stepper";
import { Odometer } from "@/registry/flick/odometer";
import { ShippingProgressBar } from "@/registry/flick/shipping-progress-bar";
import { SlideToConfirm } from "@/registry/flick/slide-to-confirm";
import { toast } from "@/registry/flick/toast";

interface BagItem {
  id: string;
  image: string;
  price: number;
  qty: number;
  title: string;
  variant: string;
}

// Local product studies keep the demo self-contained. Replace with your catalog URLs.
const artwork = {
  headphones: ['#555e6c', '<path d="M23 60V44a27 27 0 1 1 54 0v16" fill="none" stroke="url(#metal)" stroke-width="8"/><path d="M23 54V44a27 27 0 0 1 54 0v10" fill="none" stroke="#20232b" stroke-width="4"/><g transform="rotate(-10 29 66)"><rect x="17" y="49" width="17" height="34" rx="8"/><rect x="26" y="47" width="13" height="38" rx="6" fill="#23242a"/><path d="M22 58v9" stroke="#ff753d" stroke-width="1.4"/></g><g transform="rotate(10 71 66)"><rect x="66" y="49" width="17" height="34" rx="8"/><rect x="61" y="47" width="13" height="38" rx="6" fill="#23242a"/><circle cx="78" cy="62" r="3" fill="url(#metal)"/></g>'],
  wallet: ['#844023', '<rect x="16" y="28" width="68" height="45" rx="5"/><path d="M16 40L84 54V68Q84 73 78 73H21Q16 73 16 67Z"/><path d="M19 31V70H81V31Z" stroke="#ffdda6" stroke-dasharray="1 1" fill="none"/>'],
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

const INITIAL_ITEMS: BagItem[] = [
  {
    id: "kanso-anc",
    image: productArt("headphones"),
    price: 115,
    qty: 1,
    title: "Kanso Studio ANC Headphones",
    variant: "Obsidian · One Size",
  },
  {
    id: "card-wallet",
    image: productArt("wallet"),
    price: 75,
    qty: 1,
    title: "Bridle Slim Card Wallet",
    variant: "Chestnut · Standard",
  },
];

export default function CommerceCartDrawer() {
  const [items, setItems] = useState<BagItem[]>(INITIAL_ITEMS);
  const [promo, setPromo] = useState("");
  const [discountPct, setDiscountPct] = useState(0);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = Math.round((subtotal * discountPct) / 100);
  const total = Math.max(0, subtotal - discount);

  return (
    <div className="@container bg-card mx-auto w-full max-w-md space-y-5 rounded-[26px] border p-5 shadow-[0_18px_54px_-20px_#1825403d] @md:p-5">
      <div className="flex items-center justify-between border-b pb-3">
        <h3 className="text-base font-semibold tracking-tight">Shopping Bag</h3>
        <span className="text-muted-foreground font-mono text-xs tabular-nums">
          {items.reduce((s, i) => s + i.qty, 0)} items
        </span>
      </div>

      <ShippingProgressBar subtotal={total} threshold={150} />

      <div className="divide-y">
        {items.map((item) => (
          <div className="flex items-center gap-3 py-3.5" key={item.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={item.title}
              className="size-16 shrink-0 rounded-xl border object-cover"
              src={item.image}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{item.title}</p>
              <p className="text-muted-foreground text-xs">{item.variant}</p>
              <p className="mt-0.5 font-mono text-xs tabular-nums">${item.price}</p>
            </div>
            <CartQuantityStepper
              min={1}
              onChange={(nextQty) =>
                setItems((prev) =>
                  prev.map((x) => (x.id === item.id ? { ...x, qty: nextQty } : x))
                )
              }
              onRemove={() =>
                setItems((prev) => prev.filter((x) => x.id !== item.id))
              }
              value={item.qty}
            />
          </div>
        ))}
      </div>

      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (promo.trim().toUpperCase() === "ATELIER15") {
            setDiscountPct(15);
            toast.success("15% studio discount applied");
          } else {
            toast.error("Try code ATELIER15");
          }
        }}
      >
        <input
          className="bg-background h-11 min-w-0 flex-1 rounded-lg border px-3 text-xs outline-none focus:ring-2 focus:ring-ring"
          onChange={(e) => setPromo(e.target.value)}
          placeholder="Promo code (ATELIER15)"
          value={promo}
        />
        <button
          className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 hover:bg-accent h-11 shrink-0 cursor-pointer rounded-lg border px-3 text-xs font-medium"
          type="submit"
        >
          Apply
        </button>
      </form>

      <div className="flex items-baseline justify-between border-t pt-3">
        <span className="text-muted-foreground text-sm">Order total</span>
        <div className="flex items-baseline gap-0.5 font-mono text-xl font-semibold">
          <span>$</span>
          <Odometer value={total} />
        </div>
      </div>

      <SlideToConfirm
        label={`Slide to pay $${total}`}
        onConfirm={() => toast.success("Order confirmed")}
        successLabel="Order placed"
      />
    </div>
  );
}
