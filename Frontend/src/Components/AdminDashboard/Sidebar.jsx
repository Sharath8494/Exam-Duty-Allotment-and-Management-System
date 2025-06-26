import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Sidebar = ({ activeSection, setActiveSection }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const navItems = [
    { id: "manage-exams", label: "Manage Exam Dates" },
    { id: "view-exam-dates", label: "View Exam Dates" },
    { id: "faculty-duty", label: "Faculty Selections" },
    { id: "add-faculty", label: "Add New Faculty" },
    { id: "manage-faculty", label: "Manage Faculty" },
    { id: "manual-assign", label: "Manual Assign" },
    {id:"generate-report", label:"Generate Report"}
  ];

  return (
    <>
      {/* Mobile toggle button */}
      <div className="md:hidden fixed top-10 left-4 z-50">
        <button
          onClick={toggleSidebar}
          className="bg-blue-600 text-white p-2 rounded-full shadow-lg backdrop-blur-md"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar panel */}
      <div
        className={`fixed top-16 left-0 h-screen w-64 bg-white/10 backdrop-blur-md text-white shadow-xl transition-transform duration-300 z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:static md:block`}
      >
        <div className="p-6  pt-32 font-poppins">
          <h2 className="text-lg font-bold mb-4  text-center text-white">Admin Panel</h2>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setIsOpen(false); // close on mobile
                }}
                className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-200 ${
                  activeSection === item.id
                    ? "bg-blue-700 text-white"
                    : "hover:bg-blue-600 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
