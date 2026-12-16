# Flick UI

Pre-styled, animated React components, blocks, and templates you copy into your project. Built for Next.js, Tailwind CSS, and [Motion](https://motion.dev) — and officially listed in the [shadcn/ui Registry Directory](https://ui.shadcn.com/docs/directory) as `@flick`.

Each component is a single file you own and can edit.

- **Site:** https://flick-ui.vercel.app
- **Design:** Blueprint palette (deep navy, one blue accent), DM Sans + Geist Mono, spring physics.

## Installation (via shadcn CLI)

Because `@flick` is included in the official `shadcn/ui` registry directory, users can install any component, block, or template directly with the `@flick` namespace — no `components.json` setup required:

```bash
npx shadcn@latest add @flick/slide-to-confirm
```

Install multiple items at once:

```bash
npx shadcn@latest add @flick/slide-to-confirm @flick/knob @flick/dynamic-island
```

Other package managers:

```bash
# pnpm
pnpm dlx shadcn@latest add @flick/slide-to-confirm

# bun
bunx --bun shadcn@latest add @flick/slide-to-confirm

# yarn
yarn dlx shadcn@latest add @flick/slide-to-confirm
```

### Browse & Inspect from the CLI

```bash
# Search all 166 items in @flick
npx shadcn@latest search @flick

# Preview files and dependencies before installing
npx shadcn@latest view @flick/slide-to-confirm
```

### Optional: Configure in `components.json` or Use Direct URLs

If you prefer pinning the registry URL in your project's `components.json`:

```json
{
  "registries": {
    "@flick": "https://flick-ui.vercel.app/r/{name}.json"
  }
}
```

Or install directly by URL:

```bash
npx shadcn@latest add https://flick-ui.vercel.app/r/slide-to-confirm.json
```

> Make sure your project already has `shadcn/ui` initialized (`npx shadcn@latest init`). Installing a block or component automatically installs its required dependencies (such as `motion`, `lucide-react`, or `animejs`) and any nested `@flick` components it uses.

## What's Inside (166 items)

### Components (76)

- **Photography (no dependencies):** flipbook-scrub, aperture-reveal, focus-pull, photo-orbit, deal-spread, day-scrub, darkroom-develop
- **Anime (anime.js):** mosaic-reveal, morph-mask, ripple-grid, image-trail, pin-board, filter-gallery
- **Effects:** split-text, blur-text, shiny-text, scroll-float, scroll-reveal, star-border, glare-hover, click-spark, bounce-cards, card-swap, flowing-menu, tilted-card, magnet-lines, lamp-hero, flik-shutter, container-scroll
- **Controls:** slide-to-confirm, knob, ruler-picker, directional-button, key-cap, hold-button, elastic-tabs, date-strip, pull-cord, rubber-slider, combination-lock, flik-slider
- **Surfaces:** dynamic-island, morph-dialog, radial-menu, peel-card, notification-stack, tear-ticket, fold-accordion, scratch-card, foil-testimonial, layer-stack, sheen-card, flik-stack, flik-dock, flik-cards, fluid-notch
- **Data & media:** odometer, avatar-fan, loupe, split-flap, gauge, liquid-level, flik-waveform
- **Motion:** swipe-deck, scroll-velocity-text, reorder-list, hourglass, slot-reel, morph-status, glyph-lottery, orbital-type, flik-rolodex
- **Next.js kit:** toast, page-transition, scroll-progress, flik-404

### Blocks & Templates (90)

Page sections and full-page templates built from the components. Installing a block also installs every component it uses.

- **Blocks (85):** Interactive mockups (`phone-mockup`, `browser-mockup`, `terminal-mockup`, `music-player-mockup`, `kanban-mockup`, etc.), editorial & marketing sections (`hero-island`, `pricing-peel`, `editorial-hero`, `bento-gallery`, `stack-cards`, `checkout-card`, etc.), creative posters & tactile toys (`torn-paper-reveal`, `wedding-invitation`, `scratch-ticket`, `pull-chain-lamp`, etc.), anime sections (`anime-hero`, `scroll-collage`, `path-journey`), and WebGL (`scroll-3d-tour`, needs `three` and `@react-three/fiber`).
- **Templates (5):** `fathom-template`, `tidemark-template`, `folio-template`, `joist-template`, `kern-template`

Scroll-pinned blocks read an optional `--flick-sticky-top` CSS variable if you have a sticky header.

## Performance

The Photography components use no animation library. They animate only `transform` and `opacity`, update the DOM directly in pointer handlers (no React re-renders while you move), throttle work with `requestAnimationFrame`, pause when off-screen and respect reduced motion. In Chrome they run at the same frame rate as an idle page with no long tasks.

## Photos

The demo photos in `public/demo` are from Unsplash (free to use, including commercially). See `public/demo/CREDITS.md`. Blocks take photos through props and fall back to a gradient when none is given.

## Local Development

### Run the docs site

```bash
pnpm install
pnpm dev -p 3001
```

### Build and test the local registry

```bash
pnpm registry:build
npx shadcn@latest add http://localhost:3001/r/slide-to-confirm.json
```

When you deploy the site, set `NEXT_PUBLIC_REGISTRY_URL` to your domain so the install commands on the site point to it.

### Add a component

1. Create `registry/flick/<name>.tsx`: self-contained, `"use client"`, honour reduced motion where it moves a lot.
2. Add an entry to `registry.json` and `registry/meta.json`.
3. Add a demo and usage snippet in `components/site/demos.tsx`.
4. Run `pnpm registry:build`.
