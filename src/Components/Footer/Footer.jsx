import { NavLink } from "react-router-dom";
import { FaHome, FaRegUser, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 w-full z-50 bg-white text-black border-t border-gray-200">
      <div className="max-w-5xl mx-auto h-12 px-4 flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-gray-500">
          <FaInstagram className="text-xl text-pink-500" />
          <p className="hidden sm:block">
            © {new Date().getFullYear()} social App. All rights reserved.
          </p>
        </div>

        <nav className="flex items-center gap-8 text-2xl">
          <NavLink to="/home" className="hover:text-pink-500 transition">
            <FaHome />
          </NavLink>
          <NavLink to="/profile" className="hover:text-pink-500 transition">
            <FaRegUser />
          </NavLink>
        </nav>
      </div>
    </footer>
  );
}