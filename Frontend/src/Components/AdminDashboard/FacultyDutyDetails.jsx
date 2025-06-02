import React from "react";
import DutyReportGenerator from "./DutyReportGenerator";

const FacultyDutyDetails = ({ faculty, onGenerateReport }) => {
  return (
    <div className="mt-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-gray-800">Duty Details for {faculty.name}</h3>
        <DutyReportGenerator faculty={faculty} onGenerate={onGenerateReport} />
      </div>
      
      <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-medium">{faculty.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Department</p>
            <p className="font-medium">{faculty.department}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Duties</p>
            <p className="font-medium">
              {faculty.duties[0].exam === "No duties assigned" ? 0 : faculty.duties.length}
            </p>
          </div>
        </div>

        {faculty.duties[0].exam === "No duties assigned" ? (
          <div className="text-center py-8 text-gray-500">
            No exam duties assigned to this faculty member
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-2">Exam</th>
                  <th className="text-left p-2">Date</th>
                  <th className="text-left p-2">Duty Type</th>
                </tr>
              </thead>
              <tbody>
                {faculty.duties.map((duty, i) => (
                  <tr key={i} className="border-t hover:bg-gray-50">
                    <td className="p-2">{duty.exam}</td>
                    <td className="p-2">{duty.date}</td>
                    <td className="p-2">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          duty.duty === "Exam Duty"
                            ? "bg-green-100 text-green-700"
                            : duty.duty === "Reliever Duty"
                            ? "bg-yellow-100 text-yellow-800"
                            : "text-gray-500"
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
    </div>
  );
};

export default FacultyDutyDetails;