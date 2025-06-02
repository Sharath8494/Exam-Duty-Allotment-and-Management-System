import React from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import logo from "../../assets/logo.png";

const DutyReportGenerator = ({ faculty, onGenerate }) => {
  const generateReport = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    // College Header
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Saint Joseph Engineering College Mangalore", pageWidth / 2, 20, { align: "center" });

    doc.addImage(logo, "PNG", pageWidth - 40, 10, 25, 25); // top-right logo

    // Faculty Info
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Faculty Name: ${faculty.name}`, 14, 45);
    doc.text(`Email: ${faculty.email}`, 14, 52);
    doc.text(`Department: ${faculty.department}`, 14, 59);

    doc.setDrawColor(0);
    doc.rect(10, 10, pageWidth - 20, 270); // page border

    // Filter out placeholder "No duties assigned" entries
    const validDuties = faculty.duties.filter(duty => duty.exam !== "No duties assigned");

    // Only create table if there are actual duties
    if (validDuties.length > 0) {
      const tableRows = validDuties.map((duty, idx) => [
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
    } else {
      doc.setFontSize(12);
      doc.text("No exam duties assigned", 14, 70);
    }

    doc.setFontSize(10);
    doc.text("Principal", pageWidth - 45, 280);
    doc.line(pageWidth - 60, 275, pageWidth - 20, 275); // signature line

    doc.save(`${faculty.name.replace(/\s+/g, "_")}_Duty_Report.pdf`);
    onGenerate && onGenerate();
  };

  return (
    <button
      onClick={generateReport}
      className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded shadow transition-colors"
    >
      Generate PDF Report
    </button>
  );
};

export default DutyReportGenerator;