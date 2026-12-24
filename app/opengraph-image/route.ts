import { renderOgCard } from "@/lib/og/render";
import { blocks, components, getInstallCommand } from "@/lib/registry";
import { templates } from "@/lib/templates";

export function GET() {
  return renderOgCard({
    backdrop: "home",
    badge: `${components.length} components · ${blocks.length} blocks · ${templates.length} templates`,
    command: getInstallCommand("flik-stack"),
    description:
      "Pre-styled, animated React components you copy into your project with one command.",
    title: "The React component library for animated interfaces",
  });
}
