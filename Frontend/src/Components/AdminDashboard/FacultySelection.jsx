import React, { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import logo from "../../assets/logo.png";

const facultyData = [
  {
    name: "Dr. Aditi Sharma",
    email: "aditi.sharma@college.edu",
    department: "Mathematics",
    duties: [
      { exam: "Maths Final", date: "2025-05-10", duty: "Exam Duty" },
      { exam: "Physics Midterm", date: "2025-05-12", duty: "Reliever Duty" },
      { exam: "Chemistry Lab", date: "2025-05-15", duty: "Exam Duty" },
      { exam: "Biology Viva", date: "2025-05-17", duty: "None" },
      { exam: "English Final", date: "2025-05-19", duty: "Reliever Duty" },
      { exam: "Computer Practical", date: "2025-05-21", duty: "Exam Duty" },
    ],
  },
  // Add other faculty data here
];

const FacultyDutyCards = () => {
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  const generateReport = (faculty) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    // College Header
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Prestige Engineering College", pageWidth / 2, 20, { align: "center" });

    doc.addImage(logo, "PNG", pageWidth - 40, 10, 25, 25); // top-right logo

    // Faculty Info
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Faculty Name: ${faculty.name}`, 14, 45);
    doc.text(`Email: ${faculty.email}`, 14, 52);
    doc.text(`Department: ${faculty.department}`, 14, 59);

    doc.setDrawColor(0);
    doc.rect(10, 10, pageWidth - 20, 270); // page border

    // Duty Table
    const tableRows = faculty.duties.map((duty, idx) => [
      idx + 1,
      duty.exam,
      duty.date,
      duty.duty,
    ]);

    autoTable(doc, {
      startY: 65,
      head: [["#", "Exam Name", "Date", "Duty Type"]],
      body: tableRows,
      theme: "grid",
      styles: { font: "helvetica", fontSize: 10 },
      headStyles: { fillColor: [41, 128, 185] },
      margin: { left: 14, right: 14 },
    });

    doc.setFontSize(10);
    doc.text("Principal", pageWidth - 45, 280);
    doc.line(pageWidth - 60, 275, pageWidth - 20, 275); // signature line

    doc.save(`${faculty.name.replace(/\s+/g, "_")}_Duty_Report.pdf`);
  };

  return (
    <div className="p-4 mt-14 ml-10 sm:p-6 lg:p-8">
      {/* Faculty List Table */}
      <table className="min-w-full table-auto border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Email</th>
            <th className="px-4 py-2 text-left">Department</th>
            <th className="px-4 py-2 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {facultyData.map((faculty, index) => (
            <tr key={index} className="border-t">
              <td className="px-4 py-2">{faculty.name}</td>
              <td className="px-4 py-2">{faculty.email}</td>
              <td className="px-4 py-2">{faculty.department}</td>
              <td className="px-4 py-2">
                <button
                  onClick={() => setSelectedFaculty(faculty)}
                  className="bg-indigo-600 text-white px-4 py-2 rounded"
                >
                  Preview
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Preview Section */}
      {selectedFaculty && (
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-gray-800">Preview Selection</h3>
          <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-5 mt-4">
            <h4 className="text-lg font-semibold">{selectedFaculty.name}</h4>
            <p className="text-sm text-gray-500">{selectedFaculty.email}</p>
            <p className="text-sm text-gray-500">{selectedFaculty.department}</p>

            <table className="w-full text-sm mt-4">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-2">Exam</th>
                  <th className="text-left p-2">Date</th>
                  <th className="text-left p-2">Duty</th>
                </tr>
              </thead>
              <tbody>
                {selectedFaculty.duties.map((duty, i) => (
                  <tr key={i} className="border-t">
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

            <button
              onClick={() => generateReport(selectedFaculty)}
              className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded shadow"
            >
              Generate Report
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacultyDutyCards;