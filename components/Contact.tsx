import { Container } from "./Container";
import type { Dictionary } from "@/app/[lang]/dictionaries/en";

export function Contact({ dict }: { dict: Dictionary }) {
  const t = dict.contact;
  return (
    <section id="contact" className="border-t border-ink/8 py-[128px]">
      <Container className="text-center">
        <h2 className="mb-5 text-[48px] font-bold leading-[1.06] tracking-[-0.03em] max-md:text-[36px]">
          {t.heading}
        </h2>
        <p className="mb-9 text-[19px] leading-[1.55] text-body">{t.body}</p>
        <a
          href="mailto:admin@northgrove.io"
          className="inline-flex items-center gap-[11px] border-b-2 border-pine/25 pb-1 text-[22px] font-bold tracking-[-0.02em] text-pine transition-colors hover:border-pine"
        >
          admin@northgrove.io
        </a>
      </Container>
    </section>
  );
}
