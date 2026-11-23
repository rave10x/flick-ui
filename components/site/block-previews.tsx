import type { ComponentType } from "react";

import BrowserMockup from "@/registry/blocks/browser-mockup";
import DeviceSwitcher from "@/registry/blocks/device-switcher";
import OrbitSkills from "@/registry/blocks/orbit-skills";
import ChatMockup from "@/registry/blocks/chat-mockup";
import MusicPlayerMockup from "@/registry/blocks/music-player-mockup";
import PhoneMockup from "@/registry/blocks/phone-mockup";
import SpotlightGrid from "@/registry/blocks/spotlight-grid";
import BlobHero from "@/registry/blocks/blob-hero";
import DrawChart from "@/registry/blocks/draw-chart";
import MarqueeWall from "@/registry/blocks/marquee-wall";
import PolaroidPile from "@/registry/blocks/polaroid-pile";
import AnimeHero from "@/registry/blocks/anime-hero";
import AccordionSlider from "@/registry/blocks/accordion-slider";
import BentoGallery from "@/registry/blocks/bento-gallery";
import CheckoutCard from "@/registry/blocks/checkout-card";
import CompareSlider from "@/registry/blocks/compare-slider";
import EditorialHero from "@/registry/blocks/editorial-hero";
import EventBooking from "@/registry/blocks/event-booking";
import FaqFold from "@/registry/blocks/faq-fold";
import HeroIsland from "@/registry/blocks/hero-island";
import HorizontalRail from "@/registry/blocks/horizontal-rail";
import HoverRevealList from "@/registry/blocks/hover-reveal-list";
import JourneyPath from "@/registry/blocks/journey-path";
import PathJourney from "@/registry/blocks/path-journey";
import PhotoTable from "@/registry/blocks/photo-table";
import RingGallery from "@/registry/blocks/ring-gallery";
import TextMaskHero from "@/registry/blocks/text-mask-hero";
import ZoomParallax from "@/registry/blocks/zoom-parallax";
import OpsDashboard from "@/registry/blocks/ops-dashboard";
import PackPicker from "@/registry/blocks/pack-picker";
import PricingPeel from "@/registry/blocks/pricing-peel";
import Scroll3dTour from "@/registry/blocks/scroll-3d-tour";
import ScrollCollage from "@/registry/blocks/scroll-collage";
import ScrollStory from "@/registry/blocks/scroll-story";
import ShipmentTracker from "@/registry/blocks/shipment-tracker";
import StackCards from "@/registry/blocks/stack-cards";
import StatsBand from "@/registry/blocks/stats-band";
import VaultUnlock from "@/registry/blocks/vault-unlock";

const IMG = (name: string) => `/demo/${name}.jpg`;

const EditorialHeroDemo = () => <EditorialHero image={IMG("food-18")} />;

const ScrollStoryDemo = () => (
  <ScrollStory
    steps={[
      { image: IMG("nature-14"), text: "Arabica ripens slowly on high, misty slopes, which concentrates its sweetness.", title: "Grown at altitude" },
      { image: IMG("food-19"), text: "Only the ripe red cherries are chosen, then washed and dried on raised beds.", title: "Picked by hand" },
      { image: IMG("food-18"), text: "Every batch is roasted to a profile and cupped before it is released.", title: "Roasted in small batches" },
      { image: IMG("food-16"), text: "Fresh beans, filtered water and a steady hand. That is the whole secret.", title: "Poured with care" },
    ]}
  />
);

const BentoDemo = () => (
  <BentoGallery
    tiles={[
      { image: IMG("food-18"), size: "big", text: "Clean and bright, ready in four minutes", title: "Pour-over" },
      { image: IMG("food-17"), size: "small", text: "Dense, sweet and milky", title: "Cappuccino" },
      { image: IMG("food-16"), size: "tall", text: "Smooth, with a little art", title: "Latte" },
      { image: IMG("food-24"), size: "small", text: "Pairs with anything baked", title: "Brunch" },
      { image: IMG("food-21"), size: "wide", text: "Visit the roastery bar", title: "At the café" },
    ]}
  />
);

const StackDemo = () => (
  <StackCards
    cards={[
      { image: IMG("food-19"), text: "Beans leave the roastery within days, not weeks.", title: "Roasted weekly" },
      { image: IMG("food-17"), text: "Light, medium and dark, each with its own tasting notes.", title: "Three roast levels" },
      { image: IMG("food-24"), text: "Subscriptions flex around how much you actually drink.", title: "Pause or skip anytime" },
      { image: IMG("food-16"), text: "Add a note and we ship it in a gift box.", title: "Packed as a gift" },
    ]}
  />
);

const PackDemo = () => <PackPicker image={IMG("food-19")} />;

const RevealDemo = () => (
  <HoverRevealList
    items={[
      { image: IMG("travel-09"), meta: "Japan", title: "Kyoto" },
      { image: IMG("travel-07"), meta: "France", title: "Paris" },
      { image: IMG("travel-11"), meta: "Turkey", title: "Istanbul" },
      { image: IMG("travel-04"), meta: "United States", title: "New York" },
      { image: IMG("travel-15"), meta: "India", title: "Agra" },
    ]}
  />
);

const AccordionDemo = () => (
  <AccordionSlider
    slides={[
      { image: IMG("nature-14"), text: "Quiet paths and tall trees", title: "Forest" },
      { image: IMG("nature-04"), text: "Still water, clear sky", title: "Lake" },
      { image: IMG("nature-10"), text: "Long roads and red rock", title: "Desert" },
      { image: IMG("nature-17"), text: "Thin air, wide views", title: "Alps" },
      { image: IMG("nature-06"), text: "Salt, wind and a low sun", title: "Coast" },
    ]}
  />
);

const RailDemo = () => (
  <HorizontalRail
    cards={[
      { image: IMG("home-02"), text: "Soft light and a deep green sofa", title: "The reading room" },
      { image: IMG("home-03"), text: "Air, space and one good lamp", title: "The quiet corner" },
      { image: IMG("home-04"), text: "Warm tones and natural fibre", title: "The slow morning" },
      { image: IMG("home-09"), text: "Art on every wall", title: "The gallery wall" },
      { image: IMG("home-13"), text: "Open shelves, wooden worktops", title: "The working kitchen" },
    ]}
  />
);

const ZoomDemo = () => (
  <ZoomParallax
    images={["hotel-02", "hotel-00", "hotel-01", "hotel-03", "hotel-04", "hotel-05", "travel-02"].map((name) => ({ src: IMG(name) }))}
  />
);

const RingDemo = () => (
  <RingGallery
    photos={[
      { src: IMG("travel-01"), title: "Cappadocia" },
      { src: IMG("travel-02"), title: "Over the wing" },
      { src: IMG("travel-06"), title: "Paris" },
      { src: IMG("travel-09"), title: "Kyoto" },
      { src: IMG("travel-11"), title: "Istanbul" },
      { src: IMG("travel-15"), title: "Agra" },
      { src: IMG("travel-03"), title: "Chicago" },
      { src: IMG("travel-13"), title: "The trail" },
    ]}
  />
);

const TableDemo = () => (
  <PhotoTable
    photos={[
      { caption: "Packing day", src: IMG("travel-00") },
      { caption: "Green cliffs", src: IMG("nature-03") },
      { caption: "The falls", src: IMG("nature-11") },
      { caption: "Sunset, 6 pm", src: IMG("nature-16") },
      { caption: "Up the ridge", src: IMG("travel-13") },
      { caption: "City light", src: IMG("travel-04") },
    ]}
  />
);

const CompareDemo = () => <CompareSlider after={IMG("nature-03")} alt="Green cliffs at sunset" />;

const JourneyDemo = () => (
  <JourneyPath
    stops={[
      { image: IMG("travel-07"), text: "Land early, drop the bags and walk the river before the crowds.", title: "Paris" },
      { image: IMG("travel-09"), text: "Temples at sunrise, then a long lunch in the old town.", title: "Kyoto" },
      { image: IMG("travel-11"), text: "Rooftops, ferries and tea on the Bosphorus.", title: "Istanbul" },
      { image: IMG("travel-15"), text: "The last stop, timed for the light on the marble.", title: "Agra" },
    ]}
  />
);

const MaskDemo = () => <TextMaskHero image={IMG("nature-00")} />;

const AnimeHeroDemo = () => <AnimeHero image={IMG("travel-01")} />;

const CollageDemo = () => (
  <ScrollCollage
    photos={["travel-01", "nature-03", "travel-06", "nature-04", "travel-09", "nature-16"].map((name) => ({ src: IMG(name) }))}
  />
);

const PathDemo = () => (
  <PathJourney
    stops={[
      { image: IMG("travel-07"), title: "Paris" },
      { image: IMG("travel-09"), title: "Kyoto" },
      { image: IMG("travel-11"), title: "Istanbul" },
      { image: IMG("travel-15"), title: "Agra" },
    ]}
  />
);

const TRAVEL = ["travel-01", "travel-02", "travel-06", "travel-09", "travel-11", "travel-15"];
const WALL_TITLES = ["Cappadocia", "Over the wing", "Paris", "Kyoto", "Istanbul", "Agra"];

const MarqueeDemo = () => <MarqueeWall photos={TRAVEL.map((name, index) => ({ src: IMG(name), title: WALL_TITLES[index] }))} />;
const BlobDemo = () => <BlobHero image={IMG("travel-01")} />;
const PolaroidDemo = () => (
  <PolaroidPile
    photos={[
      { caption: "Cappadocia, 6am", src: IMG("travel-01") },
      { caption: "Over the wing", src: IMG("travel-02") },
      { caption: "Kyoto, back street", src: IMG("travel-09") },
      { caption: "Golden hour", src: IMG("travel-11") },
      { caption: "Istanbul rooftops", src: IMG("travel-06") },
    ]}
  />
);

const FOOD = ["food-16", "food-17", "food-19", "food-21"];
const PhoneDemo = () => (
  <PhoneMockup
    items={[
      { id: "bowl", name: "Harvest bowl", note: "Roasted squash, farro", price: 12, src: IMG(FOOD[0]) },
      { id: "toast", name: "Ricotta toast", note: "Honey, thyme", price: 9, src: IMG(FOOD[1]) },
      { id: "pasta", name: "Lemon pasta", note: "Basil, parmesan", price: 14, src: IMG(FOOD[2]) },
      { id: "tart", name: "Berry tart", note: "Vanilla cream", price: 7, src: IMG(FOOD[3]) },
    ]}
  />
);
const BrowserDemo = () => <BrowserMockup images={["hotel-02", "travel-01", "travel-09", "nature-04", "travel-11"].map(IMG)} />;
const DeviceDemo = () => <DeviceSwitcher images={TRAVEL.map(IMG)} />;
const OrbitDemo = () => (
  <OrbitSkills
    centre={IMG("person-01")}
    rings={[
      { duration: 28, planets: [{ label: "Kyoto", src: IMG("travel-09") }, { label: "Paris", src: IMG("travel-06") }], radius: 96 },
      { duration: 44, planets: [{ label: "Agra", src: IMG("travel-15") }, { label: "Istanbul", src: IMG("travel-11") }, { label: "Chicago", src: IMG("travel-03") }], radius: 156 },
      { duration: 64, planets: [{ label: "Cappadocia", src: IMG("travel-01") }, { label: "The trail", src: IMG("travel-13") }, { label: "Over the wing", src: IMG("travel-02") }, { label: "Lake", src: IMG("nature-04") }], radius: 216 },
    ]}
  />
);
const SpotlightDemo = () => <SpotlightGrid photos={["travel-01", "travel-02", "travel-06", "travel-09", "travel-11", "travel-15", "nature-04", "nature-14"].map((name) => ({ src: IMG(name) }))} />;

const MusicDemo = () => (
  <MusicPlayerMockup
    tracks={[
      { artist: "Nora Lindqvist", length: 214, src: IMG("travel-01"), title: "Slow Light" },
      { artist: "The Paper Kites", length: 187, src: IMG("travel-11"), title: "Window Seat" },
      { artist: "Marlow", length: 241, src: IMG("nature-04"), title: "Low Tide" },
    ]}
  />
);
const ChatDemo = () => <ChatMockup avatar={IMG("person-02")} />;

export const blockPreviews: Record<string, ComponentType> = {
  "anime-hero": AnimeHeroDemo,
  "path-journey": PathDemo,
  "scroll-collage": CollageDemo,
  "accordion-slider": AccordionDemo,
  "bento-gallery": BentoDemo,
  "compare-slider": CompareDemo,
  "horizontal-rail": RailDemo,
  "hover-reveal-list": RevealDemo,
  "journey-path": JourneyDemo,
  "photo-table": TableDemo,
  "ring-gallery": RingDemo,
  "marquee-wall": MarqueeDemo,
  "blob-hero": BlobDemo,
  "draw-chart": DrawChart,
  "phone-mockup": PhoneDemo,
  "music-player-mockup": MusicDemo,
  "chat-mockup": ChatDemo,
  "browser-mockup": BrowserDemo,
  "device-switcher": DeviceDemo,
  "orbit-skills": OrbitDemo,
  "spotlight-grid": SpotlightDemo,
  "polaroid-pile": PolaroidDemo,
  "text-mask-hero": MaskDemo,
  "zoom-parallax": ZoomDemo,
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
