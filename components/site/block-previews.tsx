import type { ComponentType } from "react";

import CheckoutCard from "@/registry/blocks/checkout-card";
import EventBooking from "@/registry/blocks/event-booking";
import FaqFold from "@/registry/blocks/faq-fold";
import HeroIsland from "@/registry/blocks/hero-island";
import OpsDashboard from "@/registry/blocks/ops-dashboard";
import PricingPeel from "@/registry/blocks/pricing-peel";
import VaultUnlock from "@/registry/blocks/vault-unlock";

export const blockPreviews: Record<string, ComponentType> = {
  "checkout-card": CheckoutCard,
  "event-booking": EventBooking,
  "faq-fold": FaqFold,
  "hero-island": HeroIsland,
  "ops-dashboard": OpsDashboard,
  "pricing-peel": PricingPeel,
  "vault-unlock": VaultUnlock,
};
