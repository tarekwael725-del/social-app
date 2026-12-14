import { CircularProgress } from "react-loader-spinner";

export default function Loader({ fullScreen = false }) {
  return (
    <div
      role="status"
      className={`flex items-center justify-center ${fullScreen ? "min-h-screen" : "min-h-[60vh]"}`}
    >
      <CircularProgress
        height="48"
        width="48"
        color="#ec4899"
        ariaLabel="Loading"
        visible
        strokeWidth={3}
        animationDuration={1}
      />
    </div>
  );
}
