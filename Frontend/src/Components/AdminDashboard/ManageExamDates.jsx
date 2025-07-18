import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";

// ✨ System theme setter
const applyTheme = (theme) => {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
};

const ManageExamDates = () => {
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

  const [examDetails, setExamDetails] = useState({
    examId: "",
    examName: "",
    dueDate: "",
    examDates: [],
  });

  const [newExamRow, setNewExamRow] = useState({
    examDate: "",
    examDuty: "",
    relieverDuty: "",
    session: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const today = new Date();
  const formatDate = (date) => date.toISOString().split("T")[0];
  const minExamDate = formatDate(new Date(today.setDate(today.getDate() + 5)));

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "session") {
      setNewExamRow((prevState) => ({ ...prevState, session: value }));
      return;
    }

    if (["examId", "examName", "dueDate"].includes(name)) {
      setExamDetails((prevState) => ({ ...prevState, [name]: value }));
    } else {
      setNewExamRow((prevState) => ({ ...prevState, [name]: value }));
    }
  };

  const validateRow = () => {
    const { examDate, examDuty, relieverDuty, session } = newExamRow;
    if (!examDate || !examDuty || !relieverDuty || !session) {
      toast.error("Please fill in all fields before adding a row.");
      return false;
    }

    const selectedDate = new Date(examDate);
    const currentPlusFive = new Date();
    currentPlusFive.setDate(currentPlusFive.getDate() + 5);
    if (selectedDate < currentPlusFive) {
      toast.error("Exam Date must be at least 5 days from today.");
      return false;
    }

    if (parseInt(examDuty) <= 0 || parseInt(relieverDuty) <= 0) {
      toast.error("Duty counts must be positive numbers.");
      return false;
    }

    return true;
  };

  const handleAddRow = (e) => {
    e.preventDefault();
    if (!validateRow()) return;

    setExamDetails((prevState) => ({
      ...prevState,
      examDates: [...prevState.examDates, newExamRow],
    }));

    setNewExamRow({
      examDate: "",
      examDuty: "",
      relieverDuty: "",
      session: "",
    });
    toast.success("Exam date added successfully!");
  };

  const validateExamDetails = () => {
    if (!examDetails.examId || !examDetails.examName || !examDetails.dueDate) {
      toast.error("Please fill in all exam details.");
      return false;
    }

    if (examDetails.examDates.length === 0) {
      toast.error("Please add at least one exam date before saving.");
      return false;
    }

    const dueDate = new Date(examDetails.dueDate);
    const earliestExamDate = new Date(
      Math.min(...examDetails.examDates.map((d) => new Date(d.examDate)))
    );
    const latestAllowedDue = new Date(earliestExamDate);
    latestAllowedDue.setDate(latestAllowedDue.getDate() - 2);

    if (dueDate > latestAllowedDue) {
      toast.error(
        `Due Date should be at least 2 days before the first exam date (${formatDate(
          latestAllowedDue
        )})`
      );
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validateExamDetails()) return;
    setIsSubmitting(true);
    const saveToast = toast.loading("Saving exam details...");

    try {
      await axios.post("http://localhost:3000/api/v1/exam/exams", examDetails);
      toast.update(saveToast, {
        render: "Exam details saved successfully!",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
    } catch (error) {
      console.error("Error saving exam details:", error);
      toast.update(saveToast, {
        render: error.response?.data?.message || "Failed to save exam details.",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClear = () => {
    setExamDetails({ examId: "", examName: "", dueDate: "", examDates: [] });
    setNewExamRow({
      examDate: "",
      examDuty: "",
      relieverDuty: "",
      session: "",
    });
    toast.info("Form cleared successfully.");
  };

  const handleEditDate = (index) => {
    const row = examDetails.examDates[index];
    setNewExamRow(row);
    const updatedRows = examDetails.examDates.filter((_, idx) => idx !== index);
    setExamDetails((prevState) => ({ ...prevState, examDates: updatedRows }));
    toast.info("Exam date ready for editing.");
  };

  const handleDeleteDate = (index) => {
    const updatedRows = examDetails.examDates.filter((_, idx) => idx !== index);
    setExamDetails((prevState) => ({ ...prevState, examDates: updatedRows }));
    toast.success("Exam date removed successfully.");
  };

  return (
    <div
      className={`w-full flex justify-center px-2 sm:px-4 md:px-6 py-8 ${
        theme === "dark"
          ? "bg-zinc-900 text-white"
          : "bg-gray-100 text-gray-800"
      }`}
    >
      <ToastContainer position="top-right" autoClose={5000} theme="colored" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto backdrop-blur-md bg-white/70 dark:bg-white/5 p-4 sm:p-6 md:p-8 rounded-2xl shadow-xl"
      >
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
          Manage Exam Details
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          <input
            type="text"
            name="examId"
            placeholder="Exam ID"
            value={examDetails.examId}
            onChange={handleInputChange}
            className="px-3 sm:px-4 py-2 rounded-xl bg-white dark:bg-white/10 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            name="examName"
            placeholder="Exam Name"
            value={examDetails.examName}
            onChange={handleInputChange}
            className="px-3 sm:px-4 py-2 rounded-xl bg-white dark:bg-white/10 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="date"
            name="dueDate"
            min={formatDate(new Date())}
            value={examDetails.dueDate}
            onChange={handleInputChange}
            className="px-3 sm:px-4 py-2 rounded-xl bg-white dark:bg-white/10 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <h3 className="text-lg sm:text-xl mt-6 sm:mt-8 mb-3 sm:mb-4">
          Add Exam Dates
        </h3>
        <form
          onSubmit={handleAddRow}
          className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4"
        >
          <input
            type="date"
            name="examDate"
            min={minExamDate}
            value={newExamRow.examDate}
            onChange={handleInputChange}
            className="px-3 sm:px-4 py-2 rounded-xl bg-white dark:bg-white/10 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            name="examDuty"
            min="1"
            placeholder="Exam Duties"
            value={newExamRow.examDuty}
            onChange={handleInputChange}
            className="px-3 sm:px-4 py-2 rounded-xl bg-white dark:bg-white/10 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            name="relieverDuty"
            min="1"
            placeholder="Reliever Duties"
            value={newExamRow.relieverDuty}
            onChange={handleInputChange}
            className="px-3 sm:px-4 py-2 rounded-xl bg-white dark:bg-white/10 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            name="session"
            value={newExamRow.session}
            onChange={handleInputChange}
            className="px-3 sm:px-4 py-2 rounded-xl bg-white dark:bg-white/10 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="" disabled className="text-gray-400">
              Select Session
            </option>
            <option value="morning" className="text-black">
              Morning
            </option>
            <option value="afternoon" className="text-black">
              Afternoon
            </option>
          </select>
          <button
            type="submit"
            className="col-span-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 sm:px-6 rounded-xl text-base sm:text-lg"
          >
            Add Exam Date
          </button>
        </form>

        {examDetails.examDates.length > 0 && (
          <div className="mt-6 sm:mt-8">
            <h4 className="text-base sm:text-lg font-medium mb-2">
              Added Exam Dates
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <thead className="bg-white/10 dark:bg-white/5">
                  <tr>
                    <th className="p-2 sm:p-3">Date</th>
                    <th className="p-2 sm:p-3">Exam Duties</th>
                    <th className="p-2 sm:p-3">Reliever Duties</th>
                    <th className="p-2 sm:p-3">Session</th>
                    <th className="p-2 sm:p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {examDetails.examDates.map((row, index) => (
                    <tr key={index} className="border-b border-white/10">
                      <td className="p-2 sm:p-3">{row.examDate}</td>
                      <td className="p-2 sm:p-3">{row.examDuty}</td>
                      <td className="p-2 sm:p-3">{row.relieverDuty}</td>
                      <td className="p-2 sm:p-3">{row.session}</td>
                      <td className="p-2 sm:p-3 flex flex-wrap gap-2">
                        <button
                          onClick={() => handleEditDate(index)}
                          className="bg-yellow-500 px-3 py-1 rounded-xl text-xs sm:text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteDate(index)}
                          className="bg-red-500 px-3 py-1 rounded-xl text-xs sm:text-sm"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row justify-between mt-6 sm:mt-8 gap-3 sm:gap-0">
          <button
            onClick={handleClear}
            className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 sm:px-6 rounded-xl text-base sm:text-lg"
            disabled={isSubmitting}
          >
            Clear
          </button>
          <button
            onClick={handleSave}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 sm:px-6 rounded-xl text-base sm:text-lg"
            disabled={isSubmitting || examDetails.examDates.length === 0}
          >
            {isSubmitting ? "Saving..." : "Save Exam"}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ManageExamDates;
