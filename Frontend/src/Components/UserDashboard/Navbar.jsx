import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="bg-blue-500 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">User Dashboard</h1>
      <div>
        <a href="#" className="hover:underline" onClick={handleLogout}>
          Logout
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
