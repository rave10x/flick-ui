import { Contact, Footer } from "@/components/kern/contact";
import { Dock } from "@/components/kern/dock";
import { Faq } from "@/components/kern/faq";
import { Hero } from "@/components/kern/hero";
import { Lab } from "@/components/kern/lab";
import { Nav } from "@/components/kern/nav";
import { Notes, Quotes } from "@/components/kern/notes";
import { Plans } from "@/components/kern/plans";
import { Process } from "@/components/kern/process";
import { Proof } from "@/components/kern/proof";
import { Ruler } from "@/components/kern/ruler";
import { Work } from "@/components/kern/work";

export default function Home() {
  return (
    <main>
      <Nav />
      <Ruler />
      <Hero />
      <Proof />
      <Work />
      <Lab />
      <Process />
      <Plans />
      <Notes />
      <Quotes />
      <Faq />
      <Contact />
      <Footer />
      <Dock />
    </main>
  );
}
