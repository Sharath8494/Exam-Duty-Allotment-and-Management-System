import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Profile from "./Profile"

const Navbar = ({ onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const [showProfile, setShowProfile] = useState(false);

  const handleProfileClick = () => {
    setShowProfile(true); // show the popup
  };

  const handleCloseProfile = () => {
    setShowProfile(false); // hide the popup
  };

  return (
    <nav className="bg-blue-500 text-white shadow-md fixed w-full top-0 z-50 font-serif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">

        {/* Left side - buttons */}
        <div className="hidden md:flex  items-center">
        <img
            src="https://sjec.ac.in/storage/config/1718876544_6673f9807e469.png"
            alt="Logo"
            className="h-20 w-50"
          />
        </div>

        {/* Right - Logo */}
        <div className="flex-shrink-0 space-x-6">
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
        <div className="md:hidden ml-4">
          <button onClick={toggleMenu}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-r from-indigo-600 to-purple-600 px-6 pb-4 space-y-4">
          <button className="block w-full text-left hover:text-yellow-300 font-medium transition duration-300">
            Profile
          </button>
          <button
            onClick={onLogout}
            className="block w-full text-left bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md text-white font-semibold transition duration-300"
          >
            Logout
          </button>
        </div>
      )}
      <Profile isOpen={showProfile} onClose={() => setShowProfile(false)} />
    </nav>
  );
};

export default Navbar;