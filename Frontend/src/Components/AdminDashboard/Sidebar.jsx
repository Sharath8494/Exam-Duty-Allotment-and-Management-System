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
  ];

  return (
    <>
      {/* Hamburger for mobile */}
      <div className="md:hidden fixed top-20 left-4 z-50 ">
        <button
          onClick={toggleSidebar}
          className="bg-blue-600 text-white p-2 rounded shadow"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar for desktop and mobile */}
      <div
        className={`fixed top-16 left-0 h-screen w-64 bg-blue-600 text-white transform transition-transform duration-300 z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:static md:block`}
      >
        <div className="p-4">
          <nav className="space-y-2 mt-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`block w-full text-left p-2 rounded transition duration-200 ${
                  activeSection === item.id
                    ? "bg-blue-800"
                    : "hover:bg-blue-700"
                }`}
                onClick={() => {
                  setActiveSection(item.id);
                  setIsOpen(false); // auto-close on mobile
                }}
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