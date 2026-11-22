"use client";

import FaqFold from "@/components/blocks/faq-fold";
import { Container, Divider, Marker, Reveal, SectionHead } from "./fx";
import { FAQ } from "./site";

/** The Flick "FAQ fold" block: answers unfold like paper. */
export function Faq() {
  return (
    <section id="faq">
      <Divider />
      <Container className="grid gap-10 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <SectionHead n="06" label="FAQ" title={<>Questions, <Marker>answered</Marker></>} text="The things people usually ask on the first call." />
        <Reveal delay={0.08}>
          <FaqFold className="flex w-full flex-col" heading="" items={FAQ} />
        </Reveal>
      </Container>
    </section>
  );
}
