import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import Sidebar from "./Sidebar";
import SelectExamDates from "./SelectExamDates";
import ShowSelection from "./ShowSelection";
import { motion, AnimatePresence } from "framer-motion";

const UserDashboard = () => {
  const [activeSection, setActiveSection] = useState("select-dates");
  const [selectedSlots, setSelectedSlots] = useState({});
  const [savedDates, setSavedDates] = useState([]);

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
    <div className="flex flex-col h-screen bg-[#0d0d0d] text-white font-sans">
      {/* Navbar */}
      <Navbar onLogout={handleLogout} />

      {/* Layout */}
      <div className="flex flex-1 pt-24">
        {/* Sidebar */}
        <aside className="w-64 fixed top-24 left-0 h-[calc(100vh-6rem)] bg-[#111827] text-white shadow-lg border-r border-gray-800 z-40">
          <Sidebar
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />
        </aside>

        {/* Main Content */}
        <main className="ml-64 flex-1 p-6 overflow-y-auto bg-gradient-to-br from-[#0f0f0f] via-[#1a1a1a] to-[#141414] transition-all duration-300">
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
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default UserDashboard;
