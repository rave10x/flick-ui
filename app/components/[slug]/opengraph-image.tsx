import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og/render";
import { components, getComponent, getInstallCommand } from "@/lib/registry";

export const alt = "Flick UI Component";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export const generateStaticParams = () =>
  components.map((item) => ({ slug: item.slug }));

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getComponent(slug);

  if (!item) {
    return renderOgCard({
      badge: "Components",
      command: getInstallCommand("flik-stack"),
      description:
        "Pre-styled, animated React components you copy into your project with one command.",
      title: "Flick UI Components",
    });
  }

  return renderOgCard({
    backdrop: "component",
    badge: item.category,
    command: getInstallCommand(item.slug),
    description: item.description,
    eyebrow: "Component",
    title: item.title,
  });
}
