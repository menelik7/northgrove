import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import { GrovbitePhones } from "./GrovbitePhones";
import type { Dictionary } from "@/app/[lang]/dictionaries/en";

export function Products({ dict }: { dict: Dictionary }) {
  const t = dict.products;
  return (
    <section
      id="products"
      className="border-t border-ink/8 bg-panel py-[112px] max-md:py-[88px]"
    >
      <Container>
        <div className="grid grid-cols-2 items-center gap-16 rounded-[20px] border border-ink/8 bg-card p-14 max-md:grid-cols-1 max-md:gap-10 max-md:p-10">
          <div>
            <Eyebrow className="mb-[18px]">{t.eyebrow}</Eyebrow>
            <h2 className="mb-5 text-[44px] font-bold leading-[1.05] tracking-[-0.03em]">
              Grovbite
            </h2>
            <p className="mb-8 max-w-[46ch] text-pretty text-[17px] leading-[1.62] text-body">
              {t.body}
            </p>
            <a
              href="https://grovbite.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[9px] rounded-[9px] bg-pine px-6 py-[13px] text-[16px] font-semibold text-paper transition-colors hover:bg-pine-dark"
            >
              {t.cta}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 17L17 7M9 7h8v8"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
          <GrovbitePhones />
        </div>
      </Container>
    </section>
  );
}
