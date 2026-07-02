import { Container } from "./Container";
import { Logomark } from "./Logomark";

export function Header() {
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
        <nav className="flex items-center gap-[34px]">
          <div className="flex items-center gap-[34px] max-md:hidden">
            <a
              href="#what"
              className="text-[15px] font-medium text-body transition-colors hover:text-ink"
            >
              What we do
            </a>
            <a
              href="#products"
              className="text-[15px] font-medium text-body transition-colors hover:text-ink"
            >
              Products
            </a>
          </div>
          <a
            href="#contact"
            className="rounded-[8px] bg-pine px-[19px] py-[9px] text-[15px] font-semibold text-paper transition-colors hover:bg-pine-dark"
          >
            Contact
          </a>
        </nav>
      </Container>
    </header>
  );
}
