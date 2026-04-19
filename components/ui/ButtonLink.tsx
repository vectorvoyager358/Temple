import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary:
    "bg-gold-300 text-earth-900 shadow-sm hover:bg-gold-400 active:translate-y-px",
  secondary:
    "border border-saffron-500/35 bg-white/60 text-saffron-600 backdrop-blur hover:border-saffron-500/60 hover:bg-cream-100",
  ghost:
    "text-earth-800 underline-offset-4 hover:underline border border-transparent",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
