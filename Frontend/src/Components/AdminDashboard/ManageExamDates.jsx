import React, { useState } from "react";
import axios from "axios";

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

  const [isSaved, setIsSaved] = useState(false);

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

  const handleAddRow = (e) => {
    e.preventDefault();
    if (!newExamRow.examDate || !newExamRow.examDuty || !newExamRow.relieverDuty) {
      alert("Please fill in all fields before adding a row.");
      return;
    }

    const selectedDate = new Date(newExamRow.examDate);
    const currentPlusFive = new Date();
    currentPlusFive.setDate(currentPlusFive.getDate() + 5);

    if (selectedDate < currentPlusFive) {
      alert("Exam Date must be at least 5 days from today.");
      return;
    }

    setExamDetails((prevState) => ({
      ...prevState,
      examDates: [...prevState.examDates, newExamRow],
    }));

    setNewExamRow({
      examDate: "",
      examDuty: "",
      relieverDuty: "",
    });
  };

  const handleSave = async () => {
    if (examDetails.examDates.length === 0) {
      alert("Please add at least one exam date before saving.");
      return;
    }

    const dueDate = new Date(examDetails.dueDate);
    const earliestExamDate = new Date(
      Math.min(...examDetails.examDates.map((d) => new Date(d.examDate)))
    );

    const latestAllowedDue = new Date(earliestExamDate);
    latestAllowedDue.setDate(latestAllowedDue.getDate() - 2);

    if (dueDate > latestAllowedDue) {
      alert(
        `Due Date should be at least 2 days before the first exam date (${formatDate(
          latestAllowedDue
        )})`
      );
      return;
    }

    try {
      await axios.post("http://localhost:3000/api/v1/exam/exams", examDetails);
      setIsSaved(true);
      alert("Exam details saved successfully!");
    } catch (error) {
      console.error("Error saving exam details:", error);
      alert("Failed to save exam details.");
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
    setIsSaved(false);
    alert("Form cleared.");
  };

  const handleEditDate = (index) => {
    const row = examDetails.examDates[index];
    setNewExamRow(row);
    const updatedRows = examDetails.examDates.filter((_, idx) => idx !== index);
    setExamDetails((prevState) => ({
      ...prevState,
      examDates: updatedRows,
    }));
  };

  const handleDeleteDate = (index) => {
    const updatedRows = examDetails.examDates.filter((_, idx) => idx !== index);
    setExamDetails((prevState) => ({
      ...prevState,
      examDates: updatedRows,
    }));
  };

  return (
    <section className="p-6 space-y-6 relative">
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
            <div className="grid grid-cols-3 gap-6">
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
                  <td className="px-4 py-2">{row.examDate}</td>
                  <td className="px-4 py-2">{row.examDuty}</td>
                  <td className="px-4 py-2">{row.relieverDuty}</td>
                  <td className="px-4 py-2 flex gap-2">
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
      )}

      <div className="flex justify-between mt-6">
        <button
          onClick={handleClear}
          className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-3 rounded-lg"
        >
          Clear
        </button>
        <button
          onClick={handleSave}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Save Exam
        </button>
      </div>
    </section>
  );
};

export default ManageExamDates;
