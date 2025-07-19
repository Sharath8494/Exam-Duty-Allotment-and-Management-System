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

    const rows = dutyData.map((entry) => [
      entry.user_name,
      entry.department,
      new Date(entry.exam_date).toLocaleDateString("en-GB"),
      entry.duty_type,
      entry.session,
    ]);

    const docDefinition = {
      content: [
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
          margin: [0, 0, 0, 10],
        },
        {
          style: "tableStyle",
          table: {
            headerRows: 1,
            widths: ["auto", "*", "*", "*", "*", "*"],
            body: [
              [
                { text: "S.No", bold: true },
                { text: "Faculty Name", bold: true },
                { text: "Department", bold: true },
                { text: "Exam Date", bold: true },
                { text: "Duty Type", bold: true },
                { text: "Session", bold: true },
              ],
              ...rows.map((r, index) => [
                index + 1,
                r[0],
                r[1],
                r[2],
                r[3],
                r[4],
              ]),
            ],
          },
          layout: "lightHorizontalLines",
          margin: [0, 10, 0, 20],
        },
        {
          columns: [
            {},
            {
              width: "auto",
              text: `Date: ${new Date().toLocaleDateString("en-GB")}\n\nPrincipal`,
              alignment: "right",
              margin: [0, 0, 0, 20],
            },
          ],
        },
      ],
      styles: {
        title: {
          fontSize: 15,
          bold: true,
        },
        subheader: {
          fontSize: 12,
          bold: false,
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
