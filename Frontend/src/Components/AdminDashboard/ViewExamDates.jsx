import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, BookOpen, AlertCircle, CheckCircle, Eye } from "lucide-react";

const ViewExamDates = () => {
  const [examDates, setExamDates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchExamDates = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          "http://localhost:3000/api/v1/exam/exams-with-dates"
        );
        setExamDates(response.data);
        setError(null);
      } catch (error) {
        console.error("Error fetching exam dates:", error);
        setError("Failed to load exam dates. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchExamDates();
  }, []);

  const getRemainingSlots = (required, filled) => {
    const remaining = required - filled;
    return remaining <= 0 ? (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
        <AlertCircle className="w-3 h-3 mr-1" />
        Full
      </span>
    ) : (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
        <CheckCircle className="w-3 h-3 mr-1" />
        {remaining} left
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4" />
        <p className="text-gray-600">Loading exam dates...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Data</h3>
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Scheduled Exam Dates</h1>
          <p className="text-gray-600 mt-1">View all scheduled examinations and duty assignments</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Eye className="w-4 h-4" />
          <span>{examDates.length} exam{examDates.length !== 1 ? 's' : ''} scheduled</span>
        </div>
      </div>

      {examDates.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Exams Scheduled</h3>
          <p className="text-gray-600">No exam dates have been scheduled yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {examDates.map((exam, examIndex) => (
            <motion.div
              key={exam.examId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: examIndex * 0.1 }}
              className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
            >
              {/* Exam Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold">{exam.examName}</h2>
                    <p className="text-blue-100 mt-1">Exam ID: {exam.examId}</p>
                    <p className="text-blue-100 mt-1">Due Date: {new Date(exam.dueDate).toLocaleDateString("en-US", {
                            weekday: 'short',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}</p>
                  </div>
                  <div className="text-right">
                    <div className="bg-white/20 rounded-lg px-3 py-1">
                      <span className="text-sm font-medium">{exam.dates.length} Date{exam.dates.length !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Exam Dates */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {exam.dates.map((date, dateIndex) => (
                    <motion.div
                      key={dateIndex}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (examIndex * 0.1) + (dateIndex * 0.05) }}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-blue-300 transition-colors"
                    >
                      {/* Date Info */}
                      <div className="flex items-center space-x-2 mb-3">
                        <Calendar className="w-4 h-4 text-blue-600" />
                        <span className="font-semibold text-gray-900">
                          {new Date(date.examDate).toLocaleDateString("en-US", {
                            weekday: 'short',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          date.session === 'morning'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-orange-100 text-orange-800'
                        }`}>
                          <Clock className="w-3 h-3 mr-1" />
                          {date.session.charAt(0).toUpperCase() + date.session.slice(1)}
                        </span>
                      </div>

                      {/* Duty Statistics */}
                      <div className="space-y-3">
                        {/* Exam Duty */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <BookOpen className="w-4 h-4 text-blue-500" />
                            <span className="text-sm font-medium text-gray-700">Exam Duty</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-600">
                              {date.examDutyFilled || 0}/{date.examDutyCount || 0}
                            </span>
                            {getRemainingSlots(date.examDutyCount, date.examDutyFilled || 0)}
                          </div>
                        </div>

                        {/* Reliever Duty */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Users className="w-4 h-4 text-green-500" />
                            <span className="text-sm font-medium text-gray-700">Reliever Duty</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-600">
                              {date.relieverDutyFilled || 0}/{date.relieverDutyCount || 0}
                            </span>
                            {date.relieverDutyCount > 0
                              ? getRemainingSlots(date.relieverDutyCount, date.relieverDutyFilled || 0)
                              : <span className="text-xs text-gray-500">N/A</span>
                            }
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewExamDates;
