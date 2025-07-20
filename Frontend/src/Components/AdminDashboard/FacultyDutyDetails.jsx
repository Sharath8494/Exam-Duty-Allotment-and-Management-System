import React from "react";
import { motion } from "framer-motion";
import DutyReportGenerator from "./DutyReportGenerator";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const FacultyDutyDetails = ({ faculty, onGenerateReport }) => {
  const hasDuties = faculty.duties[0].exam !== "No duties assigned";

  return (
    <motion.div
      className="mt-8"
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl font-bold text-zinc-800 dark:text-white">
          Duty Details for {faculty.name}
        </h3>
        <DutyReportGenerator faculty={faculty} onGenerate={onGenerateReport} />
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-md border border-gray-200 dark:border-zinc-700 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <p className="text-sm text-gray-500 dark:text-zinc-400">Email</p>
            <p className="font-medium text-gray-900 dark:text-white">{faculty.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-zinc-400">Department</p>
            <p className="font-medium text-gray-900 dark:text-white">{faculty.department}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-zinc-400">Total Duties</p>
            <p className="font-medium text-gray-900 dark:text-white">
              {hasDuties ? faculty.duties.length : 0}
            </p>
          </div>
        </div>

        {!hasDuties ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No exam duties assigned to this faculty member.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-md border dark:border-zinc-700">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-300">
                <tr>
                  <th className="p-3">Exam</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Duty Type</th>
                </tr>
              </thead>
              <tbody className="text-gray-800 dark:text-gray-200">
                {faculty.duties.map((duty, i) => (
                  <tr
                    key={i}
                    className="border-t border-gray-100 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 transition"
                  >
                    <td className="p-3">{duty.exam}</td>
                    <td className="p-3">
                      {new Date(duty.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          duty.duty === "Exam Duty"
                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                            : duty.duty === "Reliever Duty"
                            ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                            : "text-gray-500 dark:text-gray-400"
                        }`}
                      >
                        {duty.duty}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default FacultyDutyDetails;
