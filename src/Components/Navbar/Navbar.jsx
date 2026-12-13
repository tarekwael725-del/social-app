import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Usercontext } from "../../Context/Usercontext";
import { FaHome, FaMoon, FaRegUser, FaSun } from "react-icons/fa";

export default function Navbar() {
  const { Userlogin, setUserlogin } = useContext(Usercontext);
  const navigate = useNavigate();

  function Signout() {
    localStorage.removeItem("usertoken");
    localStorage.removeItem("userid");
    setUserlogin(null);
    navigate("/login");
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white text-black border-b border-gray-200">
      <div className=" h-14 px-4 flex items-center justify-between">

        <NavLink
          to="/home"
          className="ml-16 text-2xl font-bold bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent"
           >
          social App
        </NavLink>

        {Userlogin == null ? (
          <ul className="flex gap-5 items-center text-sm font-semibold">
          
          </ul>
        ) : (
          <div className="flex items-center gap-5">
            <NavLink to="/home" className="text-2xl hover:opacity-60 transition">
              <FaHome />
            </NavLink>

            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="p-[2px] rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 cursor-pointer"
              >
                <img
                  alt="avatar"
                  className="w-9 h-9 rounded-full object-cover border-2 border-white"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
              <ul
                tabIndex={-1}
                className="menu menu-sm dropdown-content bg-white text-black rounded-box z-10 mt-3 w-48 p-2 shadow border border-gray-200"
              >
                <li>
                  <NavLink to="/profile">
                    <FaRegUser /> Profile
                  </NavLink>
                </li>
                  <li>
                  <NavLink to={"setting"}  className="text-red-500">
                    setting
                  </NavLink>
                </li>
                <li>
                  <button onClick={Signout} className="text-red-500">
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}