# Flick UI

A personal library of animated micro-interactions. shadcn-style registry: copy any component into your project and own the code.

Built with Next.js, Tailwind CSS and [Motion](https://motion.dev).

## Run the docs site

```bash
pnpm install
pnpm dev -p 3001
```

## Use a component in another project

Build the registry, serve it, then add a component by URL:

```bash
pnpm registry:build
npx shadcn@latest add http://localhost:3001/r/magnetic-button.json
```

Once the site is deployed, replace the host with your own URL.

## Add a component

1. Create `registry/flick/<name>.tsx` (self-contained, `"use client"`, respect `useReducedMotion`).
2. Add an entry to `registry.json` and a demo to `app/page.tsx`.
3. Run `pnpm registry:build`.

## Components

Buttons and toggles: magnetic-button, ripple-button, animated-switch, like-button, copy-button.
Inputs and forms: floating-input, animated-checkbox, otp-input.
Cards and hover: tilt-card, spotlight-card, animated-tabs.
Feedback and loaders: animated-counter, shimmer-skeleton, stateful-button.
