// Navbar.jsx
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/tutors", label: "Tutors" },
    { path: "/sessions", label: "Study Sessions" },
    { path: "/announcements", label: "Announcements" },
  ];

  const activeStyle = "text-blue-500 font-semibold";
  const defaultStyle = "text-gray-700 dark:text-gray-200 hover:text-blue-500";

  return (
    <nav className="bg-white dark:bg-gray-900 shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-xl font-bold text-blue-600">StudyHub</h1>
          </div>

          {/* Desktop NavLinks */}
          <div className="hidden md:flex space-x-6 items-center">
            {navLinks.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  isActive ? activeStyle : defaultStyle
                }
              >
                {label}
              </NavLink>
            ))}

            {/* Auth buttons */}
            <NavLink
              to="/login"
              className="bg-blue-500 text-white px-4 py-1.5 rounded hover:bg-blue-600"
            >
              Login
            </NavLink>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          {navLinks.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block ${isActive ? activeStyle : defaultStyle}`
              }
            >
              {label}
            </NavLink>
          ))}
          <NavLink
            to="/login"
            onClick={() => setIsOpen(false)}
            className="block bg-blue-500 text-white px-4 py-1.5 rounded hover:bg-blue-600"
          >
            Login
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
