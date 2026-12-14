import { cn } from "../../lib/cn";

/** Grey placeholder with a moving shimmer, shown while content loads. */
export default function Skeleton({ className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-shimmer rounded-lg bg-[length:200%_100%]",
        "bg-[linear-gradient(90deg,var(--color-default)_25%,var(--color-default-hover)_50%,var(--color-default)_75%)]",
        className
      )}
    />
  );
}
