import { NavLink } from "react-router-dom";

export default function Notfound() {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col justify-center items-center gap-4 px-4 text-center">
      <h1 className="text-7xl font-bold bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
        404
      </h1>
      <p className="text-xl font-semibold">Sorry, this page isn't available.</p>
      <p className="text-sm text-gray-500">
        The link you followed may be broken, or the page may have been removed.
      </p>
      <NavLink
        to="/home"
        className="px-5 py-2 rounded-lg bg-blue-500 text-white text-sm font-semibold hover:bg-blue-600 transition"
      >
        Go back to Instagram
      </NavLink>
    </div>
  );
}