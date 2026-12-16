import blockMeta from "@/registry/blocks/meta.json";
import meta from "@/registry/meta.json";

export interface ComponentMeta {
  category: string;
  dependencies: string[];
  description: string;
  slug: string;
  title: string;
}

const CATEGORY_ORDER = ["Photography", "Anime", "Effects", "Controls", "Surfaces", "Data & media", "Motion", "Next.js kit"];

/** Base URL the install commands point at. Set NEXT_PUBLIC_REGISTRY_URL when you deploy. */
export const REGISTRY_URL =
  process.env.NEXT_PUBLIC_REGISTRY_URL ?? "http://localhost:3001";

/** Official shadcn registry directory namespace for Flick UI. */
export const REGISTRY_NAMESPACE = "@flick";

/** Shorthand target for the shadcn CLI (e.g. `@flick/slide-to-confirm`). */
export const getInstallTarget = (slug: string) => `${REGISTRY_NAMESPACE}/${slug}`;

/** Full npx install command for a registry component, block, or template. */
export const getInstallCommand = (slug: string) =>
  `npx shadcn@latest add ${getInstallTarget(slug)}`;

export const components: ComponentMeta[] = meta;

export const groups = CATEGORY_ORDER.map((name) => ({
  items: components.filter((item) => item.category === name),
  name,
})).filter((group) => group.items.length > 0);

export const orderedComponents = groups.flatMap((group) => group.items);

export const getComponent = (slug: string) =>
  components.find((item) => item.slug === slug);

export const getNeighbours = (slug: string) => {
  const index = orderedComponents.findIndex((item) => item.slug === slug);
  return {
    next: orderedComponents[index + 1],
    previous: orderedComponents[index - 1],
  };
};

export interface BlockMeta {
  components: string[];
  group: string;
  live: boolean;
  dependencies: string[];
  description: string;
  devDependencies?: string[];
  slug: string;
  title: string;
}

export const blocks: BlockMeta[] = blockMeta;

export const getBlock = (slug: string) => blocks.find((item) => item.slug === slug);
