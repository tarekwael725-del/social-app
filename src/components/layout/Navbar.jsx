import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaCog, FaHome, FaRegUser, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../../hooks/useAuth";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import Logo from "../common/Logo";
import UserAvatar from "../common/UserAvatar";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const { data: currentUser } = useCurrentUser();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-200">
      <nav className="max-w-5xl mx-auto h-14 px-4 flex items-center justify-between">
        <Link to={isAuthenticated ? "/home" : "/login"} aria-label="Go to home">
          <Logo />
        </Link>

        {isAuthenticated && (
          <div className="flex items-center gap-5">
            <NavLink to="/home" aria-label="Home" className="text-2xl hover:opacity-60 transition">
              <FaHome />
            </NavLink>

            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" aria-label="Open account menu" className="cursor-pointer">
                <UserAvatar user={currentUser} ring />
              </div>
              <ul
                tabIndex={-1}
                onClick={() => document.activeElement?.blur()}
                className="menu menu-sm dropdown-content bg-white text-black rounded-box z-10 mt-3 w-48 p-2 shadow border border-gray-200"
              >
                <li>
                  <NavLink to="/profile">
                    <FaRegUser /> Profile
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/settings">
                    <FaCog /> Settings
                  </NavLink>
                </li>
                <li>
                  <button type="button" onClick={handleLogout} className="text-red-500">
                    <FaSignOutAlt /> Log out
                  </button>
                </li>
              </ul>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
