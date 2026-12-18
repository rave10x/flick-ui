import type { NextConfig } from "next";

/** Where install commands point: your own override, the Vercel production domain, or localhost. */
const registryUrl =
  process.env.NEXT_PUBLIC_REGISTRY_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3001");

const ogIncludes = ["./lib/og/fonts/**/*", "./public/og/**/*"];

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_REGISTRY_URL: registryUrl },
  /* config options here */
  cacheComponents: true,
  outputFileTracingIncludes: {
    "/api/site": ["./registry/composer/**/*"],
    "/blocks/[slug]/opengraph-image": ogIncludes,
    "/blocks/opengraph-image": ogIncludes,
    "/components/[slug]/opengraph-image": ogIncludes,
    "/opengraph-image": ogIncludes,
    "/templates/[id]/opengraph-image": ogIncludes,
    "/templates/opengraph-image": ogIncludes,
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
