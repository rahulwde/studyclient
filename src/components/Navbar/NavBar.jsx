import { use, useState,  } from "react";
import {
  FaCode,
  FaUserCircle,
  FaSignOutAlt,
  FaSignInAlt,
  FaChalkboardTeacher,
  FaBook,
  FaLaptopCode,
  FaBars,
  FaTimes,
  FaWheelchair
} from "react-icons/fa";
 import { AuthContext } from "../Context/AuthContext";
import { Link, NavLink } from "react-router";
 
const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logOut } = use(AuthContext);  
  const role = user?.role || null;

  const navItems = [
    { name: "Home", path: "/", icon: <FaCode /> },
    { name: "Sessions", path: "/sessions", icon: <FaChalkboardTeacher /> },
    { name: "Resources", path: "/resources", icon: <FaBook /> },
    { name: "Accessibility", path: "/accessibility", icon: <FaWheelchair /> },
  ];

  const dashboardPath = role ? `/dashboard/${role}` : "/dashboard";

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600 flex items-center gap-1">
          <FaLaptopCode className="text-xl" />
          ProgAccess
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-1 ${
                  isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-500"
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}

          {user && (
            <NavLink
              to={dashboardPath}
              className="text-gray-700 hover:text-blue-500 flex items-center gap-1"
            >
              <FaUserCircle />
              Dashboard
            </NavLink>
          )}

          {user ? (
            <button
              onClick={logOut}
              className="text-red-600 hover:text-red-800 flex items-center gap-1"
            >
              <FaSignOutAlt />
              Logout
            </button>
          ) : (
            <NavLink
              to="/login"
              className="px-4 py-1 border border-blue-600 text-blue-600 rounded hover:bg-blue-50 flex items-center gap-1"
            >
              <FaSignInAlt />
              Login
            </NavLink>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-gray-800 focus:outline-none"
          >
            {mobileOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white px-4 pb-4">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-gray-700 flex items-center gap-2"
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
          {user && (
            <NavLink
              to={dashboardPath}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-gray-700 flex items-center gap-2"
            >
              <FaUserCircle />
              Dashboard
            </NavLink>
          )}
          {user ? (
            <button
              onClick={() => {
                handleLogout();
                setMobileOpen(false);
              }}
              className="block w-full text-left py-2 text-red-600 flex items-center gap-2"
            >
              <FaSignOutAlt />
              Logout
            </button>
          ) : (
            <NavLink
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-blue-600 flex items-center gap-2"
            >
              <FaSignInAlt />
              Login
            </NavLink>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
