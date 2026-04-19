import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  /** Extra top offset for in-page anchors under the sticky navbar */
  scrollMarginClassName?: string;
};

export function Section({
  id,
  children,
  className = "",
  scrollMarginClassName = "scroll-mt-28",
}: SectionProps) {
  return (
    <section id={id} className={`${scrollMarginClassName} ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
