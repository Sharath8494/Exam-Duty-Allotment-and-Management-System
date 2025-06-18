import React, { useState, useEffect } from "react";
import axios from "axios";
import FacultyListTable from "./FacultyListTable";
import FacultyDutyDetails from "./FacultyDutyDetails";

const FacultyDutyCards = () => {
  const [facultyData, setFacultyData] = useState([]);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFacultyData = async () => {
      try {
        // Fetch all users with faculty role
        const usersResponse = await axios.get("http://localhost:3000/api/v1/users");

        // Ensure we are accessing the correct array inside the response
        const users = Array.isArray(usersResponse.data?.data)
          ? usersResponse.data.data.filter(user => user.role === "faculty")
          : [];

        console.log("Fetched faculty users:", users);

        // Fetch all selections
        const selectionsResponse = await axios.get("http://localhost:3000/api/v1/exam/user-selections");
        const allSelections = Array.isArray(selectionsResponse.data?.data)
          ? selectionsResponse.data.data
          : [];

        // Map users with their duties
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
      <div className="p-4 mt-14 ml-10 flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 mt-14 ml-10 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        Error loading faculty data: {error}
      </div>
    );
  }

  return (
    <div className="p-4 mt-14 ml-10 sm:p-6 lg:p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Faculty Duty Assignments</h2>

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
  );
};

export default FacultyDutyCards;
