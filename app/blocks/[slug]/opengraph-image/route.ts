import { renderOgCard } from "@/lib/og/render";
import { blocks, getBlock, getInstallCommand } from "@/lib/registry";

export const generateStaticParams = () =>
  blocks.map((block) => ({ slug: block.slug }));

export async function GET(_request: Request, {
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const block = getBlock(slug);

  if (!block) {
    return renderOgCard({
      badge: "Blocks",
      command: getInstallCommand("hero-island"),
      description: "Ready-made page sections built from Flick UI components.",
      title: "Flick UI Blocks",
    });
  }

  return renderOgCard({
    backdrop: "component",
    badge: block.group,
    command: getInstallCommand(block.slug),
    description: block.description,
    eyebrow: "Block",
    title: block.title,
  });
}
