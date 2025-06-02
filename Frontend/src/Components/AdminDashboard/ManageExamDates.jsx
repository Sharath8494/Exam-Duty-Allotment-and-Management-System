import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ManageExamDates = () => {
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
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const today = new Date();
  const formatDate = (date) => date.toISOString().split("T")[0];

  const minExamDate = formatDate(new Date(today.setDate(today.getDate() + 5)));

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (["examId", "examName", "dueDate"].includes(name)) {
      setExamDetails((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    } else {
      setNewExamRow((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    }
  };

  const validateRow = () => {
    if (!newExamRow.examDate || !newExamRow.examDuty || !newExamRow.relieverDuty) {
      toast.error("Please fill in all fields before adding a row.");
      return false;
    }

    const selectedDate = new Date(newExamRow.examDate);
    const currentPlusFive = new Date();
    currentPlusFive.setDate(currentPlusFive.getDate() + 5);

    if (selectedDate < currentPlusFive) {
      toast.error("Exam Date must be at least 5 days from today.");
      return false;
    }

    if (parseInt(newExamRow.examDuty) <= 0 || parseInt(newExamRow.relieverDuty) <= 0) {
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
    setExamDetails({
      examId: "",
      examName: "",
      dueDate: "",
      examDates: [],
    });
    setNewExamRow({
      examDate: "",
      examDuty: "",
      relieverDuty: "",
    });
    toast.info("Form cleared successfully.");
  };

  const handleEditDate = (index) => {
    const row = examDetails.examDates[index];
    setNewExamRow(row);
    const updatedRows = examDetails.examDates.filter((_, idx) => idx !== index);
    setExamDetails((prevState) => ({
      ...prevState,
      examDates: updatedRows,
    }));
    toast.info("Exam date ready for editing.");
  };

  const handleDeleteDate = (index) => {
    const updatedRows = examDetails.examDates.filter((_, idx) => idx !== index);
    setExamDetails((prevState) => ({
      ...prevState,
      examDates: updatedRows,
    }));
    toast.success("Exam date removed successfully.");
  };

  return (
    <section className="p-6 space-y-6 relative">
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />

      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 rounded-lg shadow-lg">
        <div>
          <label htmlFor="examId" className="block font-bold text-white mb-1">Exam ID</label>
          <input
            type="text"
            id="examId"
            name="examId"
            value={examDetails.examId}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border rounded-lg"
            placeholder="Enter Exam ID"
            required
          />
        </div>
        <div className="mt-4">
          <label htmlFor="examName" className="block font-bold text-white mb-1">Exam Name</label>
          <input
            type="text"
            id="examName"
            name="examName"
            value={examDetails.examName}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border rounded-lg"
            placeholder="Enter Exam Name"
            required
          />
        </div>
        <div className="mt-4">
          <label htmlFor="dueDate" className="block font-bold text-white mb-1">Due date</label>
          <input
            type="date"
            id="dueDate"
            name="dueDate"
            value={examDetails.dueDate}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border rounded-lg"
            min={formatDate(new Date())}
            required
          />
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg mt-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Add Exam Dates and Duty Details</h3>
          <form onSubmit={handleAddRow} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="examDate" className="block font-bold text-gray-700 mb-1">Exam Date</label>
                <input
                  type="date"
                  name="examDate"
                  value={newExamRow.examDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  min={minExamDate}
                  required
                />
              </div>
              <div>
                <label htmlFor="examDuty" className="block font-bold text-gray-700 mb-1">Number of Exam Duties</label>
                <input
                  type="number"
                  name="examDuty"
                  value={newExamRow.examDuty}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  min="1"
                  required
                />
              </div>
              <div>
                <label htmlFor="relieverDuty" className="block font-bold text-gray-700 mb-1">Number of Reliever Duties</label>
                <input
                  type="number"
                  name="relieverDuty"
                  value={newExamRow.relieverDuty}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  min="1"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg mt-6"
            >
              Add Row
            </button>
          </form>
        </div>
      </div>

      {examDetails.examDates.length > 0 && (
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 mt-6 p-6 rounded-lg shadow-lg">
          <h4 className="text-lg font-semibold text-white mb-4">Exam Dates</h4>
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto bg-gray-50 rounded-lg">
              <thead className="bg-gray-200 text-gray-700">
                <tr>
                  <th className="px-4 py-2">Exam Date</th>
                  <th className="px-4 py-2">Exam Duties</th>
                  <th className="px-4 py-2">Reliever Duties</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {examDetails.examDates.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-100">
                    <td className="px-4 py-2 text-center">{row.examDate}</td>
                    <td className="px-4 py-2 text-center">{row.examDuty}</td>
                    <td className="px-4 py-2 text-center">{row.relieverDuty}</td>
                    <td className="px-4 py-2 flex gap-2 justify-center">
                      <button
                        onClick={() => handleEditDate(index)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteDate(index)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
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

      <div className="flex flex-col sm:flex-row justify-between gap-4 mt-6">
        <button
          onClick={handleClear}
          className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-3 rounded-lg"
          disabled={isSubmitting}
        >
          Clear
        </button>
        <button
          onClick={handleSave}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg"
          disabled={isSubmitting || examDetails.examDates.length === 0}
        >
          {isSubmitting ? "Saving..." : "Save Exam"}
        </button>
      </div>
    </section>
  );
};

export default ManageExamDates;