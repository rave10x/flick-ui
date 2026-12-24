import { renderOgCard } from "@/lib/og/render";
import { components, getComponent, getInstallCommand } from "@/lib/registry";

export const generateStaticParams = () =>
  components.map((item) => ({ slug: item.slug }));

export async function GET(_request: Request, {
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
