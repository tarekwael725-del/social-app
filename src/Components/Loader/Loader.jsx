import { CircularProgress } from "react-loader-spinner";

export default function Loader() {
  return (
    <div className="min-h-screen bg-white flex justify-center items-center">
      <CircularProgress
        height="48"
        width="48"
        color="#ec4899"
        ariaLabel="circular-progress-loading"
        visible={true}
        strokeWidth={3}
        animationDuration={1}
      />
    </div>
  );
}