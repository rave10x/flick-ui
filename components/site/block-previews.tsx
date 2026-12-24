import type { ComponentType } from "react";

import BrowserMockup from "@/registry/blocks/browser-mockup";
import CoworkingHero from "@/registry/blocks/coworking-hero";
import PatchSteps from "@/registry/blocks/patch-steps";
import CommerceAccountOtp from "@/registry/blocks/commerce-account-otp";
import CommerceCartDrawer from "@/registry/blocks/commerce-cart-drawer";
import CommerceProductDetail from "@/registry/blocks/commerce-product-detail";
import CommerceProductShowcase from "@/registry/blocks/commerce-product-showcase";
import ThermalReceipt from "@/registry/blocks/thermal-receipt";
import DeviceSwitcher from "@/registry/blocks/device-switcher";
import OrbitSkills from "@/registry/blocks/orbit-skills";
import CursorDemoMockup from "@/registry/blocks/cursor-demo-mockup";
import FloatingUiCluster from "@/registry/blocks/floating-ui-cluster";
import LaptopScrollMockup from "@/registry/blocks/laptop-scroll-mockup";
import PhoneStory from "@/registry/blocks/phone-story";
import BookMockup from "@/registry/blocks/book-mockup";
import EnvelopeMockup from "@/registry/blocks/envelope-mockup";
import NotebookMockup from "@/registry/blocks/notebook-mockup";
import VinylSleeveMockup from "@/registry/blocks/vinyl-sleeve-mockup";
import CassetteMockup from "@/registry/blocks/cassette-mockup";
import GiftBoxMockup from "@/registry/blocks/gift-box-mockup";
import InstantCameraMockup from "@/registry/blocks/instant-camera-mockup";
import LockScreenMockup from "@/registry/blocks/lock-screen-mockup";
import StickyNotesMockup from "@/registry/blocks/sticky-notes-mockup";
import AppCalloutsSection from "@/registry/blocks/app-callouts-section";
import AuthorBookSection from "@/registry/blocks/author-book-section";
import CoffeeCupMockup from "@/registry/blocks/coffee-cup-mockup";
import EspressoMenuSection from "@/registry/blocks/espresso-menu-section";
import GiftShopSection from "@/registry/blocks/gift-shop-section";
import MusicAppHero from "@/registry/blocks/music-app-hero";
import PhotoStudioSection from "@/registry/blocks/photo-studio-section";
import FoldOutLeaflet from "@/registry/blocks/fold-out-leaflet";
import MagneticLetters from "@/registry/blocks/magnetic-letters";
import ScratchTicket from "@/registry/blocks/scratch-ticket";
import StringBoard from "@/registry/blocks/string-board";
import CutoutCollage from "@/registry/blocks/cutout-collage";
import TypeDialPoster from "@/registry/blocks/type-dial-poster";
import GooglyEyes from "@/registry/blocks/googly-eyes";
import FortuneCookie from "@/registry/blocks/fortune-cookie";
import BalloonPop from "@/registry/blocks/balloon-pop";
import PitchSlotMachine from "@/registry/blocks/pitch-slot-machine";
import StickerBomb from "@/registry/blocks/sticker-bomb";
import WeddingInvitation from "@/registry/blocks/wedding-invitation";
import ContactSheet from "@/registry/blocks/contact-sheet";
import GooBlobs from "@/registry/blocks/goo-blobs";
import PaperPlaneToss from "@/registry/blocks/paper-plane-toss";
import ZipperReveal from "@/registry/blocks/zipper-reveal";
import PullChainLamp from "@/registry/blocks/pull-chain-lamp";
import ImageTypeHero from "@/registry/blocks/image-type-hero";
import KineticMarqueePoster from "@/registry/blocks/kinetic-marquee-poster";
import TornPaperReveal from "@/registry/blocks/torn-paper-reveal";
import XrayPoster from "@/registry/blocks/xray-poster";
import ScrambleHero from "@/registry/blocks/scramble-hero";
import SettingsPreview from "@/registry/blocks/settings-preview";
import TerminalMockup from "@/registry/blocks/terminal-mockup";
import WatchMockup from "@/registry/blocks/watch-mockup";
import BookingCalendar from "@/registry/blocks/booking-calendar";
import KanbanMockup from "@/registry/blocks/kanban-mockup";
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
import CatalogGrid from "@/registry/blocks/catalog-grid";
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

const CatalogDemo = () => (
  <CatalogGrid
    items={[
      { category: "compute", id: "pi5-8g", image: "/trace-assets/pi5-board.jpg", inStock: true, name: "Raspberry Pi 5 — 8 GB", price: 80, sku: "RPI5-8G", spec: "Quad Cortex-A76 · PCIe 2.0" },
      { category: "mcu", id: "giga-r1", image: "/trace-assets/arduino-giga.jpg", inStock: true, name: "Arduino GIGA R1 WiFi", price: 72, sku: "ABX00063", spec: "Dual-core STM32H7 · 76 GPIO" },
      { category: "actuators", id: "sts3215", image: "/trace-assets/smart-servo.jpg", inStock: true, name: "STS3215 Bus Servo", price: 24, sku: "ACT-3215", spec: "30 kg·cm · Magnetic encoder" },
      { category: "sensors", id: "tof-lidar", image: "/trace-assets/lidar-imu.jpg", inStock: true, name: "360° ToF LiDAR + IMU", price: 118, sku: "SNS-TOF12", spec: "12 m range · 4000 Hz sample" },
      { category: "compute", id: "carrier-hat", image: "/trace-assets/motor-pcb.jpg", inStock: true, name: "Dual Stepper Carrier", price: 46, sku: "PCB-DRV2", spec: "4-layer 2 oz copper · 24 V" },
      { category: "actuators", id: "arm-6dof", image: "/trace-assets/robotic-arm.jpg", inStock: true, name: "6-DOF Desktop Arm", price: 340, sku: "KIT-ARM6", spec: "CNC 6061 aluminum · USB-C" },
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
      { artist: "Nora Lindqvist", cover: IMG("travel-01"), length: 214, title: "Slow Light" },
      { artist: "The Paper Kites", cover: IMG("travel-11"), length: 187, title: "Window Seat" },
      { artist: "Marlow", cover: IMG("nature-04"), length: 241, title: "Low Tide" },
    ]}
  />
);
const KanbanDemo = () => <KanbanMockup owners={["person-01", "person-02", "person-03", "person-04"].map(IMG)} />;
const SettingsDemo = () => <SettingsPreview avatar={IMG("person-03")} />;
const ScrambleDemo = () => <ScrambleHero images={["travel-01", "travel-09", "nature-04"].map(IMG)} />;
const WatchDemo = () => <WatchMockup face={IMG("nature-14")} />;
const LaptopDemo = () => <LaptopScrollMockup images={["hotel-02", "food-18", "travel-01"].map(IMG)} />;
const CursorDemo = () => <CursorDemoMockup images={["travel-01", "travel-09", "nature-04"].map(IMG)} />;
const ClusterDemo = () => <FloatingUiCluster images={["person-04", "travel-11", "person-01", "person-02", "person-03"].map(IMG)} />;
const StoryDemo = () => <PhoneStory images={["travel-09", "travel-06", "travel-01"].map(IMG)} />;
const BookDemo = () => <BookMockup images={["travel-01", "travel-09", "nature-04"].map(IMG)} />;
const EnvelopeDemo = () => <EnvelopeMockup image={IMG("hotel-02")} />;
const VinylDemo = () => <VinylSleeveMockup cover={IMG("nature-14")} label={IMG("travel-01")} />;
const CameraDemo = () => <InstantCameraMockup images={["travel-01", "travel-09", "nature-04", "travel-11", "travel-06"].map(IMG)} />;
const GiftDemo = () => <GiftBoxMockup image={IMG("travel-02")} />;
const LockDemo2 = () => <LockScreenMockup wallpaper={IMG("nature-14")} />;
const MusicHeroDemo = () => (
  <MusicAppHero
    tracks={[
      { artist: "Nora Lindqvist", cover: IMG("travel-01"), length: 214, title: "Slow Light" },
      { artist: "The Paper Kites", cover: IMG("travel-11"), length: 187, title: "Window Seat" },
      { artist: "Marlow", cover: IMG("nature-04"), length: 241, title: "Low Tide" },
    ]}
  />
);
const GiftShopDemo = () => <GiftShopSection image={IMG("travel-02")} />;
const PhotoStudioDemo = () => <PhotoStudioSection images={["travel-01", "travel-09", "nature-04", "travel-11", "travel-06"].map(IMG)} />;
const CalloutsDemo = () => <AppCalloutsSection wallpaper={IMG("nature-14")} />;
const AuthorDemo = () => <AuthorBookSection images={["travel-01", "travel-09", "nature-04"].map(IMG)} />;
const TypeHeroDemo = () => <ImageTypeHero images={["travel-01", "nature-04", "travel-09", "hotel-02", "nature-14", "travel-11"].map(IMG)} />;
const XrayDemo = () => <XrayPoster image={IMG("person-02")} />;
const MarqueeDemo2 = () => <KineticMarqueePoster images={["travel-01", "travel-09", "nature-04", "travel-11", "hotel-02", "travel-06"].map(IMG)} />;
const TornDemo = () => <TornPaperReveal image={IMG("travel-01")} />;
const LeafletDemo = () => <FoldOutLeaflet images={["travel-09", "hotel-02"].map(IMG)} />;
const ScratchDemo = () => <ScratchTicket image={IMG("person-02")} />;
const StringDemo = () => <StringBoard images={["travel-01", "travel-09", "nature-04", "travel-11", "hotel-02"].map(IMG)} />;
const CutoutDemo = () => <CutoutCollage images={["travel-06", "nature-14", "travel-09", "person-02"].map(IMG)} />;
const WeddingDemo = () => <WeddingInvitation images={["travel-01", "travel-09", "nature-04", "travel-11", "hotel-02"].map(IMG)} />;
const ContactDemo = () => <ContactSheet images={["travel-01", "travel-09", "nature-04", "travel-11", "hotel-02", "nature-14", "travel-06", "person-02"].map(IMG)} />;
const ZipperDemo = () => <ZipperReveal image={IMG("travel-02")} />;
const LampDemo = () => <PullChainLamp image={IMG("travel-09")} />;
const ChatDemo = () => <ChatMockup avatar={IMG("person-02")} />;

export const blockPreviews: Record<string, ComponentType> = {
  "anime-hero": AnimeHeroDemo,
  "path-journey": PathDemo,
  "scroll-collage": CollageDemo,
  "accordion-slider": AccordionDemo,
  "bento-gallery": BentoDemo,
  "catalog-grid": CatalogDemo,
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
  "kanban-mockup": KanbanDemo,
  "booking-calendar": BookingCalendar,
  "terminal-mockup": TerminalMockup,
  "image-type-hero": TypeHeroDemo,
  "xray-poster": XrayDemo,
  "kinetic-marquee-poster": MarqueeDemo2,
  "torn-paper-reveal": TornDemo,
  "fold-out-leaflet": LeafletDemo,
  "magnetic-letters": MagneticLetters,
  "scratch-ticket": ScratchDemo,
  "string-board": StringDemo,
  "cutout-collage": CutoutDemo,
  "type-dial-poster": TypeDialPoster,
  "googly-eyes": GooglyEyes,
  "fortune-cookie": FortuneCookie,
  "balloon-pop": BalloonPop,
  "pitch-slot-machine": PitchSlotMachine,
  "sticker-bomb": StickerBomb,
  "wedding-invitation": WeddingDemo,
  "contact-sheet": ContactDemo,
  "goo-blobs": GooBlobs,
  "paper-plane-toss": PaperPlaneToss,
  "zipper-reveal": ZipperDemo,
  "pull-chain-lamp": LampDemo,
  "coffee-cup-mockup": CoffeeCupMockup,
  "music-app-hero": MusicHeroDemo,
  "gift-shop-section": GiftShopDemo,
  "photo-studio-section": PhotoStudioDemo,
  "app-callouts-section": CalloutsDemo,
  "author-book-section": AuthorDemo,
  "espresso-menu-section": EspressoMenuSection,
  "instant-camera-mockup": CameraDemo,
  "gift-box-mockup": GiftDemo,
  "lock-screen-mockup": LockDemo2,
  "cassette-mockup": CassetteMockup,
  "sticky-notes-mockup": StickyNotesMockup,
  "book-mockup": BookDemo,
  "envelope-mockup": EnvelopeDemo,
  "notebook-mockup": NotebookMockup,
  "vinyl-sleeve-mockup": VinylDemo,
  "laptop-scroll-mockup": LaptopDemo,
  "cursor-demo-mockup": CursorDemo,
  "floating-ui-cluster": ClusterDemo,
  "phone-story": StoryDemo,
  "settings-preview": SettingsDemo,
  "watch-mockup": WatchDemo,
  "scramble-hero": ScrambleDemo,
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
  "coworking-hero": CoworkingHero,
  "patch-steps": PatchSteps,
  "thermal-receipt": ThermalReceipt,
  "commerce-product-showcase": CommerceProductShowcase,
  "commerce-product-detail": CommerceProductDetail,
  "commerce-cart-drawer": CommerceCartDrawer,
  "commerce-account-otp": CommerceAccountOtp,
};
