import { About } from "@/components/folio/about";
import { Contact, Footer } from "@/components/folio/contact";
import { Experience } from "@/components/folio/experience";
import { Hero } from "@/components/folio/hero";
import { Nav } from "@/components/folio/nav";
import { Proof } from "@/components/folio/proof";
import { Services } from "@/components/folio/services";
import { Work } from "@/components/folio/work";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Work />
      <About />
      <Experience />
      <Services />
      <Proof />
      <Contact />
      <Footer />
    </main>
  );
}
