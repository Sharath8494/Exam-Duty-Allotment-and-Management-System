import React, { useEffect, useState } from "react";
import axios from "axios";

const ViewExamDates = () => {
  const [examDates, setExamDates] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Detect system dark mode preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDarkMode(mediaQuery.matches);

    const handleThemeChange = (e) => {
      setIsDarkMode(e.matches);
    };

    mediaQuery.addEventListener("change", handleThemeChange);

    return () => {
      mediaQuery.removeEventListener("change", handleThemeChange);
    };
  }, []);

  useEffect(() => {
    const fetchExamDates = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/v1/exam/exams-with-dates"
        );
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
      <span className="text-red-500 font-semibold">Full</span>
    ) : (
      <span className="text-green-500 font-semibold">{remaining}</span>
    );
  };

  return (
    <div
      className={`w-full flex flex-col items-center px-2 sm:px-4 md:px-6 py-8 ${
        isDarkMode ? "bg-zinc-900 text-white" : "bg-gray-100 text-gray-800"
      }`}
    >
      <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-10">
        All Scheduled Exam Dates
      </h2>

      {examDates.length === 0 ? (
        <p className="text-center text-lg text-gray-600 dark:text-gray-300">
          No exam dates available yet.
        </p>
      ) : (
        <div className="max-w-6xl mx-auto space-y-10">
          {examDates.map((exam) => (
            <div
              key={exam.examId}
              className="rounded-xl border border-gray-200 dark:border-gray-700 shadow-md p-6 bg-white dark:bg-gray-900 transition hover:shadow-xl hover:ring-2 hover:ring-indigo-400 dark:hover:ring-indigo-500 duration-300"
            >
              <div className="mb-4">
                <h3 className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400">
                  {exam.examName}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Exam ID: {exam.examId}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {exam.dates.map((date, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700 transition transform hover:scale-[1.015] hover:shadow-md hover:ring-1 hover:ring-indigo-300 dark:hover:ring-indigo-500 duration-200"
                  >
                    <p className="text-gray-800 dark:text-gray-100">
                      <strong>Date:</strong>{" "}
                      {new Date(date.examDate).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300">
                      <strong>Lecturers Required:</strong>{" "}
                      {date.examDutyCount || "N/A"}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300">
                      <strong>Reliever Duty:</strong>{" "}
                      {date.relieverDutyCount || "N/A"}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300">
                      <strong>Exam Duty Left:</strong>{" "}
                      {getRemainingSlots(date.examDutyCount, date.examDutyFilled || 0)}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300">
                      <strong>Reliever Duty Left:</strong>{" "}
                      {date.relieverDutyCount > 0
                        ? getRemainingSlots(
                            date.relieverDutyCount,
                            date.relieverDutyFilled || 0
                          )
                        : "N/A"}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300">
                      <strong>Session:</strong> {date.session}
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
