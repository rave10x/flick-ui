import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og/render";
import { blocks, getInstallCommand } from "@/lib/registry";

export const alt = "Flick UI Blocks — Ready-made page sections";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgCard({
    backdrop: "component",
    badge: `${blocks.length} blocks`,
    command: getInstallCommand("hero-island"),
    description:
      "Complete page sections built from Flick components. Install one and it brings every component it needs.",
    eyebrow: "Blocks",
    title: "Sections you can ship today",
  });
}
