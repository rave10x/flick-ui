import type { Look, SiteDoc } from "@/lib/composer";

export interface SitePayload {
  doc: SiteDoc;
  look: Look;
}

const toB64Url = (bytes: Uint8Array) => {
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

/** Compress the whole site into a URL-safe string (browser only). */
export const encodePayload = async (payload: SitePayload) => {
  const input = new TextEncoder().encode(JSON.stringify(payload));
  const stream = new Blob([input]).stream().pipeThrough(new CompressionStream("deflate-raw"));
  return toB64Url(new Uint8Array(await new Response(stream).arrayBuffer()));
};

export const decodePayloadBrowser = async (raw: string): Promise<SitePayload | null> => {
  try {
    const b64 = raw.replace(/-/g, "+").replace(/_/g, "/");
    const bytes = Uint8Array.from(atob(b64), (char) => char.charCodeAt(0));
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return JSON.parse(await new Response(stream).text()) as SitePayload;
  } catch {
    return null;
  }
};
