import { inflateRawSync } from "node:zlib";

import { type NextRequest, NextResponse } from "next/server";

import { buildSite, sanitize } from "@/lib/composer-export";
import { BUILDER_ENABLED } from "@/lib/flags";

/** Returns a shadcn registry item for a site composed in the builder. `c` is the compressed config. */
export const GET = async (request: NextRequest) => {
  if (!BUILDER_ENABLED) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const raw = request.nextUrl.searchParams.get("c");
  if (!raw || raw.length > 60_000) {
    return NextResponse.json({ error: "Missing or oversized config" }, { status: 400 });
  }
  try {
    const bytes = Buffer.from(raw.replace(/-/g, "+").replace(/_/g, "/"), "base64");
    const payload = sanitize(JSON.parse(inflateRawSync(bytes, { maxOutputLength: 400_000 }).toString("utf8")));
    if (!payload) {
      return NextResponse.json({ error: "Invalid config" }, { status: 400 });
    }
    return NextResponse.json(await buildSite(payload), { headers: { "Access-Control-Allow-Origin": "*" } });
  } catch {
    return NextResponse.json({ error: "Could not read config" }, { status: 400 });
  }
};
