import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Profile from "./Profile";

const Navbar = ({ onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const handleProfileClick = () => {
    setShowProfile(true);
    setIsOpen(false);
  };
  const handleCloseProfile = () => setShowProfile(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-blue-500 text-white font-poppins shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="https://sjec.ac.in/storage/config/1718876544_6673f9807e469.png"
              alt="Logo"
              className="h-14 w-auto drop-shadow"
            />
          </div>

          {/* Desktop buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              className="bg-white/90 hover:bg-white text-blue-600 font-semibold px-4 py-2 rounded-md transition-all"
              onClick={handleProfileClick}
            >
              Profile
            </button>
            <button
              onClick={onLogout}
              className="bg-indigo-700 hover:bg-indigo-800 px-4 py-2 rounded-md text-white font-semibold transition-all"
            >
              Logout
            </button>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <button onClick={toggleMenu} aria-label="Toggle menu">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden px-4 py-4 bg-white/10 backdrop-blur-md border-t border-white/10 space-y-2">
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
