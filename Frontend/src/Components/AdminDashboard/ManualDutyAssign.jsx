import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ManualDutyAssign = () => {
  const [exams, setExams] = useState([]);
  const [examId, setExamId] = useState("");
  const [examDate, setExamDate] = useState("");
  const [session, setSession] = useState("");
  const [dutyType, setDutyType] = useState("Exam Duty");
  const [eligibleUsers, setEligibleUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");

  // Fetch exams with dates on mount
  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/v1/exam/exams-with-dates");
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
      const res = await axios.get("http://localhost:3000/api/v1/exam/eligible-users", {
        params: { examId, examDate, session },
      });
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
    } catch (err) {
      toast.error("Assignment failed");
      console.error(err);
    }
  };

  return (
    <div className="bg-zinc-900 min-h-screen text-white p-6">
      <ToastContainer theme="dark" />

      <h2 className="text-3xl font-bold mb-6">Manual Duty Assignment</h2>

      <div className="bg-zinc-800 p-6 rounded-xl shadow-md space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Exam Dropdown */}
          <select
            value={examId}
            onChange={(e) => {
              setExamId(e.target.value);
              setExamDate("");
              setSession("");
              setEligibleUsers([]);
            }}
            className="bg-zinc-700 px-4 py-2 rounded-md focus:outline-none focus:ring-2 ring-blue-500"
          >
            <option value="">Select Exam</option>
            {exams.map((exam) => (
              <option key={exam.examId} value={exam.examId}>
                {exam.examName} ({exam.examId})
              </option>
            ))}
          </select>

          {/* Exam Date Dropdown */}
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
            className="bg-zinc-700 px-4 py-2 rounded-md focus:outline-none focus:ring-2 ring-blue-500"
          >
            <option value="">Select Date</option>
            {exams
              .find((exam) => exam.examId === examId)
              ?.dates.map((date, idx) => (
                <option key={idx} value={date.examDate}>
                  {new Date(date.examDate).toLocaleDateString("en-GB")} ({date.session})
                </option>
              ))}
          </select>

          {/* Session (auto-filled & disabled) */}
          <input
            type="text"
            value={session}
            readOnly
            disabled
            className="bg-zinc-600 px-4 py-2 rounded-md"
            placeholder="Session"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select
            value={dutyType}
            onChange={(e) => setDutyType(e.target.value)}
            className="bg-zinc-700 px-4 py-2 rounded-md focus:outline-none focus:ring-2 ring-green-500"
          >
            <option value="Exam Duty">Exam Duty</option>
            <option value="Reliever Duty">Reliever Duty</option>
          </select>

          <button
            onClick={fetchEligibleUsers}
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-md"
          >
            Load Eligible Users
          </button>
        </div>

        {eligibleUsers.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="bg-zinc-700 px-4 py-2 rounded-md focus:outline-none"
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
              className="bg-green-600 hover:bg-green-500 text-white px-6 py-2 rounded-md"
            >
              Assign Duty
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManualDutyAssign;
