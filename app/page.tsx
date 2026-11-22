import { BlocksSection } from "@/components/site/home/blocks-section";
import { ComponentsShowcase } from "@/components/site/home/components-showcase";
import { CtaFooter } from "@/components/site/home/cta-footer";
import { Hero } from "@/components/site/home/hero";
import { TemplatesShowcase } from "@/components/site/home/templates-showcase";
import { Terminal } from "@/components/site/home/terminal";
import { REGISTRY_URL } from "@/lib/registry";
import { templates } from "@/lib/templates";

const Home = () => (
  <main className="flex-1">
    <Hero />
    <TemplatesShowcase
      rows={templates.map((template) => ({
        command: `npx shadcn@latest add ${REGISTRY_URL}/r/${template.slug}.json`,
        description: template.description,
        id: template.id,
        kind: template.kind,
        name: template.name,
        panes: template.panes,
        tags: template.tags,
      }))}
    />
    <ComponentsShowcase />
    <BlocksSection />
    <Terminal command={`npx shadcn@latest add ${REGISTRY_URL}/r/slide-to-confirm.json`} />
    <CtaFooter />
  </main>
);

export default Home;
