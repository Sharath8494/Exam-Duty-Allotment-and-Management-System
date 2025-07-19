import React, { useState, useEffect } from "react";

const Sidebar = ({ activeSection, setActiveSection, isDarkMode, sidebarOpen, setSidebarOpen }) => {
  const navItems = [
    { id: "manage-exams", label: "Manage Exam Dates" },
    { id: "view-exam-dates", label: "View Exam Dates" },
    { id: "faculty-duty", label: "Faculty Selections" },
    { id: "add-faculty", label: "Add New Faculty" },
    { id: "manage-faculty", label: "Manage Faculty" },
    { id: "manual-assign", label: "Manual Assign" },
<<<<<<< HEAD

=======
    { id: "generate-report", label: "Generate Report" },
>>>>>>> 3c6ccd06f78548352d903340c216910d49ef55e0
  ];

  return (
    <div
      className={`fixed md:static top-0 left-0 h-screen w-64 z-40 transition-transform duration-300 transform
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:block
        ${isDarkMode ? "bg-zinc-800 text-white" : "bg-white text-gray-800"} shadow-md overflow-y-auto`}
    >
      <div className="p-4 pt-24 md:pt-8 font-poppins">
        <h2 className="text-lg font-bold mb-4 text-center">Admin Panel</h2>

        <nav className="space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                setSidebarOpen(false); // close on mobile
              }}
              className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-all duration-200 
                ${activeSection === item.id
                  ? "bg-blue-700 text-white"
                  : isDarkMode
                    ? "hover:bg-blue-600 hover:text-white"
                    : "hover:bg-blue-100 hover:text-blue-800"}`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
