import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "../globals.css";
import { Analytics } from "@vercel/analytics/next";
import { getDictionary } from "./dictionaries";
import { HTML_LANG, LOCALES, hasLocale, type Locale } from "./i18n-config";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);

  // English is canonical at the site root "/"; Nynorsk at "/no".
  const canonical = lang === "en" ? "/" : "/no";

  return {
    metadataBase: new URL("https://northgrove.io"),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical,
      languages: {
        en: "/",
        nn: "/no",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      locale: HTML_LANG[lang],
      url: `https://northgrove.io${canonical === "/" ? "" : canonical}`,
      siteName: "Northgrove",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    icons: {
      icon: [
        { url: "/favicon/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon/favicon-32.png", type: "image/png", sizes: "32x32" },
        { url: "/favicon/favicon-16.png", type: "image/png", sizes: "16x16" },
      ],
      apple: [{ url: "/favicon/apple-touch-icon.png", sizes: "180x180" }],
    },
    manifest: "/favicon/site.webmanifest",
  };
}

export const viewport: Viewport = {
  themeColor: "#1f4a3a",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  // Fall back to "en" rather than notFound() here: this is the root layout, so
  // it must still render <html>/<body> to wrap the not-found page that page.tsx
  // triggers for an unknown locale.
  const htmlLang = HTML_LANG[lang as Locale] ?? "en";

  return (
    <html lang={htmlLang} className={schibsted.variable}>
      <body className="bg-paper text-ink antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
