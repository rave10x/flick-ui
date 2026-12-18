import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { height: 630, width: 1200 };
export const OG_CONTENT_TYPE = "image/png";

export type OgBackdrop = "home" | "component";

export interface OgCardOptions {
  backdrop?: OgBackdrop;
  badge: string;
  command: string;
  description: string;
  eyebrow?: string;
  title: string;
}

const FONT_DIR = path.join(process.cwd(), "lib/og/fonts");
const OG_DIR = path.join(process.cwd(), "public/og");

let assetsPromise: Promise<{
  componentBackdrop: string;
  dmSansBold: Buffer;
  dmSansMedium: Buffer;
  geistMonoMedium: Buffer;
  homeBackdrop: string;
}> | null = null;

const loadAssets = () => {
  if (!assetsPromise) {
    assetsPromise = Promise.all([
      readFile(path.join(FONT_DIR, "dm-sans-bold.ttf")),
      readFile(path.join(FONT_DIR, "dm-sans-medium.ttf")),
      readFile(path.join(FONT_DIR, "geist-mono-medium.ttf")),
      readFile(path.join(OG_DIR, "home-backdrop.jpg")),
      readFile(path.join(OG_DIR, "component-backdrop.jpg")),
    ]).then(([dmSansBold, dmSansMedium, geistMonoMedium, homeJpg, compJpg]) => ({
      componentBackdrop: `data:image/jpeg;base64,${compJpg.toString("base64")}`,
      dmSansBold,
      dmSansMedium,
      geistMonoMedium,
      homeBackdrop: `data:image/jpeg;base64,${homeJpg.toString("base64")}`,
    }));
  }
  return assetsPromise;
};

const truncateDescription = (text: string, maxLength = 148) => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) {
    return clean;
  }
  const sliced = clean.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trimEnd()}…`;
};

export async function renderOgCard({
  backdrop = "component",
  badge,
  command,
  description,
  eyebrow,
  title,
}: OgCardOptions) {
  const assets = await loadAssets();
  const backgroundSrc =
    backdrop === "home" ? assets.homeBackdrop : assets.componentBackdrop;
  const shortDesc = truncateDescription(description);
  const titleSize = title.length > 26 ? 48 : title.length > 18 ? 54 : 62;

  return new ImageResponse(
    (
      <div
        style={{
          backgroundColor: "#070b13",
          color: "#f8fafc",
          display: "flex",
          fontFamily: '"DM Sans"',
          height: "100%",
          overflow: "hidden",
          position: "relative",
          width: "100%",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          height={OG_SIZE.height}
          src={backgroundSrc}
          style={{
            height: "100%",
            left: 0,
            objectFit: "cover",
            position: "absolute",
            top: 0,
            width: "100%",
          }}
          width={OG_SIZE.width}
        />

        {/* Directional readability scrim preserving right-side glass sculpture */}
        <div
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(6, 10, 18, 0.94) 0%, rgba(6, 10, 18, 0.82) 52%, rgba(6, 10, 18, 0.18) 100%)",
            display: "flex",
            height: "100%",
            left: 0,
            position: "absolute",
            top: 0,
            width: "100%",
          }}
        />

        {/* Subtle inner border */}
        <div
          style={{
            border: "1px solid rgba(148, 163, 184, 0.16)",
            display: "flex",
            height: "100%",
            left: 0,
            position: "absolute",
            top: 0,
            width: "100%",
          }}
        />

        {/* Foreground content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "space-between",
            padding: "56px 64px",
            position: "relative",
            width: "100%",
          }}
        >
          {/* Top brand & category bar */}
          <div
            style={{
              alignItems: "center",
              display: "flex",
              gap: "16px",
            }}
          >
            <div
              style={{
                alignItems: "center",
                display: "flex",
                gap: "12px",
              }}
            >
              <svg height="36" viewBox="0 0 24 24" width="36">
                <rect fill="#2563eb" height="24" rx="7" width="24" />
                <path
                  d="M7 6h9M7 12h6M7 18h3"
                  stroke="#ffffff"
                  strokeLinecap="round"
                  strokeWidth="2.2"
                />
              </svg>
              <span
                style={{
                  color: "#f8fafc",
                  fontSize: 26,
                  fontWeight: 700,
                  letterSpacing: "-0.025em",
                }}
              >
                Flick UI
              </span>
            </div>

            <div
              style={{
                backgroundColor: "rgba(37, 99, 235, 0.18)",
                border: "1px solid rgba(96, 165, 250, 0.36)",
                borderRadius: 9999,
                color: "#93c5fd",
                display: "flex",
                alignItems: "center",
                fontFamily: '"Geist Mono"',
                fontSize: 16,
                fontWeight: 500,
                gap: "8px",
                padding: "7px 16px",
              }}
            >
              <div
                style={{
                  backgroundColor: "#3b82f6",
                  borderRadius: 9999,
                  height: 8,
                  width: 8,
                }}
              />
              <span>{badge}</span>
            </div>
          </div>

          {/* Title & short description */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              maxWidth: 710,
            }}
          >
            {eyebrow ? (
              <span
                style={{
                  color: "#60a5fa",
                  fontFamily: '"Geist Mono"',
                  fontSize: 16,
                  fontWeight: 500,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                {eyebrow}
              </span>
            ) : null}

            <div
              style={{
                color: "#ffffff",
                display: "flex",
                fontSize: titleSize,
                fontWeight: 700,
                letterSpacing: "-0.04em",
                lineHeight: 1.06,
              }}
            >
              {title}
            </div>

            <div
              style={{
                color: "rgba(226, 232, 240, 0.84)",
                display: "flex",
                fontSize: 24,
                fontWeight: 500,
                lineHeight: 1.45,
              }}
            >
              {shortDesc}
            </div>
          </div>

          {/* Bottom CLI command pill */}
          <div
            style={{
              alignItems: "center",
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div
              style={{
                alignItems: "center",
                backgroundColor: "rgba(10, 15, 28, 0.86)",
                border: "1px solid rgba(148, 163, 184, 0.24)",
                borderRadius: 14,
                boxShadow: "0 16px 40px rgba(0, 0, 0, 0.45)",
                display: "flex",
                fontFamily: '"Geist Mono"',
                fontSize: 19,
                fontWeight: 500,
                gap: "12px",
                padding: "13px 22px",
              }}
            >
              <span style={{ color: "#3b82f6" }}>$</span>
              <span style={{ color: "#e2e8f0" }}>{command}</span>
            </div>

            <div
              style={{
                backgroundColor: "rgba(10, 15, 28, 0.72)",
                border: "1px solid rgba(148, 163, 184, 0.2)",
                borderRadius: 9999,
                color: "rgba(226, 232, 240, 0.78)",
                display: "flex",
                fontFamily: '"Geist Mono"',
                fontSize: 16,
                fontWeight: 500,
                padding: "8px 16px",
              }}
            >
              flick-ui.vercel.app
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        {
          data: assets.dmSansMedium,
          name: "DM Sans",
          style: "normal",
          weight: 500,
        },
        {
          data: assets.dmSansBold,
          name: "DM Sans",
          style: "normal",
          weight: 700,
        },
        {
          data: assets.geistMonoMedium,
          name: "Geist Mono",
          style: "normal",
          weight: 500,
        },
      ],
    }
  );
}
