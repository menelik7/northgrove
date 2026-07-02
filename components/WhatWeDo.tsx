import type { ReactNode } from "react";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";

type Service = { title: string; body: string; icon: ReactNode };

const services: Service[] = [
  {
    title: "Product development",
    body: "We design and build software, mobile apps, and SaaS platforms end to end — from first concept to shipped product.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect
          x="3.5"
          y="3.5"
          width="17"
          height="17"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M8 12h8M12 8v8"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Operation & reliability",
    body: "We don't just ship and leave. We run and maintain what we build, keeping products dependable as they grow.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    title: "Technology advisory",
    body: "Practical IT consulting for teams that need senior engineering judgement on architecture, tooling, and delivery.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 18l5-5 3 3 8-8"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 8h5v5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function WhatWeDo() {
  return (
    <section id="what" className="border-t border-ink/8 py-[112px] max-md:py-[88px]">
      <Container>
        <Eyebrow className="mb-4">What we do</Eyebrow>
        <h2 className="mb-[56px] max-w-[22ch] text-[34px] font-bold leading-[1.15] tracking-[-0.025em]">
          From first concept to a product that keeps running.
        </h2>
        <div className="grid grid-cols-3 gap-6 max-md:grid-cols-1">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-[14px] border border-ink/8 bg-card px-[30px] py-8"
            >
              <div className="mb-[22px] flex h-10 w-10 items-center justify-center rounded-[9px] bg-pine/8 text-pine">
                {s.icon}
              </div>
              <h3 className="mb-3 text-[19px] font-bold tracking-[-0.01em]">
                {s.title}
              </h3>
              <p className="text-[15.5px] leading-[1.6] text-body">{s.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
