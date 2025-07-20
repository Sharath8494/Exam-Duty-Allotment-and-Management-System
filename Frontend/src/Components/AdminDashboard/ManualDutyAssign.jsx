import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ✨ Utility: Apply theme to root
const applyTheme = (theme) => {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
};

const ManualDutyAssign = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const initialTheme = systemTheme.matches ? "dark" : "light";
    setTheme(initialTheme);
    applyTheme(initialTheme);

    const themeChangeHandler = (e) => {
      const newTheme = e.matches ? "dark" : "light";
      setTheme(newTheme);
      applyTheme(newTheme);
    };

    systemTheme.addEventListener("change", themeChangeHandler);
    return () => systemTheme.removeEventListener("change", themeChangeHandler);
  }, []);

  const [exams, setExams] = useState([]);
  const [examId, setExamId] = useState("");
  const [examDate, setExamDate] = useState("");
  const [session, setSession] = useState("");
  const [dutyType, setDutyType] = useState("Exam Duty");
  const [eligibleUsers, setEligibleUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/v1/exam/exams-with-dates"
        );
        setExams(res.data);
      } catch (err) {
        console.error("Error loading exams:", err);
        toast.error("Failed to load exams");
      }
    };

    fetchExams();
  }, []);

  const fetchEligibleUsers = async () => {
    if (!examId || !examDate || !session) {
      toast.warn("Please fill all fields");
      return;
    }

    try {
      const res = await axios.get(
        "http://localhost:3000/api/v1/exam/eligible-users",
        {
          params: { examId, examDate, session },
        }
      );
      setEligibleUsers(res.data.eligibleUsers || []);
      toast.success("Eligible users loaded");
    } catch (err) {
      toast.error("Failed to fetch users");
      console.error(err);
    }
  };

  const assignDuty = async () => {
    if (!selectedUser || !dutyType || !examId || !examDate || !session) {
      toast.warn("All fields are required");
      return;
    }
  
    try {
      await axios.post("http://localhost:3000/api/v1/exam/manual-assign", {
        userId: selectedUser,
        examId,
        examDate,
        session,
        dutyType,
      });
  
      toast.success("Duty assigned successfully!");
      setSelectedUser("");
  
      //  Reload eligible users after assigning
      fetchEligibleUsers();
  
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Assignment failed"
      );
      console.error(err);
    }
  };
  
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-900 text-black dark:text-white p-6 transition-colors duration-500">
      <ToastContainer theme={theme === "dark" ? "dark" : "light"} />

      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Manual Duty Assignment
        </h2>

        {/* Frosted Glass Card */}
        <div className="bg-white/70 dark:bg-white/10 backdrop-blur-lg border border-gray-300 dark:border-zinc-700 shadow-xl rounded-2xl p-8 transition-all duration-500 ring-1 ring-inset ring-transparent hover:ring-2 hover:ring-blue-400 dark:hover:ring-blue-500">
          {/* Inside the glowing card */}
          <div className="space-y-6">
            {/* Exam Fields */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <select
                value={examId}
                onChange={(e) => {
                  setExamId(e.target.value);
                  setExamDate("");
                  setSession("");
                  setEligibleUsers([]);
                }}
                className="bg-white dark:bg-zinc-700 px-4 py-2 rounded-md focus:outline-none focus:ring-2 ring-blue-500 text-black dark:text-white"
              >
                <option value="">Select Exam</option>
                {exams.map((exam) => (
                  <option key={exam.examId} value={exam.examId}>
                    {exam.examName} ({exam.examId})
                  </option>
                ))}
              </select>

              <select
                value={examDate}
                onChange={(e) => {
                  const selected = exams
                    .find((exam) => exam.examId === examId)
                    ?.dates.find((d) => d.examDate === e.target.value);
                  setExamDate(e.target.value);
                  setSession(selected?.session || "");
                  setEligibleUsers([]);
                }}
                className="bg-white dark:bg-zinc-700 px-4 py-2 rounded-md focus:outline-none focus:ring-2 ring-blue-500 text-black dark:text-white"
              >
                <option value="">Select Date</option>
                {exams
                  .find((exam) => exam.examId === examId)
                  ?.dates.map((date, idx) => (
                    <option key={idx} value={date.examDate}>
                      {new Date(date.examDate).toLocaleDateString("en-GB")} (
                      {date.session})
                    </option>
                  ))}
              </select>

              <input
                type="text"
                value={session}
                readOnly
                disabled
                className="bg-gray-200 dark:bg-zinc-600 px-4 py-2 rounded-md text-black dark:text-white"
                placeholder="Session"
              />
            </div>

            {/* Duty Type & Load Users */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select
                value={dutyType}
                onChange={(e) => setDutyType(e.target.value)}
                className="bg-white dark:bg-zinc-700 px-4 py-2 rounded-md focus:outline-none focus:ring-2 ring-green-500 text-black dark:text-white"
              >
                <option value="Exam Duty">Exam Duty</option>
                <option value="Reliever Duty">Reliever Duty</option>
              </select>

              <button
                onClick={fetchEligibleUsers}
                className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-md transition duration-300"
              >
                Load Eligible Users
              </button>
            </div>

            {/* Eligible Users & Assign Button */}
            {eligibleUsers.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  className="bg-white dark:bg-zinc-700 px-4 py-2 rounded-md focus:outline-none text-black dark:text-white"
                >
                  <option value="">Select User</option>
                  {eligibleUsers.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name} ({user.department})
                    </option>
                  ))}
                </select>

                <button
                  onClick={assignDuty}
                  className="bg-green-600 hover:bg-green-500 text-white px-6 py-2 rounded-md transition duration-300"
                >
                  Assign Duty
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManualDutyAssign;
