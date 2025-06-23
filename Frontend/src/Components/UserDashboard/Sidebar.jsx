import React from "react";
import { motion } from "framer-motion";
import { CalendarDays, Eye } from "lucide-react";

const Sidebar = ({ activeSection, setActiveSection }) => {
  const navItems = [
    {
      id: "select-dates",
      label: "Select Exam Dates",
      icon: <CalendarDays className="w-5 h-5 mr-2" />,
    },
    {
      id: "view-dates",
      label: "View Selected Dates",
      icon: <Eye className="w-5 h-5 mr-2" />,
    },
  ];

  return (
    <aside className="w-64 h-screen fixed top-0 left-0 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white shadow-xl backdrop-blur-md border-r border-zinc-700 z-50">
      <div className="p-4 mt-20">
        <h1 className="text-xl font-bold text-center text-indigo-400  tracking-wide drop-shadow-lg">
           User Dashboard
        </h1>
        <nav className="mt-8 space-y-2">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveSection(item.id)}
              className={`flex items-center w-full px-4 py-3 rounded-lg transition-all duration-200 text-left ${
                activeSection === item.id
                  ? "bg-indigo-600 text-white shadow-md"
                  : "hover:bg-indigo-500/20"
              }`}
            >
              {item.icon}
              <span className="text-sm font-medium">{item.label}</span>
            </motion.button>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
