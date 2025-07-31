import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, BookOpen, CheckCircle, AlertCircle, Eye, RefreshCw, Shield, Users, XCircle } from 'lucide-react';

const ShowSelection = () => {
  const [selections, setSelections] = useState([]);
  const [examData, setExamData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const hasFetched = useRef(false);

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('user'));
  } catch (e) {
    console.error("Error parsing user from localStorage:", e);
  }

  const userId = user?.id;

  // Group selections by exam ID
  const groupSelectionsByExam = (selections) => {
    const grouped = {};

    selections.forEach(selection => {
      const examId = selection.exam_id;
      if (!grouped[examId]) {
        grouped[examId] = {
          examId: examId,
          examName: selection.exam_name || `Exam ${examId}`,
          dates: []
        };
      }
      grouped[examId].dates.push(selection);
    });

    return Object.values(grouped);
  };

  const fetchSelections = () => {
    if (!userId) return;

    setLoading(true);
    setRefreshing(true);

    axios
      .get(`http://localhost:3000/api/v1/exam/saved-selections/${userId}`)
      .then((res) => {
        if (res.data.success && Array.isArray(res.data.data)) {
          setSelections(res.data.data);
          setExamData(groupSelectionsByExam(res.data.data));
        } else {
          setSelections([]);
          setExamData([]);
        }
        setError(null);
      })
      .catch((err) => {
        setError(err.message || "Failed to fetch data.");
        setSelections([]);
        setExamData([]);
      })
      .finally(() => {
        setLoading(false);
        setRefreshing(false);
      });
  };

  useEffect(() => {
    if (!userId || hasFetched.current) return;
    hasFetched.current = true;
    fetchSelections();
  }, [userId]);

  if (!userId) return <Navigate to="/" replace />;

  const getDutyTypeColor = (dutyType) => {
    switch (dutyType?.toLowerCase()) {
      case 'exam_duty':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'reliever_duty':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'not_available':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getDutyTypeIcon = (dutyType) => {
    switch (dutyType?.toLowerCase()) {
      case 'exam_duty':
        return <Shield className="w-4 h-4" />;
      case 'reliever_duty':
        return <Users className="w-4 h-4" />;
      case 'not_available':
        return <XCircle className="w-4 h-4" />;
      default:
        return <CheckCircle className="w-4 h-4" />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (session) => {
    const timeMap = {
      morning: '9:00 AM - 12:00 PM',
      afternoon: '1:00 PM - 4:00 PM',
      evening: '5:00 PM - 8:00 PM'
    };
    return timeMap[session] || session;
  };

  const handleRefresh = () => {
    fetchSelections();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <Eye className="w-6 h-6 mr-3 text-blue-600" />
              Your Exam Selections
            </h1>
            <p className="text-gray-600 mt-1">
              View all your exam duty selections organized by exam
            </p>
          </div>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your exam selections...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Data</h3>
          <p className="text-red-700 mb-4">{error}</p>
          <button
            onClick={handleRefresh}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && examData.length === 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
          <BookOpen className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-yellow-800 mb-2">No Selections Found</h3>
          <p className="text-yellow-700">
            You haven't made any exam duty selections yet. Go to the exam dates section to make your selections.
          </p>
        </div>
      )}

      {/* Exam Tables */}
      {!loading && !error && examData.length > 0 && (
        <div className="space-y-8">
          {examData.map((exam, examIndex) => (
            <motion.div
              key={exam.examId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: examIndex * 0.1 }}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              {/* Exam Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold flex items-center">
                      <BookOpen className="w-5 h-5 mr-2" />
                      {exam.examName}
                    </h2>
                    <p className="text-blue-100 mt-1">Exam ID: {exam.examId}</p>
                  </div>
                  <div className="text-right">
                    <div className="bg-white/20 rounded-lg px-3 py-1">
                      <span className="text-sm font-medium">
                        {exam.dates.length} Selection{exam.dates.length !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Exam Dates Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Exam Date
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Session & Time
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Duty Type
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Reason
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {exam.dates.map((selection, dateIndex) => (
                      <motion.tr
                        key={selection.selection_id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (examIndex * 0.1) + (dateIndex * 0.05) }}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        {/* Exam Date */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                            <span className="text-sm font-medium text-gray-900">
                              {formatDate(selection.exam_date)}
                            </span>
                          </div>
                        </td>

                        {/* Session & Time */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 text-gray-400 mr-2" />
                            <div>
                              <div className="text-sm font-medium text-gray-900 capitalize">
                                {selection.session}
                              </div>
                              <div className="text-xs text-gray-500">
                                {formatTime(selection.session)}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Duty Type */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getDutyTypeColor(selection.duty_type)}`}>
                            {getDutyTypeIcon(selection.duty_type)}
                            <span className="ml-1 capitalize">
                              {selection.duty_type.replace('_', ' ')}
                            </span>
                          </div>
                        </td>

                        {/* Status */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                            <span className="text-sm text-green-700 font-medium">Submitted</span>
                          </div>
                        </td>

                        {/* Reason */}
                        <td className="px-6 py-4">
                          {selection.reason ? (
                            <div className="text-sm text-gray-700 max-w-xs">
                              <p className="truncate" title={selection.reason}>
                                {selection.reason}
                              </p>
                            </div>
                          ) : (
                            <span className="text-sm text-gray-400 italic">No reason provided</span>
                          )}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Table Footer with Summary */}
              <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>
                    Total selections for this exam: <strong>{exam.dates.length}</strong>
                  </span>
                  <div className="flex space-x-4">
                    <span>
                      Exam Duties: <strong className="text-blue-600">
                        {exam.dates.filter(d => d.duty_type === 'exam_duty').length}
                      </strong>
                    </span>
                    <span>
                      Reliever Duties: <strong className="text-green-600">
                        {exam.dates.filter(d => d.duty_type === 'reliever_duty').length}
                      </strong>
                    </span>
                    <span>
                      Not Available: <strong className="text-red-600">
                        {exam.dates.filter(d => d.duty_type === 'not_available').length}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Overall Summary */}
      {!loading && !error && selections.length > 0 && (
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-indigo-900 mb-4">Overall Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div className="bg-white rounded-lg p-4 border border-indigo-100">
              <span className="font-medium text-indigo-800">Total Exams:</span>
              <span className="ml-2 text-indigo-700 font-bold text-lg">{examData.length}</span>
            </div>
            <div className="bg-white rounded-lg p-4 border border-blue-100">
              <span className="font-medium text-blue-800">Total Selections:</span>
              <span className="ml-2 text-blue-700 font-bold text-lg">{selections.length}</span>
            </div>
            <div className="bg-white rounded-lg p-4 border border-green-100">
              <span className="font-medium text-green-800">Exam Duties:</span>
              <span className="ml-2 text-green-700 font-bold text-lg">
                {selections.filter(s => s.duty_type === 'exam_duty').length}
              </span>
            </div>
            <div className="bg-white rounded-lg p-4 border border-red-100">
              <span className="font-medium text-red-800">Reliever Duties:</span>
              <span className="ml-2 text-red-700 font-bold text-lg">
                {selections.filter(s => s.duty_type === 'reliever_duty').length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShowSelection;
