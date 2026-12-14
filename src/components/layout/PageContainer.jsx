import { cn } from "../../lib/cn";

/** Centered content column with consistent padding on every page. */
export default function PageContainer({ className, children }) {
  return <div className={cn("mx-auto w-full max-w-2xl px-3 py-4 sm:px-4 sm:py-6 lg:py-8", className)}>{children}</div>;
}
