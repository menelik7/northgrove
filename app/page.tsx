import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WhatWeDo } from "@/components/WhatWeDo";
import { Products } from "@/components/Products";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Northgrove AS",
  url: "https://northgrove.io",
  email: "admin@northgrove.io",
  logo: "https://northgrove.io/favicon/android-chrome-512.png",
  description:
    "Northgrove AS is a Norwegian software company that builds and operates apps, SaaS, and digital products from the ground up.",
  identifier: "938 021 422",
  foundingDate: "2026",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Tångane 13",
    postalCode: "6812",
    addressLocality: "Førde",
    addressCountry: "NO",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Header />
      <main id="top">
        <Hero />
        <WhatWeDo />
        <Products />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
