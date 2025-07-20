import React from "react";
import { motion } from "framer-motion";
import { CalendarDays, Eye } from "lucide-react";

const Sidebar = ({ activeSection, setActiveSection, onNavigate }) => {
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
    { id: "exam_history", label: "Completed Exams" },
  ];

  return (
    <aside className="w-64 h-full md:h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white shadow-xl border-r border-zinc-700">
      <div className="p-4">
        {/* removed mt-16 md:mt-20 */}
        <h1 className="text-xl font-bold text-center text-indigo-400">User Dashboard</h1>
        <nav className="mt-6 space-y-2">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setActiveSection(item.id);
                onNavigate && onNavigate();
              }}
              className={`flex items-center w-full px-4 py-3 rounded-lg text-left transition-all duration-200 text-base ${
                activeSection === item.id
                  ? "bg-indigo-600 text-white shadow-md"
                  : "hover:bg-indigo-500/20"
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </motion.button>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
