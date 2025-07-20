import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import Sidebar from "./Sidebar";
import SelectExamDates from "./SelectExamDates";
import ShowSelection from "./ShowSelection";
import CompletedExamDates from "../shared/Completed_Exams";
import { motion, AnimatePresence } from "framer-motion";

const UserDashboard = () => {
  const [activeSection, setActiveSection] = useState("select-dates");
  const [selectedSlots, setSelectedSlots] = useState({});
  const [savedDates, setSavedDates] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleDateSelection = (date, dutyType) => {
    setSelectedSlots((prev) => {
      const currentSelection = prev[date] === dutyType ? null : dutyType;
      return { ...prev, [date]: currentSelection };
    });
  };

  const handleSave = () => {
    const newSavedDates = Object.entries(selectedSlots)
      .filter(([date, duty]) => duty)
      .map(([date, duty]) => ({ date, duty }));

    setSavedDates((prev) => [...prev, ...newSavedDates]);
    setSelectedSlots({});
    alert("Slots saved successfully!");
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0d0d0d] text-white font-sans">
      {/* Navbar */}
      <Navbar onLogout={handleLogout} />

      {/* Mobile Sidebar Toggle */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-gray-800 text-white p-2 rounded shadow"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle sidebar"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Layout */}
      <div className="flex flex-1 min-h-screen relative">
        {/* Sidebar */}
        <aside
          className={`fixed md:static top-20 md:top-24 left-0 z-40 w-64 h-[calc(100vh-5rem)] md:h-[calc(100vh-6rem)] bg-[#111827] text-white shadow-lg border-r border-gray-800 transform transition-transform duration-300
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
        >
          <Sidebar
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            onNavigate={() => setSidebarOpen(false)}
          />
        </aside>

        {/* Overlay on Mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 min-h-screen overflow-y-auto bg-gradient-to-br from-[#0f0f0f] via-[#1a1a1a] to-[#141414] transition-all duration-300">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeSection === "select-dates" && (
                <SelectExamDates
                  selectedSlots={selectedSlots}
                  toggleDateSelection={toggleDateSelection}
                  handleSave={handleSave}
                />
              )}
              {activeSection === "view-dates" && <ShowSelection />}
              {activeSection === 'exam_history' && <CompletedExamDates/>}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default UserDashboard;
