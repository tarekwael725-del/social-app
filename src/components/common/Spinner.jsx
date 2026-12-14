import { FaSpinner } from "react-icons/fa";

export default function Spinner({ className = "" }) {
  return <FaSpinner aria-hidden="true" className={`animate-spin ${className}`} />;
}
