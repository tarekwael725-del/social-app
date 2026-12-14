import Spinner from "./Spinner";

export default function SubmitButton({ isLoading, children, className = "" }) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      aria-busy={isLoading}
      className={`w-full h-9 flex items-center justify-center rounded-lg bg-[#0095f6] hover:bg-[#1877f2] text-white text-sm font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
    >
      {isLoading ? <Spinner /> : children}
    </button>
  );
}
