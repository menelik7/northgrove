import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const TITLE = "Northgrove AS — Software & digital products";
const DESCRIPTION =
  "Northgrove AS is a Norwegian software company. We build and operate apps, SaaS, and digital products from the ground up.";

export const metadata: Metadata = {
  metadataBase: new URL("https://northgrove.io"),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en",
    url: "https://northgrove.io",
    siteName: "Northgrove",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#1f4d3a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-paper text-ink antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
