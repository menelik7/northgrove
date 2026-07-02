import Image from "next/image";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";

export function Products() {
  return (
    <section
      id="products"
      className="border-t border-ink/8 bg-panel py-[112px] max-md:py-[88px]"
    >
      <Container>
        <div className="grid grid-cols-2 items-center gap-16 rounded-[20px] border border-ink/8 bg-card p-14 max-md:grid-cols-1 max-md:gap-10 max-md:p-10">
          <div>
            <Eyebrow className="mb-[18px]">First product</Eyebrow>
            <h2 className="mb-5 text-[44px] font-bold leading-[1.05] tracking-[-0.03em]">
              Grovbite
            </h2>
            <p className="mb-8 max-w-[46ch] text-pretty text-[17px] leading-[1.62] text-body">
              Northgrove builds and publishes its own products. The first is
              Grovbite — a smart meal-planning and grocery app that turns the
              week&apos;s cooking into a plan you can actually follow.
            </p>
            <a
              href="https://grovbite.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[9px] rounded-[9px] bg-pine px-6 py-[13px] text-[16px] font-semibold text-paper transition-colors hover:bg-pine-dark"
            >
              Visit grovbite.com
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
          <div className="relative flex min-h-[380px] items-end justify-center overflow-hidden rounded-[14px] border border-ink/8 bg-[linear-gradient(158deg,#26543f_0%,#16352a_100%)] p-[44px_44px_0] max-md:order-first max-md:min-h-[260px]">
            <Image
              src="/images/grovbite-app.png"
              alt="Grovbite meal-planning app"
              width={1320}
              height={2868}
              sizes="(max-width: 820px) 80vw, 268px"
              className="block h-auto w-full max-w-[268px] rounded-t-[32px] shadow-[0_26px_64px_rgba(0,0,0,0.36)]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
