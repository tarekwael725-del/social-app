import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "../../lib/cn";

/** <img> that shows a neutral placeholder instead of a broken-image icon when loading fails. */
export default function SafeImage({ src, alt, className, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src) return null;

  if (failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={alt ? `${alt} (unavailable)` : "Image unavailable"}
        className={cn("flex aspect-video items-center justify-center gap-2 bg-default text-sm text-muted", className)}
      >
        <ImageOff className="size-5" /> Image unavailable
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setFailedSrc(src)} className={className} {...props} />;
}
