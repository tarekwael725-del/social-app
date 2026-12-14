import { LoaderCircle } from "lucide-react";
import { cn } from "../../lib/cn";

export default function Spinner({ className }) {
  return <LoaderCircle aria-hidden="true" className={cn("size-4 animate-spin", className)} />;
}
