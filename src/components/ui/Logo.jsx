import { cn } from "../../lib/cn";
import { APP_NAME } from "../../lib/config";

export function LogoMark({ className }) {
  return <img src="/favicon.svg" alt="" aria-hidden="true" className={cn("size-9 rounded-xl", className)} />;
}

export default function Logo({ className, showText = true }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      {showText && <span className="text-xl font-extrabold tracking-tight text-brand-gradient">{APP_NAME}</span>}
    </span>
  );
}
