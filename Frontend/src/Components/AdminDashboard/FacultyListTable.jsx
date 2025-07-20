import React from "react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const FacultyListTable = ({ facultyData, onSelectFaculty }) => {
  return (
    <motion.div
      className="mt-8"
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl font-bold text-zinc-800 dark:text-white">
          Faculty Duty Overview
        </h3>
      </div>
      <div className="overflow-x-auto bg-white dark:bg-zinc-900 rounded-2xl border border-gray-200 dark:border-zinc-700 shadow-sm">
        <table className="min-w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-zinc-200">
              <th className="px-4 py-3 text-left text-sm font-semibold">Name</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Email</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Department</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Duty Count</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {facultyData.map((faculty, index) => {
              const dutyCount =
                faculty.duties[0].exam === "No duties assigned" ? 0 : faculty.duties.length;

              return (
                <tr
                  key={index}
                  className="border-t border-gray-200 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
                >
                  <td className="px-4 py-3 text-sm text-zinc-800 dark:text-zinc-100">{faculty.name}</td>
                  <td className="px-4 py-3 text-sm text-zinc-700 dark:text-zinc-300">{faculty.email}</td>
                  <td className="px-4 py-3 text-sm text-zinc-700 dark:text-zinc-300">{faculty.department}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium 
                        ${dutyCount > 0 
                          ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' 
                          : 'bg-gray-100 text-gray-500 dark:bg-zinc-800 dark:text-zinc-400'
                        }`}
                    >
                      {dutyCount} {dutyCount === 1 ? "duty" : "duties"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => onSelectFaculty(faculty)}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 text-sm rounded-lg transition duration-200"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default FacultyListTable;
