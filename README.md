# Flick UI

Pre-styled, animated React components you copy into your project. A shadcn-style registry built with Next.js, Tailwind CSS and [Motion](https://motion.dev). Each component is one file you own and can edit.

Design: Blueprint palette (deep navy, one blue accent), DM Sans + Geist Mono, spring physics.

## Components (59)

- **Photography (no dependencies):** flipbook-scrub, aperture-reveal, focus-pull, photo-orbit, deal-spread, day-scrub, darkroom-develop
- **Anime (anime.js):** mosaic-reveal, morph-mask, ripple-grid, image-trail, pin-board, filter-gallery
- **Effects:** split-text, blur-text, shiny-text, scroll-float, scroll-reveal, star-border, glare-hover, click-spark, bounce-cards, card-swap, flowing-menu, tilted-card, magnet-lines
- **Controls:** slide-to-confirm, knob, ruler-picker, directional-button, key-cap, hold-button, elastic-tabs, date-strip, pull-cord, rubber-slider, combination-lock
- **Surfaces:** dynamic-island, morph-dialog, radial-menu, peel-card, notification-stack, tear-ticket, fold-accordion, scratch-card
- **Data and media:** odometer, avatar-fan, loupe, split-flap, gauge, liquid-level
- **Motion:** swipe-deck, scroll-velocity-text, reorder-list, hourglass, slot-reel
- **Next.js kit:** toast, page-transition, scroll-progress

## Blocks (27)

Page sections built from the components. Installing a block also installs every component it uses.

- **Anime (anime.js):** anime-hero, scroll-collage, path-journey
- **Creative:** hover-reveal-list, accordion-slider, horizontal-rail, zoom-parallax, ring-gallery, photo-table, compare-slider, journey-path, text-mask-hero
- **Editorial:** editorial-hero, scroll-story, bento-gallery, stack-cards, stats-band, pack-picker
- **Cinematic:** scroll-3d-tour (WebGL, needs `three` and `@react-three/fiber`), shipment-tracker
- **Sections:** hero-island, pricing-peel, ops-dashboard, event-booking, vault-unlock, faq-fold, checkout-card

Scroll-pinned blocks read an optional `--flick-sticky-top` CSS variable if you have a sticky header.

## Performance

The Photography components use no animation library. They animate only `transform` and `opacity`, update the DOM directly in pointer handlers (no React re-renders while you move), throttle work with `requestAnimationFrame`, pause when off-screen and respect reduced motion. In Chrome they run at the same frame rate as an idle page with no long tasks.

## Photos

The demo photos in `public/demo` are from Unsplash (free to use, including commercially). See `public/demo/CREDITS.md`. Blocks take photos through props and fall back to a gradient when none is given.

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
