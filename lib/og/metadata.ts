import type { Metadata } from "next";

import { SITE_URL } from "@/lib/registry";

export function buildSocialMetadata(
  title: string,
  description: string,
  path = "/"
): Metadata {
  const url = new URL(path, SITE_URL);
  const image = {
    alt: title,
    height: 630,
    type: "image/jpeg",
    url: new URL(`/social/v1${path === "/" ? "/home" : path}.jpg`, SITE_URL),
    width: 1200,
  };
  return {
    alternates: { canonical: url },
    description,
    openGraph: {
      description,
      images: [image],
      siteName: "Flick UI",
      title,
      type: "website",
      url,
    },
    title,
    twitter: {
      card: "summary_large_image",
      description,
      images: [image],
      title,
    },
  };
}
