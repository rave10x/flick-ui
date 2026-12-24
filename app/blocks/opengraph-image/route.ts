import { renderOgCard } from "@/lib/og/render";
import { blocks, getInstallCommand } from "@/lib/registry";

export function GET() {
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
