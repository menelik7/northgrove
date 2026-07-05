import { Eyebrow } from "./Eyebrow";
import type { Dictionary } from "@/app/[lang]/dictionaries/en";

export function Hero({ dict }: { dict: Dictionary }) {
  const t = dict.hero;
  return (
    <section className="mx-auto max-w-[1140px] px-10 pb-[120px] pt-[128px] max-md:px-[22px] max-md:py-[84px]">
      <div className="max-w-[860px]">
        <Eyebrow dot className="mb-[26px]">
          {t.eyebrow}
        </Eyebrow>
        <h1 className="mb-[26px] max-w-[15ch] text-balance text-[66px] font-bold leading-[1.02] tracking-[-0.035em] max-md:text-[40px] max-md:leading-[1.06] max-sm:text-[33px]">
          {t.title}
        </h1>
        <p className="mb-10 max-w-[60ch] text-pretty text-[20px] leading-[1.55] text-body max-md:text-[17px]">
          {t.body}
        </p>
        <div className="flex gap-[14px] max-md:flex-wrap">
          <a
            href="#products"
            className="rounded-[9px] bg-pine px-[26px] py-[14px] text-[16px] font-semibold text-paper transition-colors hover:bg-pine-dark max-sm:w-full max-sm:text-center"
          >
            {t.ctaProducts}
          </a>
          <a
            href="#contact"
            className="rounded-[9px] border border-ink/18 px-[26px] py-[14px] text-[16px] font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-ink/3 max-sm:w-full max-sm:text-center"
          >
            {t.ctaContact}
          </a>
        </div>
      </div>
    </section>
  );
}
