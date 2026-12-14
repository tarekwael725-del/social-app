import { Toaster as SonnerToaster } from "sonner";
import { useTheme } from "../../hooks/useTheme";

/** Toast notifications that follow the current light/dark theme. */
export default function Toaster() {
  const { resolvedTheme } = useTheme();

  return (
    <SonnerToaster
      theme={resolvedTheme}
      position="top-center"
      richColors
      closeButton
      toastOptions={{ className: "font-sans rounded-xl!" }}
    />
  );
}
