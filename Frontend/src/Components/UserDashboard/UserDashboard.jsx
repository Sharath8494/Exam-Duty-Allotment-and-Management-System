import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import SelectExamDates from "./SelectExamDates";
const UserDashboard = () => {
  const [activeSection, setActiveSection] = useState("select-dates");
  const [selectedSlots, setSelectedSlots] = useState({});
  const [savedDates, setSavedDates] = useState([]);

  const toggleDateSelection = (date, dutyType) => {
    setSelectedSlots((prev) => {
      const currentSelection = prev[date] === dutyType ? null : dutyType; // Toggle selection
      return { ...prev, [date]: currentSelection };
    });
  };

  const handleSave = () => {
    const newSavedDates = Object.entries(selectedSlots)
      .filter(([date, duty]) => duty) // Only save slots with selected duties
      .map(([date, duty]) => ({ date, duty }));

    setSavedDates((prev) => [...prev, ...newSavedDates]);
    setSelectedSlots({});
    alert("Slots saved successfully!");
  };

  return (
    <div className="flex">
      
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <div className="ml-64 w-full p-8">
        <Navbar />
        <div className="mt-8">
          {activeSection === "select-dates" && (
            <SelectExamDates
              selectedSlots={selectedSlots}
              toggleDateSelection={toggleDateSelection}
              handleSave={handleSave}
            />
          )}
        </div>
      
      </div>
    </div>
  );
};

export default UserDashboard;
