// English dictionary. This is the source of truth for the shape of every other
// locale — the `Dictionary` type is derived from it, so `nn` must match it key
// for key. Only strings that differ between locales live here; proper nouns
// (Northgrove, Grovbite), the email, and the org.nr stay hardcoded in the
// components since they're identical everywhere.

export const en = {
  meta: {
    title: "Northgrove — We build and operate software and digital products",
    // metaDesc mirrors the hero subhead, per the handoff.
    description:
      "A Norwegian software company. We design apps, SaaS, and digital tools from the ground up, and we publish products people use every day.",
  },
  nav: {
    whatWeDo: "What we do",
    products: "Products",
    founder: "Founder",
    contact: "Contact",
  },
  hero: {
    eyebrow: "Norwegian software company",
    title: "We build and operate software and digital products.",
    body: "A Norwegian software company. We design apps, SaaS, and digital tools from the ground up, and we publish products people use every day.",
    ctaProducts: "See our products",
    ctaContact: "Get in touch",
  },
  what: {
    eyebrow: "What we do",
    heading: "From first concept to a product that keeps running.",
    cards: {
      product: {
        title: "Product development",
        body: "We design and build software, mobile apps, and SaaS end to end, from first concept to a product people use every day.",
      },
      operate: {
        title: "Operate & scale",
        body: "We don't ship and walk away. We run and grow what we build, keeping products dependable as they scale.",
      },
      ai: {
        title: "Applied AI",
        body: "We build AI into our products where it earns its place, turning models into features people actually reach for.",
      },
    },
  },
  products: {
    eyebrow: "First product",
    body: "Northgrove builds and publishes its own products. The first is Grovbite, a smart meal-planning and grocery app that turns the week's cooking into a plan you can actually follow.",
    cta: "Visit grovbite.com",
  },
  founder: {
    eyebrow: "Founder",
    heading: "The person behind Northgrove.",
    role: "Founder & CEO, Northgrove AS",
    bio: "Northgrove is founded and run by Menelik Tefera, a software engineer who builds products end to end. He designed, built, and shipped Grovbite himself: the apps, the backend, and the AI behind them. Before founding Northgrove he worked as a developer in Norwegian banking. He's based in Førde, on Norway's west coast.",
  },
  contact: {
    heading: "Work with Northgrove.",
    body: "Questions, partnerships, or press. We'd love to hear from you.",
  },
  footer: {
    address: "Tångane 13, 6812 Førde, Norway",
  },
};

export type Dictionary = typeof en;
