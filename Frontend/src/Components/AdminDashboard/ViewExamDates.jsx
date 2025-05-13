import React, { useEffect, useState } from "react";
import axios from "axios";

const ViewExamDates = () => {
  const [examDates, setExamDates] = useState([]);

  useEffect(() => {
    const fetchExamDates = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/v1/exam/exams-with-dates");
        console.log(response.data); // Check the structure of the response
        setExamDates(response.data); // Ensure backend response structure matches this
      } catch (error) {
        console.error("Error fetching exam dates:", error);
      }
    };

    fetchExamDates();
  }, []);

  const getRemainingSlots = (required, filled) => {
    const remaining = required - filled;
    return remaining <= 0 ? (
      <span className="text-red-600 font-semibold">Full</span>
    ) : (
      remaining
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <h2 className="text-4xl font-extrabold text-center text-indigo-600 mb-8">
        All Scheduled Exam Dates
      </h2>
      {examDates.length === 0 ? (
        <p className="text-xl text-gray-700 text-center">No exam dates added yet.</p>
      ) : (
        <div className="space-y-6">
          {examDates.map((exam) => (
            <div key={exam.examId} className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-indigo-600 mb-4">{exam.examName}</h3>
              <h4 className="text-xl font-medium text-gray-700 mb-4">
                Exam ID: {exam.examId}
              </h4>
              <div className="flex flex-wrap gap-4">
                {exam.dates.map((date, index) => (
                  <div key={index} className="bg-gray-100 p-4 rounded-lg shadow-sm">
                    <p className="text-gray-700 mb-2">
                      <strong>Exam Date: </strong>{date.examDate || "N/A"}
                    </p>
                    <p className="text-gray-700 mb-2">
                      <strong>Lecturers Required: </strong>{date.examDutyCount || "N/A"}
                    </p>
                    <p className="text-gray-700 mb-2">
                      <strong>Reliever Duty: </strong>{date.relieverDutyCount || "N/A"}
                    </p>
                    <p className="text-gray-700 mb-2">
                      <strong>Exam Duty Left: </strong>
                      {getRemainingSlots(
                        date.examDutyCount,
                        date.examDutyFilled || 0
                      )}
                    </p>
                    <p className="text-gray-700">
                      <strong>Reliever Duty Left: </strong>
                      {date.relieverDutyCount > 0
                        ? getRemainingSlots(
                            date.relieverDutyCount,
                            date.relieverDutyFilled || 0
                          )
                        : "N/A"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewExamDates;
