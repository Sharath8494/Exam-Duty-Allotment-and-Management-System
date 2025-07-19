import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Profile from "./Profile";

const Navbar = ({ onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const handleProfileClick = () => {
    setShowProfile(true);
    setIsOpen(false);
  };
  const handleCloseProfile = () => setShowProfile(false);

  // Detect system theme
  useEffect(() => {
    const matchDark = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDarkMode(matchDark.matches);

    // Optional: listen for changes in system theme
    const listener = (e) => setIsDarkMode(e.matches);
    matchDark.addEventListener("change", listener);

    return () => matchDark.removeEventListener("change", listener);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 font-poppins shadow-md transition-colors duration-300 ${
          isDarkMode
            ? "bg-[#0f172a] text-white border-b border-white/10"
            : "bg-white text-gray-800"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <div className="bg-white p-1.5 rounded-xl shadow-md">
              <img
                src="https://sjec.ac.in/storage/config/1718876544_6673f9807e469.png"
                alt="Logo"
                className="h-12 w-auto"
              />
            </div>
          </div>

          {/* Desktop buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              className={`px-4 py-2 rounded-md font-semibold transition-all border ${
                isDarkMode
                  ? "bg-zinc-900 border-blue-600 text-blue-400 hover:bg-zinc-800"
                  : "bg-white text-blue-600 border-blue-600 hover:bg-gray-100"
              }`}
              onClick={handleProfileClick}
            >
              Profile
            </button>
            <button
              onClick={onLogout}
              className={`px-4 py-2 rounded-md font-semibold transition-all ${
                isDarkMode
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              Logout
            </button>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <button onClick={toggleMenu} aria-label="Toggle menu">
              {isOpen ? (
                <X
                  size={28}
                  className={isDarkMode ? "text-white" : "text-gray-800"}
                />
              ) : (
                <Menu
                  size={28}
                  className={isDarkMode ? "text-white" : "text-gray-800"}
                />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div
            className={`md:hidden px-4 py-4 border-t space-y-2 ${
              isDarkMode
                ? "bg-zinc-900 border-white/10 text-white"
                : "bg-white border-gray-200 text-gray-800"
            }`}
          >
            <button
              onClick={handleProfileClick}
              className="block w-full text-left font-medium hover:underline"
            >
              Profile
            </button>
            <button
              onClick={onLogout}
              className="block w-full text-left font-medium hover:underline"
            >
              Logout
            </button>
          </div>
        )}
      </nav>

      {/* Profile popup */}
      <Profile isOpen={showProfile} onClose={handleCloseProfile} />

      {/* Spacer to offset fixed navbar */}
      <div className="pt-24" />
    </>
  );
};

export default Navbar;
