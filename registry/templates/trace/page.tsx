import { Bench } from "@/components/trace/bench";
import { CartProvider } from "@/components/trace/cart-context";
import { CartDrawer } from "@/components/trace/cart-drawer";
import { Catalog } from "@/components/trace/catalog";
import { Faq } from "@/components/trace/faq";
import { Footer } from "@/components/trace/footer";
import { Guides } from "@/components/trace/guides";
import { Hero } from "@/components/trace/hero";
import { Kits } from "@/components/trace/kits";
import { Nav } from "@/components/trace/nav";
import { ProductSheet } from "@/components/trace/product-sheet";
import { SearchModal } from "@/components/trace/search-modal";
import { StackBuilder } from "@/components/trace/stack-builder";
import { Stats } from "@/components/trace/stats";
import { Tracker } from "@/components/trace/tracker";

export default function Home() {
  return (
    <CartProvider>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Catalog />
        <StackBuilder />
        <Bench />
        <Kits />
        <Tracker />
        <Guides />
        <Faq />
      </main>
      <Footer />
      <CartDrawer />
      <ProductSheet />
      <SearchModal />
    </CartProvider>
  );
}
