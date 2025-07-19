import React, { useState, useEffect } from "react";
import Navbar from "../shared/Navbar";
import Sidebar from "./Sidebar";
import ManageExamDates from "./ManageExamDates";
import ViewExamDates from "./ViewExamDates";
import FacultyDutyCards from "./FacultyDutyCards";
import AddFaculty from "./AddFaculty";
import ManageFaculty from "./ManageFaculty";
import ManualDutyAssignment from "./ManualDutyAssign";
import DutyReportGenerator from "./DutyReportGenerator";

import { motion } from "framer-motion";
import CompletedExamDates from "../shared/Completed_Exams";

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState("manage-exams");
  const [examDates, setExamDates] = useState([]);
  const [facultyData, setFacultyData] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const matchDark = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDarkMode(matchDark.matches);
    const handleChange = (e) => setIsDarkMode(e.matches);
    matchDark.addEventListener("change", handleChange);
    return () => matchDark.removeEventListener("change", handleChange);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div
      className={`min-h-screen font-poppins transition-colors duration-300 ${
        isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-800"
      }`}
    >
      {/* Navbar */}
      <Navbar onLogout={handleLogout} />

      {/* Mobile sidebar toggle button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-gray-200 dark:bg-zinc-700 p-2 rounded shadow"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle sidebar"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Layout */}
      <div className="flex flex-col md:flex-row min-h-screen overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          isDarkMode={isDarkMode}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content Area */}
        <div
          className={`flex-1 mt-16 md:mt-0 px-2 sm:px-4 md:px-6 pb-10 transition-all duration-300 ${
            isDarkMode ? "bg-zinc-900" : "bg-gray-100"
          }`}
          style={{ minHeight: "100vh", overflowY: "auto" }}
        >
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {activeSection === "manage-exams" && (
              <ManageExamDates
                examDates={examDates}
                setExamDates={setExamDates}
              />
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
