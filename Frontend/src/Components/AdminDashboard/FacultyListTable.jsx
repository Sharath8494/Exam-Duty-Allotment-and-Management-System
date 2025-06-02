import React from "react";

const FacultyListTable = ({ facultyData, onSelectFaculty }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full table-auto border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Email</th>
            <th className="px-4 py-2 text-left">Department</th>
            <th className="px-4 py-2 text-left">Duty Count</th>
            <th className="px-4 py-2 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {facultyData.map((faculty, index) => {
            const dutyCount = faculty.duties[0].exam === "No duties assigned" ? 0 : faculty.duties.length;
            return (
              <tr key={index} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">{faculty.name}</td>
                <td className="px-4 py-2">{faculty.email}</td>
                <td className="px-4 py-2">{faculty.department}</td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${dutyCount > 0 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {dutyCount} {dutyCount === 1 ? 'duty' : 'duties'}
                  </span>
                </td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => onSelectFaculty(faculty)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded transition-colors"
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
  );
};

export default FacultyListTable;