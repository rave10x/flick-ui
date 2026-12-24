import templateMeta from "@/registry/templates/meta.json";

export interface TemplateInfo {
  description: string;
  id: string;
  panes: string[];
  previewUrl: string;
  name: string;
  subtitle: string;
  kind: string;
  mode: string;
  preview: string;
  slug: string;
  tags: string[];
  title: string;
}

const EXTRAS: Record<string, Pick<TemplateInfo, "kind" | "mode" | "preview" | "tags">> = {
  "fathom-template": {
    kind: "Agency",
    mode: "Light + dark, 4 colour themes",
    preview: "/templates/fathom.jpg",
    tags: ["Animated contour art", "Corner theme reveal", "Pricing & FAQ"],
  },
  "folio-template": {
    kind: "Portfolio",
    mode: "Light + dark, 4 accents",
    preview: "/templates/folio.jpg",
    tags: ["Command palette", "Cursor preview", "Project deck"],
  },
  "joist-template": {
    kind: "Coworking space",
    mode: "Light + dark, 4 accents",
    preview: "/templates/joist-1.jpg",
    tags: ["Illustrated desk booking", "Interactive floor plan", "Room availability grid"],
  },
  "kern-template": {
    kind: "Design engineer",
    mode: "Light + dark, 4 accents",
    preview: "/templates/kern.jpg",
    tags: ["Spring response simulator", "Six playable experiments", "Scroll-linked process"],
  },
  "tidemark-template": {
    kind: "Marketing agency",
    mode: "Light + dark, 4 accents",
    preview: "/templates/tidemark.jpg",
    tags: ["Interactive revenue chart", "ROI calculator", "Count-up stats"],
  },
  "trace-template": {
    kind: "Hardware store",
    mode: "Light + dark, 4 accents",
    preview: "/templates/trace.jpg",
    tags: ["Interactive hardware inspector", "Robot stack builder", "Live ESD tracker & checkout"],
  },
};

const ORDER = ["trace-template", "fathom-template", "tidemark-template", "folio-template", "joist-template", "kern-template"];

export const templates: TemplateInfo[] = ORDER.flatMap((slug) => {
  const base = templateMeta.find((item) => item.slug === slug);
  const extra = EXTRAS[slug];
  if (!(base && extra)) {
    return [];
  }
  const [name, rest = ""] = base.title.split(/\s[—-]\s/);
  const subtitle = rest.charAt(0).toUpperCase() + rest.slice(1);
  const id = slug.replace("-template", "");
  return [
    {
      description: base.description,
      id,
      name,
      panes: [1, 2, 3].map((n) => `/templates/${id}-${n}.jpg`),
      previewUrl: `/previews/${id}/index.html`,
      slug,
      subtitle,
      title: base.title,
      ...extra,
    },
  ];
});

export const getTemplate = (id: string) => templates.find((item) => item.id === id);
