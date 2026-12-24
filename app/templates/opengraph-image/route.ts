import { renderOgCard } from "@/lib/og/render";
import { getInstallCommand } from "@/lib/registry";
import { templates } from "@/lib/templates";

export function GET() {
  return renderOgCard({
    backdrop: "home",
    badge: `${templates.length} templates`,
    command: getInstallCommand("fathom-template"),
    description:
      "Complete, responsive page templates with real copy, light and dark mode, and micro-interactions.",
    eyebrow: "Templates",
    title: "Complete pages you install in one command",
  });
}
