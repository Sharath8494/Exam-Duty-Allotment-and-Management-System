import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, Save, Trash2, Edit3, Plus } from "lucide-react";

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
    <div className="w-full min-h-screen bg-gray-50 px-4 py-8">
      <ToastContainer position="top-right" autoClose={5000} theme="light" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Exam Details</h1>
          <p className="text-gray-600">Create and configure examination schedules with duty assignments</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
        >
          {/* Exam Basic Information */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-2 mb-4">
              <Calendar className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">Basic Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Exam ID <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="examId"
                  placeholder="Enter exam ID (e.g., MID-2024-01)"
                  value={examDetails.examId}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Exam Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="examName"
                  placeholder="Enter exam name"
                  value={examDetails.examName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Due Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="dueDate"
                  min={formatDate(new Date())}
                  value={examDetails.dueDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          {/* Add Exam Dates Section */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-2 mb-4">
              <Plus className="w-5 h-5 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900">Add Exam Dates</h2>
            </div>

            <form onSubmit={handleAddRow} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Exam Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="examDate"
                    min={minExamDate}
                    value={newExamRow.examDate}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Exam Duties <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="examDuty"
                    min="1"
                    placeholder="Number of exam duties"
                    value={newExamRow.examDuty}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reliever Duties <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="relieverDuty"
                    min="1"
                    placeholder="Number of reliever duties"
                    value={newExamRow.relieverDuty}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Session <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="session"
                    value={newExamRow.session}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
                  >
                    <option value="" disabled>Select Session</option>
                    <option value="morning">Morning</option>
                    <option value="afternoon">Afternoon</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Exam Date</span>
                </button>
              </div>
            </form>
          </div>

          {/* Added Exam Dates Table */}
          {examDetails.examDates.length > 0 && (
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center space-x-2 mb-4">
                <Calendar className="w-5 h-5 text-purple-600" />
                <h2 className="text-xl font-semibold text-gray-900">Added Exam Dates</h2>
                <span className="bg-purple-100 text-purple-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
                  {examDetails.examDates.length} {examDetails.examDates.length === 1 ? 'date' : 'dates'}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Date</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Exam Duties</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Reliever Duties</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Session</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {examDetails.examDates.map((row, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {new Date(row.examDate).toLocaleDateString('en-US', {
                            weekday: 'short',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4 text-blue-500" />
                            <span>{row.examDuty}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4 text-green-500" />
                            <span>{row.relieverDuty}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            row.session === 'morning'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-orange-100 text-orange-800'
                          }`}>
                            <Clock className="w-3 h-3 mr-1" />
                            {row.session.charAt(0).toUpperCase() + row.session.slice(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleEditDate(index)}
                              className="inline-flex items-center space-x-1 bg-yellow-100 text-yellow-700 hover:bg-yellow-200 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                            >
                              <Edit3 className="w-3 h-3" />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={() => handleDeleteDate(index)}
                              className="inline-flex items-center space-x-1 bg-red-100 text-red-700 hover:bg-red-200 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="p-6 bg-gray-50">
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <button
                onClick={handleClear}
                className="inline-flex items-center justify-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white py-3 px-6 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isSubmitting}
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear Form</span>
              </button>

              <button
                onClick={handleSave}
                className="inline-flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-8 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isSubmitting || examDetails.examDates.length === 0}
              >
                <Save className="w-4 h-4" />
                <span>{isSubmitting ? "Saving..." : "Save Exam"}</span>
              </button>
            </div>

            {examDetails.examDates.length === 0 && (
              <p className="text-sm text-gray-500 mt-2 text-center">
                Add at least one exam date before saving
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ManageExamDates;
