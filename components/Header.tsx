import { Container } from "./Container";
import { Logomark } from "./Logomark";
import { LocaleSwitcher } from "./LocaleSwitcher";
import type { Dictionary } from "@/app/[lang]/dictionaries/en";
import type { Locale } from "@/app/[lang]/i18n-config";

export function Header({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/8 bg-paper/82 backdrop-blur-[12px]">
      <Container className="flex h-[72px] items-center justify-between">
        <a href="#top" className="flex items-center gap-[11px] text-ink">
          <span className="inline-flex text-pine">
            <Logomark size={26} />
          </span>
          <span className="text-[19px] font-bold tracking-[-0.02em]">
            Northgrove
          </span>
        </a>
        <nav className="flex items-center gap-[26px]">
          <div className="flex items-center gap-[34px] max-md:hidden">
            <a
              href="#what"
              className="text-[15px] font-medium text-body transition-colors hover:text-ink"
            >
              {dict.nav.whatWeDo}
            </a>
            <a
              href="#products"
              className="text-[15px] font-medium text-body transition-colors hover:text-ink"
            >
              {dict.nav.products}
            </a>
            <a
              href="#founder"
              className="text-[15px] font-medium text-body transition-colors hover:text-ink"
            >
              {dict.nav.founder}
            </a>
          </div>
          <LocaleSwitcher locale={locale} />
          <a
            href="#contact"
            className="rounded-[8px] bg-pine px-[19px] py-[9px] text-[15px] font-semibold text-paper shadow-[0_4px_12px_rgba(31,74,58,0.22)] transition-[background-color,box-shadow] hover:bg-pine-dark hover:shadow-[0_6px_18px_rgba(31,74,58,0.30)] max-md:hidden"
          >
            {dict.nav.contact}
          </a>
        </nav>
      </Container>
    </header>
  );
}
