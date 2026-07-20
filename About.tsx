import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-tight transition-[transform,background-color,color,border-color,box-shadow] duration-300 ease-out outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap select-none";

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-6 text-[14px]",
  lg: "h-14 px-8 text-[15px]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-[color:var(--ink)] text-white border border-[color:var(--ink)] shadow-[0_10px_30px_-14px_oklch(0.14_0.03_254_/_0.55)] hover:bg-accent hover:border-accent hover:shadow-[0_18px_40px_-14px_oklch(0.55_0.11_250_/_0.55)] hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-transparent text-foreground border border-border hover:border-[color:var(--ink)] hover:bg-[color:var(--ink)] hover:text-white",
  ghost:
    "bg-transparent text-foreground hover:bg-foreground/5",
  light:
    "bg-white text-[color:var(--ink)] border border-white/60 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.4)] hover:bg-accent hover:text-white hover:border-accent hover:-translate-y-0.5 active:translate-y-0",
};

function Arrow() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
    >
      <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type CommonProps = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
};

export function Btn({
  variant = "primary",
  size = "md",
  withArrow = false,
  children,
  className = "",
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      <span>{children}</span>
      {withArrow && <Arrow />}
    </button>
  );
}

export function BtnLink({
  variant = "primary",
  size = "md",
  withArrow = false,
  children,
  className = "",
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      <span>{children}</span>
      {withArrow && <Arrow />}
    </a>
  );
}
