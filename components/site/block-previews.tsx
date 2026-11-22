import type { ComponentType } from "react";

import BentoGallery from "@/registry/blocks/bento-gallery";
import CheckoutCard from "@/registry/blocks/checkout-card";
import EditorialHero from "@/registry/blocks/editorial-hero";
import EventBooking from "@/registry/blocks/event-booking";
import FaqFold from "@/registry/blocks/faq-fold";
import HeroIsland from "@/registry/blocks/hero-island";
import OpsDashboard from "@/registry/blocks/ops-dashboard";
import PackPicker from "@/registry/blocks/pack-picker";
import PricingPeel from "@/registry/blocks/pricing-peel";
import Scroll3dTour from "@/registry/blocks/scroll-3d-tour";
import ScrollStory from "@/registry/blocks/scroll-story";
import ShipmentTracker from "@/registry/blocks/shipment-tracker";
import StackCards from "@/registry/blocks/stack-cards";
import StatsBand from "@/registry/blocks/stats-band";
import VaultUnlock from "@/registry/blocks/vault-unlock";

const IMG = (name: string) => `/demo/${name}.webp`;

const EditorialHeroDemo = () => <EditorialHero image={IMG("hero")} />;

const ScrollStoryDemo = () => (
  <ScrollStory
    steps={[
      { image: IMG("pond"), text: "The seed grows in still, shallow ponds, where the plant flowers and fruits above the water.", title: "Grown in still water" },
      { image: IMG("story-1"), text: "Seeds are gathered from the pond bed by hand once the fruit has ripened and dropped.", title: "Gathered from the pond" },
      { image: IMG("story-3"), text: "Dried seeds are heated until the hard shell cracks and the kernel puffs into a light, white nut.", title: "Roasted and popped" },
      { image: IMG("story-4"), text: "Popped makhana is kept dry and packed in 250 g, 500 g and 1 kg pouches.", title: "Packed to ship" },
    ]}
  />
);

const BentoDemo = () => (
  <BentoGallery
    tiles={[
      { image: IMG("story-3"), size: "big", text: "Light and crunchy, from the pouch", title: "As a snack" },
      { image: IMG("recipe-2"), size: "small", text: "Low heat, ghee, a pinch of salt", title: "Roasted with ghee" },
      { image: IMG("recipe-1"), size: "tall", text: "Roast, then simmer in milk", title: "Kheer" },
      { image: IMG("recipe-3"), size: "small", text: "Toss with roasted nuts and seeds", title: "Trail mix" },
      { image: IMG("gifting"), size: "wide", text: "Ask us about gift orders", title: "Gifting" },
    ]}
  />
);

const StackDemo = () => (
  <StackCards
    cards={[
      { image: IMG("story-2"), text: "Every pouch is sealed dry, so the crunch is still there when it reaches you.", title: "Sealed for crunch" },
      { image: IMG("pod-1"), text: "Pick 250 g, 500 g or 1 kg. Each size has its own price and stock.", title: "Three pack sizes" },
      { image: IMG("recipe-2"), text: "Order on WhatsApp or pay on delivery. We confirm every order personally.", title: "Order your way" },
      { image: IMG("gifting"), text: "Tell us the occasion and we pack it as a gift, with a note.", title: "Packed as a gift" },
    ]}
  />
);

const PackDemo = () => <PackPicker image={IMG("hero")} />;

export const blockPreviews: Record<string, ComponentType> = {
  "bento-gallery": BentoDemo,
  "checkout-card": CheckoutCard,
  "editorial-hero": EditorialHeroDemo,
  "event-booking": EventBooking,
  "faq-fold": FaqFold,
  "hero-island": HeroIsland,
  "ops-dashboard": OpsDashboard,
  "pack-picker": PackDemo,
  "pricing-peel": PricingPeel,
  "scroll-3d-tour": Scroll3dTour,
  "scroll-story": ScrollStoryDemo,
  "shipment-tracker": ShipmentTracker,
  "stack-cards": StackDemo,
  "stats-band": StatsBand,
  "vault-unlock": VaultUnlock,
};
