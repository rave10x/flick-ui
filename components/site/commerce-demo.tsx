"use client";

import { useState } from "react";
import { CartQuantityStepper } from "@/registry/flick/cart-quantity-stepper";
import { CommerceStoryStrip } from "@/registry/flick/commerce-story-strip";
import { ProductSwatchCard } from "@/registry/flick/product-swatch-card";
import { ShippingProgressBar } from "@/registry/flick/shipping-progress-bar";

function tee(fabric: string, ink: string, paper: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>
      <linearGradient id="fold" x2="1" y2=".18">
        <stop stop-opacity=".28"/><stop offset=".22" stop-color="#fff" stop-opacity=".09"/>
        <stop offset=".49" stop-opacity="0"/><stop offset=".78" stop-opacity=".05"/>
        <stop offset="1" stop-opacity=".28"/>
      </linearGradient>
      <path id="cut" d="M154 49Q200 72 246 49L316 81L373 172L312 208L290 173L294 348Q200 362 106 348L110 173L88 208L27 172L84 81Z"/>
    </defs>
    <rect width="400" height="400" fill="${paper}"/>
    <g transform="rotate(-7 200 200)">
      <use href="#cut" y="9" opacity=".13"/>
      <use href="#cut" fill="${fabric}"/><use href="#cut" fill="url(#fold)"/>
      <path d="M157 52Q200 114 243 52" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="10"/>
      <path d="M154 49Q200 73 246 49Q200 112 154 49" fill="#000" opacity=".35"/>
      <path d="M109 174L87 87M291 174L313 87M105 338Q200 351 295 338M33 164L94 199M367 164L306 199" stroke="#000" stroke-opacity=".24" fill="none"/>
      <g fill="${ink}" text-anchor="middle" font-family="sans-serif">
        <text x="200" y="159" font-size="36" font-weight="900" letter-spacing="-2">Flick®</text>
        ${Array.from({length:10},(_,i)=>`<ellipse cx="200" cy="218" rx="55" ry="18" fill="none" stroke="${ink}" stroke-width="2" transform="rotate(${i*18} 200 218)"/>`).join("")}
      </g>
    </g>
  </svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

const editions = [
  {name: "Graphite", hex: "#303135", image: tee("#303135", "#e1fd78", "#dddfdb")},
  {name: "Bone", hex: "#ede5d4", image: tee("#ede5d4", "#bd3d18", "#cfc8bd")},
  {name: "Cobalt", hex: "#2255ca", image: tee("#2255ca", "#f4f6ff", "#dbe6f6")},
  {name: "Clay", hex: "#b23a23", image: tee("#b23a23", "#fff4de", "#efd6c2")},
  {name: "Pine", hex: "#225949", image: tee("#225949", "#f5edb8", "#d3dfcf")},
];
const price = 48;

export function StoreDemo({ stories = false }: { stories?: boolean }) {
  const [picked, setPicked] = useState(editions[0]);
  if (stories) {
    return (
      <div className="bg-card w-full max-w-lg overflow-hidden rounded-3xl border shadow-lg">
        <div className="grid grid-cols-2 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="w-full" src={picked.image} alt={picked.name + " studio tee"} />
          <div className="px-5" aria-live="polite">
            <p className="text-muted-foreground text-sm">Studio Tee</p>
            <p className="font-heading text-2xl font-semibold tracking-tight">{picked.name}</p>
          </div>
        </div>
        <CommerceStoryStrip
          className="justify-start sm:justify-center"
          items={editions.map(({name, image}, i) => ({id: name, label: name, image, live: i === 0}))}
          onSelect={item => setPicked(editions.find(edition => edition.name === item.id) ?? editions[0])}
        />
      </div>
    );
  }
  return <ProductSwatchCard title="Studio Tee" subtitle="Heavyweight cotton with a screen-printed orbit." colors={editions.slice(0,3)} image={editions[0].image} price={price} />;
}

export function CartDemo({ shipping = false }: { shipping?: boolean }) {
  const [quantity, setQuantity] = useState(2);
  const subtotal = quantity * price;
  return (
    <div className="bg-card w-full max-w-sm rounded-3xl border p-4 shadow-lg">
      <div className="flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={editions[2].image} className="size-24 rounded-xl" />
        <div>
          <p className="font-semibold tracking-tight">Studio Tee</p>
          <p className="text-muted-foreground mb-2 text-xs">Cobalt · M · ${price}</p>
          <CartQuantityStepper value={quantity} onChange={setQuantity} />
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t pt-4 text-sm">
        <span>Subtotal</span>
        <strong aria-live="polite" className="font-mono">${subtotal}.00</strong>
      </div>
      {shipping && <ShippingProgressBar className="mt-4 bg-muted/50 shadow-none" subtotal={subtotal} threshold={150} />}
    </div>
  );
}
