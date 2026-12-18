import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og/render";
import { getInstallCommand } from "@/lib/registry";
import { templates } from "@/lib/templates";

export const alt = "Flick UI Templates — Complete responsive pages";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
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
