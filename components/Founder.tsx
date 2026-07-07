import Image from "next/image";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import type { Dictionary } from "@/app/[lang]/dictionaries/en";

// Name and links are identical across locales, so they're hardcoded here; the
// eyebrow, heading, role, and bio come from the dictionary. Per the handoff, the
// photo is the one place a drop shadow is allowed.
export function Founder({ dict }: { dict: Dictionary }) {
  const t = dict.founder;
  return (
    <section
      id="founder"
      className="border-t border-ink/8 py-[112px] max-md:py-[88px]"
    >
      <Container>
        <Eyebrow className="mb-4">{t.eyebrow}</Eyebrow>
        <h2 className="mb-[56px] max-w-[22ch] text-[34px] font-bold leading-[1.15] tracking-[-0.025em]">
          {t.heading}
        </h2>
        <div className="grid grid-cols-[340px_1fr] items-start gap-[60px] max-md:grid-cols-1 max-md:gap-8">
          <div className="relative aspect-[433/500] w-full overflow-hidden rounded-[16px] border border-ink/8 shadow-[0_2px_6px_rgba(28,35,33,0.05),0_26px_56px_rgba(28,35,33,0.18)] max-md:max-w-[300px]">
            <Image
              src="/images/menelik.png"
              alt="Menelik Tefera, Founder & CEO of Northgrove AS"
              fill
              sizes="(max-width: 820px) 300px, 340px"
              className="object-cover object-top"
            />
          </div>
          <div className="max-w-[58ch]">
            <h3 className="mb-[6px] mt-[2px] text-[26px] font-bold tracking-[-0.02em]">
              Menelik Tefera
            </h3>
            <div className="mb-[26px] text-[15px] font-semibold text-pine">
              {t.role}
            </div>
            <p className="mb-8 text-pretty text-[17px] leading-[1.65] text-body">
              {t.bio}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://meneliktefera.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[9px] border border-ink/18 px-[18px] py-[10px] text-[15px] font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-ink/3"
              >
                meneliktefera.com
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M7 17L17 7M9 7h8v8"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/menelik-tefera/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[9px] border border-ink/18 px-[18px] py-[10px] text-[15px] font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-ink/3"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M4.98 3.5A2.5 2.5 0 0 0 2.5 6 2.5 2.5 0 0 0 5 8.5 2.5 2.5 0 0 0 7.5 6 2.5 2.5 0 0 0 4.98 3.5zM3 9.5h4V21H3zM10 9.5h3.8v1.57h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.3c0-1.26-.02-2.9-1.9-2.9-1.9 0-2.2 1.4-2.2 2.8V21h-4z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
