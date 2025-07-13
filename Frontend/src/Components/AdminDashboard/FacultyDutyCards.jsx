import React, { useState, useEffect } from "react";
import axios from "axios";
import FacultyListTable from "./FacultyListTable";
import FacultyDutyDetails from "./FacultyDutyDetails";
import { motion } from "framer-motion";

const FacultyDutyCards = () => {
  const [facultyData, setFacultyData] = useState([]);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const fetchFacultyData = async () => {
      try {
        const usersResponse = await axios.get("http://localhost:3000/api/v1/users");
        const users = Array.isArray(usersResponse.data?.data)
          ? usersResponse.data.data.filter(user => user.role === "faculty")
          : [];

        const selectionsResponse = await axios.get("http://localhost:3000/api/v1/exam/user-selections");
        const allSelections = Array.isArray(selectionsResponse.data?.data)
          ? selectionsResponse.data.data
          : [];

        const facultyWithDuties = users.map(user => {
          const userSelections = allSelections.filter(sel => sel.user_id === user.id);

          const duties = userSelections.map(sel => ({
            exam: sel.exam_name,
            date: sel.exam_date,
            duty: sel.duty_type
          }));

          return {
            id: user.id,
            name: user.name,
            email: user.email,
            department: user.department,
            duties: duties.length > 0 ? duties : [{ exam: "No duties assigned", date: "", duty: "None" }]
          };
        });

        setFacultyData(facultyWithDuties);
        setLoading(false);
      } catch (err) {
        setError(err.message || "Failed to fetch faculty data");
        setLoading(false);
        console.error("Error fetching data:", err);
      }
    };

    fetchFacultyData();

    // Detect system dark mode
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDarkMode(mediaQuery.matches);
    const handleThemeChange = (e) => setIsDarkMode(e.matches);
    mediaQuery.addEventListener("change", handleThemeChange);
    return () => mediaQuery.removeEventListener("change", handleThemeChange);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 ">
        <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={` px-6 py-4 max-w-xl mx-auto rounded-xl shadow-md border ${isDarkMode ? "bg-red-900 border-red-700 text-red-200" : "bg-red-100 border-red-300 text-red-700"}`}>
        No selection done by faculty or failed to load data.
      </div>
    );
  }

  return (
    <motion.div
      className="p-2 sm:p-4 lg:p-10 max-w-7xl mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className={`rounded-2xl shadow-md border p-4 sm:p-6 ${isDarkMode ? "bg-zinc-800 border-zinc-700 text-white" : "bg-white border-gray-200 text-gray-800"}`}>
        <h2 className={`text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 ${isDarkMode ? "text-white" : "text-gray-800"}`}>
          Faculty Duty Assignments
        </h2>

        <div className="space-y-8 sm:space-y-10">
          <FacultyListTable facultyData={facultyData} onSelectFaculty={setSelectedFaculty} />
          {selectedFaculty && (
            <FacultyDutyDetails faculty={selectedFaculty} onGenerateReport={() => console.log("Report generated")} />
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default FacultyDutyCards;
