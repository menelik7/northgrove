// Nynorsk dictionary. Must match the shape of `en` exactly (enforced by the
// `Dictionary` type). Nynorsk — not Bokmål — is deliberate: the corporate site
// leans into local Sunnfjord/Vestland rootedness. (The Grovbite app itself
// speaks Bokmål; that mismatch is intentional.)

import type { Dictionary } from "./en";

export const nn: Dictionary = {
  meta: {
    title: "Northgrove — Vi byggjer og driftar programvare og digitale produkt",
    // metaDesc mirrors the hero subhead, per the handoff.
    description:
      "Eit norsk programvareselskap. Vi designar appar, SaaS og digitale verktøy frå grunnen av, og gjev ut produkt folk brukar kvar dag.",
  },
  nav: {
    whatWeDo: "Det vi gjer",
    products: "Produkt",
    founder: "Grunnleggjar",
    contact: "Kontakt",
  },
  hero: {
    eyebrow: "Norsk programvareselskap",
    title: "Vi byggjer og driftar programvare og digitale produkt.",
    body: "Eit norsk programvareselskap. Vi designar appar, SaaS og digitale verktøy frå grunnen av, og gjev ut produkt folk brukar kvar dag.",
    ctaProducts: "Sjå produkta våre",
    ctaContact: "Ta kontakt",
  },
  what: {
    eyebrow: "Det vi gjer",
    heading: "Frå første idé til eit produkt som held fram med å levere.",
    cards: {
      product: {
        title: "Produktutvikling",
        body: "Vi designar og byggjer programvare, mobilappar og SaaS heile vegen, frå første idé til eit ferdig produkt folk brukar kvar dag.",
      },
      operate: {
        title: "Drift og vekst",
        body: "Vi leverer ikkje og forsvinn. Vi driftar og utviklar det vi byggjer, og held produkta stabile medan dei veks.",
      },
      ai: {
        title: "KI i praksis",
        body: "Vi byggjer KI inn i produkta våre der det gjer nytte for seg, og gjer modellar om til funksjonar folk faktisk tek i bruk.",
      },
    },
  },
  products: {
    eyebrow: "Første produkt",
    body: "Northgrove byggjer og gjev ut sine eigne produkt. Det første er Grovbite, ein smart app for måltidsplanlegging og handleliste som gjer veka si matlaging om til ein plan du faktisk klarar å følgje.",
    cta: "Gå til grovbite.com",
  },
  founder: {
    eyebrow: "Grunnleggjar",
    heading: "Personen bak Northgrove.",
    role: "Grunnleggjar og dagleg leiar, Northgrove AS",
    bio: "Northgrove er grunnlagt og driven av Menelik Tefera, ein programvareutviklar som byggjer produkt heile vegen. Han har designa, bygd og lansert Grovbite sjølv: appane, backend-en og KI-en bak dei. Før han grunnla Northgrove jobba han som utviklar i norsk bank. Han held til i Førde, på Vestlandet.",
  },
  contact: {
    heading: "Samarbeid med Northgrove.",
    body: "Spørsmål, samarbeid eller presse. Vi høyrer gjerne frå deg.",
  },
  footer: {
    address: "Tångane 13, 6812 Førde, Noreg",
  },
};
