// The Northgrove "grove/north" mark — two overlapping triangles (a short front
// peak + a taller, faded back peak). Inherits color via currentColor; wrap in a
// text-pine element. Sized 26px in the header, 20px in the footer.
export function Logomark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path d="M6 20.5 L9.4 10 L12.8 20.5 Z" fill="currentColor" />
      <path d="M12.5 20.5 L16.5 5.5 L20.5 20.5 Z" fill="currentColor" opacity="0.62" />
    </svg>
  );
}
