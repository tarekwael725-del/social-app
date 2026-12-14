import { cn } from "../../lib/cn";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap transition-all duration-200 select-none " +
  "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

const variants = {
  primary: "bg-accent text-accent-foreground hover:bg-accent-hover shadow-sm",
  gradient: "bg-brand-gradient text-white shadow-md shadow-brand-from/25 hover:shadow-lg hover:shadow-brand-from/30 hover:brightness-110",
  secondary: "bg-default text-foreground hover:bg-default-hover",
  outline: "border border-border bg-surface text-foreground hover:bg-surface-hover",
  ghost: "text-foreground hover:bg-default",
  danger: "bg-danger text-danger-foreground hover:bg-danger-hover",
};

const sizes = {
  sm: "h-8 px-3 text-xs rounded-lg",
  md: "h-10 px-4 text-sm rounded-xl",
  lg: "h-12 px-6 text-base rounded-xl",
  icon: "size-10 rounded-full",
  "icon-sm": "size-8 rounded-full",
};

/**
 * Returns the class string for a button look, so links can look like buttons:
 *   <Link className={buttonVariants({ variant: "secondary" })}>...</Link>
 */
export function buttonVariants({ variant = "primary", size = "md", className } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}
