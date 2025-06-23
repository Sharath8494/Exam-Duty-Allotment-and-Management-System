import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';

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

  return (
    <div className="min-h-screen bg-gray-800 text-white px-6 py-12 font-sans">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Your Saved Selections</h1>

        {loading && (
          <div className="flex justify-center mt-10">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-purple-500" />
          </div>
        )}

        {error && (
          <p className="text-red-500 text-center mt-4">{error}</p>
        )}

        {!loading && !error && selections.length === 0 && (
          <p className="text-center text-gray-400">No selections found.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {selections.map((item, index) => (
            <motion.div
              key={item.selection_id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 p-5 rounded-xl shadow-lg border border-gray-700 hover:shadow-purple-700/50 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-purple-400 mb-2">
                {item.duty_type}
              </h3>
              <p className="text-sm mb-1">
                <span className="text-gray-400">Exam ID:</span> {item.exam_id}
              </p>
              <p className="text-sm mb-1">
                <span className="text-gray-400">Exam Date:</span> {new Date(item.exam_date).toLocaleDateString()}
              </p>
              <p className="text-sm mb-1">
                <span className="text-gray-400">Session:</span> {item.session}
              </p>
              <p className="text-xs text-gray-500 mt-3">
                Created: {new Date(item.created_at).toLocaleString()}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShowSelection;
