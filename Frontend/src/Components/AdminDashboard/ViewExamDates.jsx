import React, { useEffect, useState } from "react";
import axios from "axios";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

const ViewExamDates = () => {
  const [examDates, setExamDates] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const examsPerPage = 1;

  useEffect(() => {
    const fetchExamDates = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/v1/exam/exams-with-dates");
        setExamDates(response.data);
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

  const totalPages = Math.ceil(examDates.length / examsPerPage);
  const indexOfLastExam = currentPage * examsPerPage;
  const indexOfFirstExam = indexOfLastExam - examsPerPage;
  const currentExams = examDates.slice(indexOfFirstExam, indexOfLastExam);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <h2 className="text-4xl font-extrabold text-center text-indigo-600 mb-8">
        All Scheduled Exam Dates
      </h2>

      {examDates.length === 0 ? (
        <p className="text-xl text-gray-700 text-center">No exam dates added yet.</p>
      ) : (
        <>
          <div className="space-y-6">
            {currentExams.map((exam) => (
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
                      <p className="text-gray-700">
                       <strong>Session :</strong>
                       {date.session}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* MUI Pagination */}
          <Stack spacing={2} className="mt-10 items-center">
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={handlePageChange}
              variant="outlined"
              color="primary"
              shape="rounded"
              siblingCount={0}
              boundaryCount={1}
            />
          </Stack>
        </>
      )}
    </div>
  );
};

export default ViewExamDates;
