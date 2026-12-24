import { renderOgCard } from "@/lib/og/render";
import { getInstallCommand } from "@/lib/registry";
import { getTemplate, templates } from "@/lib/templates";

export const generateStaticParams = () =>
  templates.map((template) => ({ id: template.id }));

export async function GET(_request: Request, {
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const template = getTemplate(id);

  if (!template) {
    return renderOgCard({
      badge: "Templates",
      command: getInstallCommand("fathom-template"),
      description: "Complete, responsive page templates you install with one command.",
      title: "Flick UI Templates",
    });
  }

  return renderOgCard({
    backdrop: "home",
    badge: template.kind,
    command: getInstallCommand(template.slug),
    description: template.description,
    eyebrow: "Template",
    title: `${template.name} template`,
  });
}
