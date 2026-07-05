// Locale config. Kept free of any server-only imports so it can be shared by
// the proxy (edge), the layout (server), and the LocaleSwitcher (client).
//
// Route segment values are "en" and "no". The BCP-47 tag we put on <html lang>
// and hreflang is derived via HTML_LANG — note "no" (route) maps to "nn"
// (Nynorsk), since the Norwegian copy is Nynorsk, not Bokmål.

export const LOCALES = ["en", "no"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const HTML_LANG: Record<Locale, string> = { en: "en", no: "nn" };

export function hasLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
