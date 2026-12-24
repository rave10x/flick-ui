"use client";

import { useCart } from "./cart-context";
import { Container, Logo } from "./fx";
import { NAV, SITE } from "./site";

export function Footer() {
  const { setDrawerOpen } = useCart();

  return (
    <footer className="border-t border-border bg-surface/60 py-12">
      <Container className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {SITE.tagline}. Dispatched in static-shielded trays from Berlin &amp; Austin.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 text-sm">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Sections</p>
          {NAV.map((item) => (
            <a className="w-fit text-foreground/85 transition-colors hover:text-foreground" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-2.5 text-sm">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Lab support</p>
          <a className="w-fit font-mono text-foreground hover:underline" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          <button
            className="w-fit cursor-pointer text-left text-spark-text font-medium hover:underline"
            onClick={() => setDrawerOpen(true)}
            type="button"
          >
            Review bench order
          </button>
          <p className="pt-2 font-mono text-xs text-muted-foreground">© 2026 Trace Hardware</p>
        </div>
      </Container>
    </footer>
  );
}
