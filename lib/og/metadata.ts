import type { Metadata } from "next";

export const buildSocialMetadata = (
  title: string,
  description: string
): Metadata => ({
  description,
  openGraph: {
    description,
    siteName: "Flick UI",
    title,
    type: "website",
  },
  title,
  twitter: {
    card: "summary_large_image",
    description,
    title,
  },
});
