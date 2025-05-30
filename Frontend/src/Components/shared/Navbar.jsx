import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Profile from "./Profile";

const Navbar = ({ onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleProfileClick = () => {
    setShowProfile(true);
    setIsOpen(false); // close mobile menu on open
  };

  const handleCloseProfile = () => setShowProfile(false);

  return (
    <>
      <nav className="bg-blue-500 text-white shadow-md fixed w-full top-0 z-50 font-serif">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          {/* Left - Logo */}
          <div className="flex items-center">
            <img
              src="https://sjec.ac.in/storage/config/1718876544_6673f9807e469.png"
              alt="Logo"
              className="h-16 w-auto"
            />
          </div>

          {/* Right - Desktop Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-blue-100"
              onClick={handleProfileClick}
            >
              Profile
            </button>
            <button
              onClick={onLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md text-white font-semibold transition duration-300"
            >
              Logout
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              aria-label="Toggle menu"
              className="text-white focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="md:hidden bg-blue-600 px-4 py-4 space-y-2">
            <button
              onClick={handleProfileClick}
              className="block w-full text-left text-white font-medium"
            >
              Profile
            </button>
            <button
              onClick={onLogout}
             className="block w-full text-left text-white font-medium"
            >
              Logout
            </button>
          </div>
        )}
      </nav>

      {/* Profile Popup outside nav for positioning */}
      <Profile isOpen={showProfile} onClose={handleCloseProfile} />

      {/* Push page content down to avoid being hidden behind fixed navbar */}
      <div className="pt-24" />
    </>
  );
};

export default Navbar;
