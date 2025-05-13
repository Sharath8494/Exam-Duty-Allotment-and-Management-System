import React from "react";

const Sidebar = ({ activeSection, setActiveSection }) => {
  return (
    <div className="w-64 bg-blue-600 text-white h-screen fixed">
      <div className="p-4">
        <h4 className="text-center text-xl font-bold">User Dashboard</h4>
        <nav className="mt-4">
          <button
            className={`block w-full text-left p-2 ${
              activeSection === "select-dates" ? "bg-blue-800" : ""
            }`}
            onClick={() => setActiveSection("select-dates")}
          >
            Select Exam Dates
          </button>
          <button
            className={`block w-full text-left p-2 ${
              activeSection === "view-dates" ? "bg-blue-800" : ""
            }`}
            onClick={() => setActiveSection("view-dates")}
          >
            View Selected Dates 
          </button>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;