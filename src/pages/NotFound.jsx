import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col justify-center items-center gap-4 px-4 text-center">
      <h1 className="text-7xl font-bold bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
        404
      </h1>
      <p className="text-xl font-semibold">Sorry, this page isn't available.</p>
      <p className="text-sm text-gray-500">The link you followed may be broken, or the page may have been removed.</p>
      <Link
        to="/home"
        className="px-5 py-2 rounded-lg bg-[#0095f6] text-white text-sm font-semibold hover:bg-[#1877f2] transition"
      >
        Back to home
      </Link>
    </div>
  );
}
