import { Container } from "./Container";
import { Logomark } from "./Logomark";
import type { Dictionary } from "@/app/[lang]/dictionaries/en";

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-ink/10 bg-panel">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-[44px]">
        <div className="flex items-center gap-[10px] text-ink">
          <span className="inline-flex text-pine">
            <Logomark size={20} />
          </span>
          <span className="text-[16px] font-bold tracking-[-0.02em]">
            Northgrove AS
          </span>
        </div>
        <div className="flex flex-wrap gap-x-[26px] gap-y-2 text-[14px] text-muted">
          <span>Org.nr 938 021 422</span>
          <span>{dict.footer.address}</span>
          <a
            href="mailto:admin@northgrove.io"
            className="text-muted transition-colors hover:text-pine"
          >
            admin@northgrove.io
          </a>
        </div>
      </Container>
    </footer>
  );
}
