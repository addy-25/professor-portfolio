import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Students", path: "/students" },
    { name: "Research Projects", path: "/research-projects" }, 
    { name: "Publications", path: "/publications" },            
    { name: "Contact", path: "/contact" },
                 
    
  ];

  return (
    <nav className="bg-gray-900 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo / Brand Name */}
        <Link
          to="/"
          className="text-2xl font-bold text-indigo-400 tracking-tight hover:text-white transition"
        >
          Prof<span className="text-white">Web</span>
        </Link>

        {/* Navigation Links */}
        <ul className="flex space-x-6 text-md font-medium">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className={`transition duration-200 hover:text-indigo-400 ${
                  location.pathname === link.path
                    ? "text-indigo-400 font-semibold"
                    : "text-gray-300"
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

