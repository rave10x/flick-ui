import { Contact, Faq, Footer } from "@/components/tidemark/faq-cta";
import { Hero } from "@/components/tidemark/hero";
import { Nav } from "@/components/tidemark/nav";
import { Pricing } from "@/components/tidemark/pricing";
import { Process } from "@/components/tidemark/process";
import { Proof } from "@/components/tidemark/proof";
import { Results } from "@/components/tidemark/results";
import { Roi } from "@/components/tidemark/roi";
import { Services } from "@/components/tidemark/services";
import { Work } from "@/components/tidemark/work";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Results />
      <Services />
      <Work />
      <Roi />
      <Process />
      <Proof />
      <Pricing />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
