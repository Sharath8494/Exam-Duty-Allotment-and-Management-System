import React, { useState, useEffect } from "react";
import axios from "axios";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";

pdfMake.vfs = pdfFonts.vfs;

const DutyReportGenerator = () => {
  const [examId, setExamId] = useState("");
  const [examList, setExamList] = useState([]);
  const [dutyData, setDutyData] = useState([]);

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
      console.log(res.data)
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
      entry.session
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
            widths: ["auto", "*", "*", "*", "*","*"],
            body: [
              [
                { text: "S.No", bold: true },
                { text: "Faculty Name", bold: true },
                { text: "Department", bold: true },
                { text: "Exam Date", bold: true },
                { text: "Duty Type", bold: true },
                {text:"Session",bold:true}
              ],
              ...rows.map((r, index) => [
                index + 1,
                r[0],
                r[1],
                r[2],
                r[3],
                r[4]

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
    <div className="p-6 bg-white dark:bg-zinc-900 rounded-lg shadow-lg max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-zinc-800 dark:text-zinc-100">
        Generate Exam-Wise Invigilation Report
      </h2>

      <select
        value={examId}
        onChange={(e) => setExamId(e.target.value)}
        className="w-full mb-4 px-4 py-2 rounded-md border border-gray-300 dark:border-zinc-600 bg-gray-50 dark:bg-zinc-800 text-zinc-900 dark:text-white"
      >
        <option value="">Select Exam</option>
        {examList.map((exam) => (
          <option key={exam.examId} value={exam.examId}>
            {exam.examName} ({exam.examId})
          </option>
        ))}
      </select>

      <div className="flex gap-4">
        <button
          onClick={fetchDutyDetails}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded"
        >
          📥 Load Duty Data
        </button>

        {dutyData.length > 0 && (
          <button
            onClick={generatePdf}
            className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded"
          >
            📄 Generate PDF
          </button>
        )}
      </div>
    </div>
  );
};

export default DutyReportGenerator;
