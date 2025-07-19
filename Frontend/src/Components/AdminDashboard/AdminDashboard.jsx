import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import Sidebar from "./Sidebar";
import ManageExamDates from "./ManageExamDates";
import ViewExamDates from "./ViewExamDates";
import FacultyDutyCards from "./FacultyDutyCards";
import AddFaculty from "./AddFaculty";
import ManageFaculty from "./ManageFaculty";
import ManualDutyAssignment from "./ManualDutyAssign";
import { motion } from "framer-motion";
import DutyReportGenerator from "./DutyReportGenerator";
import CompletedExamDates from "../shared/Completed_Exams";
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
      <div className="flex">
        {/* Fixed Sidebar */}
        <div className="fixed top-0 left-0  h-screen w-64 z-40">
          <Sidebar
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />
        </div>

        {/* Main Content */}
        <div className="ml-64 w-full px-6 pt-6">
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
            {activeSection === "manual-assign" && <ManualDutyAssignment/>}
            {activeSection === "generate-report" && <DutyReportGenerator/>}
            {activeSection === 'exam_history' && <CompletedExamDates/>}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
