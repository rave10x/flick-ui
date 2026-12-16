import { BlocksSection } from "@/components/site/home/blocks-section";
import { ComponentsShowcase } from "@/components/site/home/components-showcase";
import { CtaFooter } from "@/components/site/home/cta-footer";
import { Hero } from "@/components/site/home/hero";
import { ScrollShowcase } from "@/components/site/home/scroll-showcase";
import { TemplatesShowcase } from "@/components/site/home/templates-showcase";
import { Terminal } from "@/components/site/home/terminal";
import { getInstallCommand } from "@/lib/registry";
import { templates } from "@/lib/templates";

const Home = () => (
  <main className="flex-1">
    <Hero />
    <ScrollShowcase />
    <ComponentsShowcase />
    <BlocksSection />
    <TemplatesShowcase
      rows={templates.map((template) => ({
        command: getInstallCommand(template.slug),
        description: template.description,
        id: template.id,
        kind: template.kind,
        name: template.name,
        panes: template.panes,
        tags: template.tags,
      }))}
    />
    <Terminal command={getInstallCommand("flik-stack")} />
    <CtaFooter />
  </main>
);

export default Home;
