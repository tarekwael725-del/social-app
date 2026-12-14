import { WifiOff } from "lucide-react";
import { useNetworkState } from "react-use";
import { cn } from "../../lib/cn";

// Plain CSS transition on purpose: this component is in the main bundle,
// so it stays light and doesn't pull in the animation library.
export default function OfflineBanner() {
  const { online } = useNetworkState();
  const offline = online === false;

  return (
    <div
      role="status"
      aria-hidden={!offline}
      className={cn(
        "fixed inset-x-0 top-0 z-[100] flex items-center justify-center gap-2 bg-danger py-2 text-sm font-medium text-danger-foreground transition-transform duration-300",
        offline ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <WifiOff className="size-4" /> You are offline. Some features may not work.
    </div>
  );
}
