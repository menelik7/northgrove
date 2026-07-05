import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WhatWeDo } from "@/components/WhatWeDo";
import { Products } from "@/components/Products";
import { Founder } from "@/components/Founder";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { getDictionary } from "./dictionaries";
import { hasLocale } from "./i18n-config";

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

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Header dict={dict} locale={lang} />
      <main id="top">
        <Hero dict={dict} />
        <WhatWeDo dict={dict} />
        <Products dict={dict} />
        <Founder dict={dict} />
        <Contact dict={dict} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
