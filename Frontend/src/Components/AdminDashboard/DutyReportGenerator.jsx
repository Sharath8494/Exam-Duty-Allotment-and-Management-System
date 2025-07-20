import React, { useState, useEffect } from "react";
import axios from "axios";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";

pdfMake.vfs = pdfFonts.vfs;

const DutyReportGenerator = () => {
  const [examId, setExamId] = useState("");
  const [examList, setExamList] = useState([]);
  const [dutyData, setDutyData] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDarkMode(mediaQuery.matches);
    const handleChange = (e) => setIsDarkMode(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/v1/exam/exams-with-dates");
        setExamList(res.data);
      } catch (error) {
        console.error("Failed to load exams", error);
      }
    };
    fetchExams();
  }, []);

  const fetchDutyDetails = async () => {
    if (!examId) return;
    try {
      const res = await axios.get(
        `http://localhost:3000/api/v1/exam/user-selections-by-exam/${examId}`
      );
      setDutyData(res.data.data || []);
    } catch (err) {
      console.error("Error fetching duty details", err);
    }
  };

  const generatePdf = () => {
    if (dutyData.length === 0) return;
  
    // Group duties by user_name
    const grouped = dutyData.reduce((acc, curr) => {
      if (!acc[curr.user_name]) acc[curr.user_name] = [];
      acc[curr.user_name].push(curr);
      return acc;
    }, {});
  
    const content = [
      {
        text: "INVIGILATION DUTY FOR END SEM EXAMINATIONS",
        style: "title",
        alignment: "center",
        margin: [0, 0, 0, 20],
      },
      {
        text: `Exam ID: ${examId}`,
        style: "subheader",
        alignment: "center",
        margin: [0, 0, 0, 20],
      },
    ];
  
    // Generate a table per faculty
    Object.entries(grouped).forEach(([name, duties], idx) => {
      content.push(
    
        {
          style: "tableStyle",
          table: {
            headerRows: 2,
            widths: ["auto", "*", "*", "*", "*"],
            body: [
              // 👇 Name row as first row, spanning all 5 columns
              [
                { text: name, bold: true, colSpan: 5, alignment: "center", fillColor: "#f2f2f2" },
                {}, {}, {}, {}
              ],
              // 👇 Table headers
              [
                { text: "S.No", bold: true },
                { text: "Department", bold: true },
                { text: "Exam Date", bold: true },
                { text: "Duty Type", bold: true },
                { text: "Session", bold: true },
              ],
              // 👇 Data rows
              ...duties.map((duty, i) => [
                i + 1,
                duty.department,
                new Date(duty.exam_date).toLocaleDateString("en-GB"),
                duty.duty_type,
                duty.session,
              ]),
            ],
          },
          layout: {
            hLineWidth: () => 0.8,
            vLineWidth: () => 0.8,
            hLineColor: () => '#000000',
            vLineColor: () => '#000000',
            paddingLeft: () => 4,
            paddingRight: () => 4,
            paddingTop: () => 2,
            paddingBottom: () => 2,
          },
        }
        
      );
    });
  
    content.push({
      columns: [
        {},
        {
          width: "auto",
          text: `Date: ${new Date().toLocaleDateString("en-GB")}\n\nPrincipal`,
          alignment: "right",
          margin: [0, 20, 0, 0],
        },
      ],
    });
  
    const docDefinition = {
      content,
      styles: {
        title: {
          fontSize: 15,
          bold: true,
        },
        subheader: {
          fontSize: 12,
          bold: false,
        },
        facultyHeader: {
          fontSize: 11,
          bold: true,
          decoration: "underline",
        },
        tableStyle: {
          margin: [0, 5, 0, 15],
        },
      },
      defaultStyle: {
        fontSize: 10,
      },
    };
  
    pdfMake.createPdf(docDefinition).download(`Duty_Report_${examId}.pdf`);
  };
  

  return (
    <div
      className={`p-2 sm:p-4 md:p-6 rounded-lg shadow-lg w-full max-w-3xl mx-auto mt-8 sm:mt-12 overflow-auto ${
        isDarkMode ? "bg-zinc-800 text-white" : "bg-white text-gray-800"
      }`}
    >
      <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
        Generate Exam-Wise Invigilation Report
      </h2>

      <select
        value={examId}
        onChange={(e) => setExamId(e.target.value)}
        className={`w-full mb-4 px-3 sm:px-4 py-2 rounded-md border text-base sm:text-lg ${
          isDarkMode
            ? "bg-zinc-700 text-white border-zinc-600"
            : "bg-gray-50 text-gray-900 border-gray-300"
        }`}
      >
        <option value="">Select Exam</option>
        {examList.map((exam) => (
          <option key={exam.examId} value={exam.examId}>
            {exam.examName} ({exam.examId})
          </option>
        ))}
      </select>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <button
          onClick={fetchDutyDetails}
          className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-2 rounded shadow-md text-base sm:text-lg"
        >
          📥 Load Duty Data
        </button>

        {dutyData.length > 0 && (
          <button
            onClick={generatePdf}
            className="bg-green-600 hover:bg-green-700 text-white px-3 sm:px-4 py-2 rounded shadow-md text-base sm:text-lg"
          >
            📄 Generate PDF
          </button>
        )}
      </div>
    </div>
  );
};

export default DutyReportGenerator;
