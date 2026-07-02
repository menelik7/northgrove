import type { ReactNode } from "react";

// Small uppercase section label in pine. Optional leading dot (used on the hero).
export function Eyebrow({
  children,
  dot = false,
  className = "",
}: {
  children: ReactNode;
  dot?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.04em] text-pine ${className}`}
    >
      {dot && (
        <span className="inline-block h-[7px] w-[7px] rounded-full bg-pine" />
      )}
      {children}
    </div>
  );
}
