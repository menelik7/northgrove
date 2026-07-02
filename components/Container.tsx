import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-[1140px] px-10 max-md:px-[22px] ${className}`}>
      {children}
    </div>
  );
}
