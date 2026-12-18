import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og/render";
import { blocks, components, getInstallCommand } from "@/lib/registry";
import { templates } from "@/lib/templates";

export const alt = "Flick UI — Animated React components, blocks, and templates";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgCard({
    backdrop: "home",
    badge: `${components.length} components · ${blocks.length} blocks · ${templates.length} templates`,
    command: getInstallCommand("flik-stack"),
    description:
      "Pre-styled, animated React components you copy into your project with one command.",
    title: "The React component library for animated interfaces",
  });
}
