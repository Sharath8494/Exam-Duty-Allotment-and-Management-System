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
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 mt-20">
        <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-indigo-500 dark:border-indigo-400"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-20 px-6 py-4 max-w-xl mx-auto bg-red-100 dark:bg-red-900/60 border border-red-300 dark:border-red-600 text-red-700 dark:text-red-200 rounded-xl shadow-md">
        No selection done by faculty or failed to load data.
      </div>
    );
  }

  return (
    <motion.div
      className="p-4 sm:p-6 lg:p-10 mt-20 max-w-7xl mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-md border border-gray-200 dark:border-zinc-700 p-6 sm:p-8">
        <h2 className="text-3xl font-bold text-zinc-800 dark:text-white mb-8">
           Faculty Duty Assignments
        </h2>

        <div className="space-y-10">
          <FacultyListTable
            facultyData={facultyData}
            onSelectFaculty={setSelectedFaculty}
          />

          {selectedFaculty && (
            <FacultyDutyDetails
              faculty={selectedFaculty}
              onGenerateReport={() => console.log("Report generated")}
            />
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default FacultyDutyCards;
