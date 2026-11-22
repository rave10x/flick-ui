import { Amenities } from "@/components/joist/amenities";
import { Events, Quotes } from "@/components/joist/community";
import { Hero } from "@/components/joist/hero";
import { Nav } from "@/components/joist/nav";
import { Pricing } from "@/components/joist/pricing";
import { Rooms } from "@/components/joist/rooms";
import { Spaces } from "@/components/joist/spaces";
import { Stats } from "@/components/joist/stats";
import { Footer, Visit } from "@/components/joist/visit";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Stats />
      <Spaces />
      <Rooms />
      <Amenities />
      <Pricing />
      <Events />
      <Quotes />
      <Visit />
      <Footer />
    </main>
  );
}
