import { APP_NAME } from "../../lib/config";

export default function Logo({ className = "text-2xl" }) {
  return (
    <span
      className={`font-bold bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent ${className}`}
    >
      {APP_NAME}
    </span>
  );
}
