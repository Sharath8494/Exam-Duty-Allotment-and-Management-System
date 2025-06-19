import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import Sidebar from "./Sidebar";
import ManageExamDates from "./ManageExamDates";
import ViewExamDates from "./ViewExamDates";
import FacultyDutyCards from "./FacultyDutyCards";
import AddFaculty from "./AddFaculty";
import ManageFaculty from "./ManageFaculty";
import ManualAssignExamDuty from "./ManualAssign";
import { motion } from "framer-motion";

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState("manage-exams");
  const [examDates, setExamDates] = useState([]);
  const [facultyData, setFacultyData] = useState([]);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white font-poppins">
      <Navbar onLogout={handleLogout} />
      <div className="flex pt-16 mt-10">
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        <div className="ml-20 w-full p-8">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {activeSection === "manage-exams" && (
              <ManageExamDates examDates={examDates} setExamDates={setExamDates} />
            )}
            {activeSection === "view-exam-dates" && <ViewExamDates />}
            {activeSection === "faculty-duty" && <FacultyDutyCards />}
            {activeSection === "add-faculty" && <AddFaculty />}
            {activeSection === "manage-faculty" && <ManageFaculty />}
            {activeSection === "manual-assign" && <ManualAssignExamDuty />}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
