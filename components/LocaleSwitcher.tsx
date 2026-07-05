"use client";

import Link from "next/link";
import type { Locale } from "@/app/[lang]/i18n-config";

// Segmented EN/NO control per the handoff: a bordered pill box, the active
// locale filled pine, the inactive transparent. Always visible (incl. mobile).
// English canonical is "/", Nynorsk is "/no". Clicking writes the NEXT_LOCALE
// cookie so the proxy remembers the choice on the next visit to "/".

const OPTIONS: { code: Locale; label: string; href: string }[] = [
  { code: "en", label: "EN", href: "/" },
  { code: "no", label: "NO", href: "/no" },
];

function rememberLocale(locale: Locale) {
  document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function LocaleSwitcher({ locale }: { locale: Locale }) {
  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex overflow-hidden rounded-[8px] border border-ink/18"
    >
      {OPTIONS.map((option) => {
        const active = locale === option.code;
        return (
          <Link
            key={option.code}
            href={option.href}
            onClick={() => rememberLocale(option.code)}
            aria-pressed={active}
            className={`px-3 py-[7px] text-[13px] font-semibold transition-colors ${
              active
                ? "bg-pine text-paper"
                : "text-body hover:text-ink hover:bg-ink/3"
            }`}
          >
            {option.label}
          </Link>
        );
      })}
    </div>
  );
}
