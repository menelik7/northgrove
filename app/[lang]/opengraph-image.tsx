import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getDictionary } from "./dictionaries";
import { LOCALES, hasLocale } from "./i18n-config";

// Branded social-share card, generated in-code (mirrors the Lumivita approach).
// Pine ground, light logomark + Schibsted Grotesk wordmark, localized eyebrow
// and tagline pulled from the dictionary. Next auto-injects og:image +
// twitter:image (via fallback) for each locale route.
const size = { width: 1200, height: 630 };
const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

// `alt` is localized per route, so it lives here rather than in a static `alt`
// export (which can't read `params`). Note: params is a plain object in
// generateImageMetadata — only the component below receives it as a promise.
export function generateImageMetadata({
  params,
}: {
  params: { lang: string };
}) {
  const dict = getDictionary(hasLocale(params.lang) ? params.lang : "en");
  return [
    {
      id: "og",
      alt: `Northgrove — ${dict.hero.eyebrow}`,
      size,
      contentType,
    },
  ];
}

// readFile returns a Buffer that may view a pooled allocation; copy into an
// exact-size ArrayBuffer so satori parses the font cleanly.
async function loadFont(file: string): Promise<ArrayBuffer> {
  const buf = await readFile(join(process.cwd(), "app", "og-fonts", file));
  return new Uint8Array(buf).buffer;
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(hasLocale(lang) ? lang : "en");

  const [medium, bold] = await Promise.all([
    loadFont("SchibstedGrotesk-500.woff"),
    loadFont("SchibstedGrotesk-700.woff"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 100px",
          backgroundColor: "#1f4a3a",
          fontFamily: "Schibsted",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: 6,
            color: "rgba(244,246,243,0.62)",
            marginBottom: 46,
          }}
        >
          {dict.hero.eyebrow.toUpperCase()}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          {/* Light logomark (two triangles), viewBox 0 0 26 26 */}
          <svg width="94" height="94" viewBox="0 0 26 26">
            <path d="M6 20.5 L9.4 10 L12.8 20.5 Z" fill="#f4f6f3" />
            <path
              d="M12.5 20.5 L16.5 5.5 L20.5 20.5 Z"
              fill="#f4f6f3"
              opacity="0.62"
            />
          </svg>
          <div
            style={{
              display: "flex",
              fontSize: 130,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1,
              color: "#f4f6f3",
            }}
          >
            Northgrove
          </div>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 42,
            maxWidth: 860,
            fontSize: 40,
            fontWeight: 500,
            lineHeight: 1.25,
            textAlign: "center",
            color: "rgba(244,246,243,0.82)",
          }}
        >
          {dict.hero.title}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Schibsted", data: medium, weight: 500, style: "normal" },
        { name: "Schibsted", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
