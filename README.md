# Flick UI

Pre-styled, animated React components you copy into your project. A shadcn-style registry built with Next.js, Tailwind CSS and [Motion](https://motion.dev). Each component is one file you own and can edit.

Design: Blueprint palette (deep navy, one blue accent), DM Sans + Geist Mono, spring physics.

## Components (33)

- **Controls:** slide-to-confirm, knob, ruler-picker, directional-button, key-cap, hold-button, elastic-tabs, date-strip, pull-cord, rubber-slider, combination-lock
- **Surfaces:** dynamic-island, morph-dialog, radial-menu, peel-card, notification-stack, tear-ticket, fold-accordion, scratch-card
- **Data and media:** odometer, avatar-fan, loupe, split-flap, gauge, liquid-level
- **Motion:** swipe-deck, scroll-velocity-text, reorder-list, hourglass, slot-reel
- **Next.js kit:** toast, page-transition, scroll-progress

## Blocks (7)

Page sections built from the components. Installing a block also installs every component it uses.

hero-island, pricing-peel, ops-dashboard, event-booking, vault-unlock, faq-fold, checkout-card

## Run the docs site

```bash
pnpm install
pnpm dev -p 3001
```

## Use a component in another project

```bash
pnpm registry:build
npx shadcn@latest add http://localhost:3001/r/slide-to-confirm.json
```

When you deploy the site, set `NEXT_PUBLIC_REGISTRY_URL` to your domain so the install commands on the site point to it.

## Add a component

1. Create `registry/flick/<name>.tsx`: self-contained, `"use client"`, honour reduced motion where it moves a lot.
2. Add an entry to `registry.json` and `registry/meta.json`.
3. Add a demo and usage snippet in `components/site/demos.tsx`.
4. Run `pnpm registry:build`.
