import { cn } from "../../lib/cn";

export default function Card({ as: Component = "div", className, ...props }) {
  return (
    <Component
      className={cn("rounded-2xl border border-border bg-surface text-surface-foreground shadow-sm", className)}
      {...props}
    />
  );
}
