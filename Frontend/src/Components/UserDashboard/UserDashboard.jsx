import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import Sidebar from "./Sidebar";
import SelectExamDates from "./SelectExamDates";
import ShowSelection from "./ShowSelection";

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
    <div className="flex flex-col h-screen">
      <Navbar onLogout={handleLogout} />
      <div className="flex flex-1 pt-24">
        {/* Sidebar */}
        <div className="w-64 fixed top-24 left-0 h-[calc(100vh-6rem)] overflow-y-auto bg-gray-100 shadow-md z-40">
          <Sidebar
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />
        </div>

        {/* Main Content */}
        <main className="ml-64 flex-1 p-6 overflow-y-auto">
        
            {activeSection === "select-dates" && (
              <SelectExamDates
                selectedSlots={selectedSlots}
                toggleDateSelection={toggleDateSelection}
                handleSave={handleSave}
              />
            )}
            {activeSection === "view-dates" && <ShowSelection />}

        </main>
      </div>
    </div>
  );
};

export default UserDashboard;
