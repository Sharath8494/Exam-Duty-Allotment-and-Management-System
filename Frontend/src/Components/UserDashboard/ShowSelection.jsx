import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, BookOpen, CheckCircle, AlertCircle } from 'lucide-react';

const ShowSelection = () => {
  const [selections, setSelections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const hasFetched = useRef(false);

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('user'));
  } catch (e) {
    console.error("Error parsing user from localStorage:", e);
  }

  const userId = user?.id;

  useEffect(() => {
    if (!userId || hasFetched.current) return;

    hasFetched.current = true;
    setLoading(true);

    axios
      .get(`http://localhost:3000/api/v1/exam/saved-selections/${userId}`)
      .then((res) => {
        if (res.data.success && Array.isArray(res.data.data)) {
          setSelections(res.data.data);
        } else {
          setSelections([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to fetch data.");
        setLoading(false);
      });
  }, [userId]);

  if (!userId) return <Navigate to="/" replace />;

  const getDutyTypeColor = (dutyType) => {
    switch (dutyType?.toLowerCase()) {
      case 'exam_duty':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'reliever_duty':
        return 'bg-green-50 text-green-700 border-green-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getDutyTypeIcon = (dutyType) => {
    switch (dutyType?.toLowerCase()) {
      case 'exam_duty':
        return <BookOpen className="w-4 h-4" />;
      case 'reliever_duty':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Exam Duty Selections</h1>
          <p className="text-gray-600">Review and manage your selected exam duties</p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4" />
            <p className="text-gray-600">Loading your selections...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Data</h3>
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && selections.length === 0 && (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Selections Found</h3>
            <p className="text-gray-600 mb-6">You haven't selected any exam duties yet.</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Refresh
            </button>
          </div>
        )}

        {/* Selections Grid */}
        {!loading && !error && selections.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selections.map((item, index) => (
              <motion.div
                key={item.selection_id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:border-blue-300"
              >
                {/* Duty Type Badge */}
                <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium border mb-4 ${getDutyTypeColor(item.duty_type)}`}>
                  {getDutyTypeIcon(item.duty_type)}
                  <span>{item.duty_type?.replace('_', ' ').toUpperCase()}</span>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-gray-700">
                    <BookOpen className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium">Exam ID:</span>
                    <span className="text-sm">{item.exam_id}</span>
                  </div>

                  <div className="flex items-center space-x-2 text-gray-700">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium">Date:</span>
                    <span className="text-sm">{new Date(item.exam_date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}</span>
                  </div>

                  <div className="flex items-center space-x-2 text-gray-700">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium">Session:</span>
                    <span className="text-sm capitalize">{item.session}</span>
                  </div>

                  {item.reason && (
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-600 font-medium mb-1">Reason:</p>
                      <p className="text-sm text-gray-800">{item.reason}</p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-500">
                    Selected on {new Date(item.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Summary */}
        {!loading && !error && selections.length > 0 && (
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Selection Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium text-blue-800">Total Selections:</span>
                <span className="ml-2 text-blue-700">{selections.length}</span>
              </div>
              <div>
                <span className="font-medium text-blue-800">Exam Duties:</span>
                <span className="ml-2 text-blue-700">
                  {selections.filter(s => s.duty_type === 'exam_duty').length}
                </span>
              </div>
              <div>
                <span className="font-medium text-blue-800">Reliever Duties:</span>
                <span className="ml-2 text-blue-700">
                  {selections.filter(s => s.duty_type === 'reliever_duty').length}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShowSelection;
