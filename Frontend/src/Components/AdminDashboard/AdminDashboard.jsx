import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import Sidebar from "./Sidebar";
import ManageExamDates from "./ManageExamDates";
import ViewExamDates from "./ViewExamDates";
import FacultyDutyCards from "./FacultyDutyCards";
import AddFaculty from "./AddFaculty";
import ManageFaculty from "./ManageFaculty";
import ManualAssignExamDuty from "./ManualAssign";

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState("manage-exams");
  const [examDates, setExamDates] = useState([]);
  const [facultyData, setFacultyData] = useState([]); 

  const handleLogout = () => {
    localStorage.clear();
   window.location.href = "/"; 
  };

  return (
    <div className="flex">
      <Navbar onLogout={handleLogout} />
      <div className="flex pt-16 mt-10 w-full">
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        <div className="ml-20 w-full p-8">
          <div className="mt-8">
            {activeSection === "manage-exams" && (
              <ManageExamDates examDates={examDates} setExamDates={setExamDates} />
            )}
            {activeSection === "view-exam-dates" && <ViewExamDates />}
            {activeSection === "faculty-duty" && <FacultyDutyCards />}
            {activeSection === "add-faculty" && <AddFaculty />}
            {activeSection === "manage-faculty" && <ManageFaculty />}
            {activeSection === "manual-assign" && <ManualAssignExamDuty />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
