import { Hero } from "@/components/fathom/hero";
import { Nav } from "@/components/fathom/nav";
import { CtaFooter, Faq, Pricing, Work } from "@/components/fathom/more";
import { Process } from "@/components/fathom/process";
import { Services } from "@/components/fathom/services";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Process />
      <Services />
      <Work />
      <Pricing />
      <Faq />
      <CtaFooter />
    </main>
  );
}
