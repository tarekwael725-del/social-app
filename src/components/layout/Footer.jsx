import { NavLink } from "react-router-dom";
import { FaHome, FaRegUser } from "react-icons/fa";
import { useAuth } from "../../hooks/useAuth";
import { APP_NAME } from "../../lib/config";

const linkClass = ({ isActive }) =>
  `transition hover:text-pink-500 ${isActive ? "text-pink-500" : ""}`;

export default function Footer() {
  const { isAuthenticated } = useAuth();

  return (
    <footer className="fixed bottom-0 left-0 w-full z-50 bg-white border-t border-gray-200">
      <div className="max-w-5xl mx-auto h-12 px-4 flex items-center justify-between text-sm">
        <p className="text-gray-500">
          © {new Date().getFullYear()} {APP_NAME}
        </p>

        {isAuthenticated && (
          <nav aria-label="Main" className="flex items-center gap-8 text-2xl">
            <NavLink to="/home" end aria-label="Home" className={linkClass}>
              <FaHome />
            </NavLink>
            <NavLink to="/profile" end aria-label="My profile" className={linkClass}>
              <FaRegUser />
            </NavLink>
          </nav>
        )}
      </div>
    </footer>
  );
}
