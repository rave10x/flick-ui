import type { MetadataRoute } from "next";

import { blocks, components, SITE_URL } from "@/lib/registry";
import { templates } from "@/lib/templates";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      changeFrequency: "weekly",
      priority: 1,
      url: `${SITE_URL}/`,
    },
    {
      changeFrequency: "weekly",
      priority: 0.8,
      url: `${SITE_URL}/blocks`,
    },
    {
      changeFrequency: "weekly",
      priority: 0.8,
      url: `${SITE_URL}/templates`,
    },
  ];

  const componentRoutes: MetadataRoute.Sitemap = components.map((item) => ({
    changeFrequency: "weekly",
    priority: 0.7,
    url: `${SITE_URL}/components/${item.slug}`,
  }));

  const blockRoutes: MetadataRoute.Sitemap = blocks.map((block) => ({
    changeFrequency: "weekly",
    priority: 0.7,
    url: `${SITE_URL}/blocks/${block.slug}`,
  }));

  const templateRoutes: MetadataRoute.Sitemap = templates.map((template) => ({
    changeFrequency: "weekly",
    priority: 0.7,
    url: `${SITE_URL}/templates/${template.id}`,
  }));

  return [
    ...staticRoutes,
    ...componentRoutes,
    ...blockRoutes,
    ...templateRoutes,
  ];
}
