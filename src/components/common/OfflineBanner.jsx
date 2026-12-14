import { useNetworkState } from "react-use";

export default function OfflineBanner() {
  const { online } = useNetworkState();
  if (online !== false) return null;

  return (
    <div
      role="status"
      className="fixed top-0 left-0 w-full z-[100] bg-red-500 text-white text-center py-2 text-sm"
    >
      You are offline. Some features may not work until you reconnect.
    </div>
  );
}
