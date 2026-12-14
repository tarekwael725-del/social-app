import { useEffect, useMemo } from "react";

// Builds a preview URL for a File and releases it when the file changes.
export function useObjectUrl(file) {
  const url = useMemo(() => (file instanceof Blob ? URL.createObjectURL(file) : null), [file]);

  useEffect(() => {
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [url]);

  return url;
}
