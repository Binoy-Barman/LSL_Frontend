import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-gradient-to-r from-pink-400 via-yellow-300 to-blue-400 shadow-lg">
      <div className="max-w-screen-xl mx-auto flex flex-wrap items-center justify-between p-4">

        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3">
          <img src={assets.logo1} alt="Logo" className="h-20 drop-shadow-md" />
          <span className="text-3xl font-extrabold text-purple-800">
            Little Stars Learners ⭐
          </span>
        </Link>

        {/* Profile Dropdown */}
        <div className="relative md:order-2" ref={dropdownRef}>
          <button
            onClick={toggleDropdown}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-6 py-3 rounded-full shadow-md transition-transform hover:scale-105"
          >
            My Profile 🎒
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-4 w-48 bg-white rounded-2xl shadow-xl border-2 border-yellow-300 z-50">
              <ul className="py-2 text-purple-800 font-semibold text-sm">
                <li>
                  <Link
                    to="/admin-login"
                    className="block px-4 py-2 rounded-lg hover:bg-yellow-100"
                  >
                    Admin 👩‍💼
                  </Link>
                </li>
                <li>
                  <Link
                    to="/teacher-login"
                    className="block px-4 py-2 rounded-lg hover:bg-pink-100"
                  >
                    Teacher 👩‍🏫
                  </Link>
                </li>
                <li>
                  <Link
                    to="/student-login"
                    className="block px-4 py-2 rounded-lg hover:bg-blue-100"
                  >
                    Student 🎓
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex md:order-1">
          <ul className="flex space-x-8 text-lg font-extrabold text-purple-900">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-white text-pink-600 shadow-md"
                      : "hover:bg-white hover:text-blue-600"
                  }`
                }
              >
                Home 🏠
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/gamepage"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-white text-pink-600 shadow-md"
                      : "hover:bg-white hover:text-blue-600"
                  }`
                }
              >
                Game 🎮
              </NavLink>
            </li>

            <li>
              <NavLink
                to="take-quiz"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-white text-pink-600 shadow-md"
                      : "hover:bg-white hover:text-blue-600"
                  }`
                }
              >
                Video 📺
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/exam"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-white text-pink-600 shadow-md"
                      : "hover:bg-white hover:text-blue-600"
                  }`
                }
              >
                Exam ✏️
              </NavLink>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
