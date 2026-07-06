"use client";

import type { Locale } from "@/app/[lang]/i18n-config";

// Segmented EN/NO control per the handoff: a bordered pill box, the active
// locale filled pine, the inactive transparent. Always visible (incl. mobile).
//
// English canonical is "/", Nynorsk is "/no". Toggling MUST be a full-page
// navigation, not a Next <Link> soft nav: "/" is a proxy-branched route
// (rewrite → /en, or redirect → /no when NEXT_LOCALE=no). <Link> prefetches "/"
// with the *current* cookie, so clicking EN from /no resolved to a stale
// redirect back to /no — i.e. nothing happened. We set the cookie first, then
// hard-navigate so the proxy re-runs against the just-written choice.

const OPTIONS: { code: Locale; label: string; href: string }[] = [
	{ code: "en", label: "EN", href: "/" },
	{ code: "no", label: "NO", href: "/no" },
];

// Module scope on purpose: writing document.cookie inside the component trips
// the React Compiler's immutability lint. This is a plain event-handler side
// effect, so it lives outside the render function.
function selectLocale(option: (typeof OPTIONS)[number]) {
	document.cookie = `NEXT_LOCALE=${option.code}; path=/; max-age=31536000; samesite=lax`;
	window.location.assign(option.href);
}

export function LocaleSwitcher({ locale }: { locale: Locale }) {
	return (
		<div
			role="group"
			aria-label="Language"
			className="inline-flex overflow-hidden rounded-lg border border-ink/18"
		>
			{OPTIONS.map((option) => {
				const active = locale === option.code;
				return (
					<a
						key={option.code}
						href={option.href}
						onClick={(event) => {
							event.preventDefault();
							selectLocale(option);
						}}
						aria-current={active ? "true" : undefined}
						className={`px-3 py-1.75 text-[13px] font-semibold transition-colors ${
							active
								? "bg-pine text-paper"
								: "text-body hover:text-ink hover:bg-ink/3"
						}`}
					>
						{option.label}
					</a>
				);
			})}
		</div>
	);
}
