import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Paper,
  Box,
  Pagination,
} from "@mui/material";

const SelectExamDates = () => {
  const [examList, setExamList] = useState([]);
  const [selectedSlots, setSelectedSlots] = useState({});
  const [page, setPage] = useState(1);
  const rowsPerPage = 2; // Customize how many exams to show per page

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/v1/exam/exams-with-dates")
      .then((res) => setExamList(res.data))
      .catch((err) => console.error("API error:", err));
  }, []);

  const toggleDateSelection = (key, type) => {
    setSelectedSlots((prev) => ({
      ...prev,
      [key]: prev[key] === type ? null : type,
    }));
  };

  const handleSave = () => {
    console.log("Selected Slots:", selectedSlots);
    // Send to backend if needed
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  // Pagination logic
  const paginatedExams = examList.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  if (!examList || examList.length === 0) {
    return <Typography>Loading or No Data...</Typography>;
  }

  return (
    <Box p={2}>
      <Typography variant="h5" gutterBottom>
        Select Exam Dates
      </Typography>

      {paginatedExams.map((exam) => (
        <Box key={exam.examId} mb={4}>
          <Typography variant="h6" gutterBottom color="primary">
            {exam.examId} - {exam.examName}
          </Typography>

          {exam.dates.length > 0 ? (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Exam Date</TableCell>
                    <TableCell>Exam Duty Count</TableCell>
                    <TableCell>Reliever Duty Count</TableCell>
                    <TableCell>Select Duty Type</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {exam.dates.map((dateObj, idx) => {
                    const dateStr = new Date(dateObj.examDate).toLocaleDateString();
                    const key = `${exam.examId}_${dateStr}`;
                    const selected = selectedSlots[key];

                    return (
                      <TableRow key={idx}>
                        <TableCell>{dateStr}</TableCell>
                        <TableCell>{dateObj.examDutyCount}</TableCell>
                        <TableCell>{dateObj.relieverDutyCount}</TableCell>
                        <TableCell>
                          <Button
                            variant={selected === "Exam Duty" ? "contained" : "outlined"}
                            color="success"
                            onClick={() => toggleDateSelection(key, "Exam Duty")}
                            sx={{ mr: 1 }}
                          >
                            Exam Duty
                          </Button>
                          <Button
                            variant={selected === "Reliever Duty" ? "contained" : "outlined"}
                            color="primary"
                            onClick={() => toggleDateSelection(key, "Reliever Duty")}
                          >
                            Reliever Duty
                          </Button>
                          
                        </TableCell>
                        
                      </TableRow>
                      
                    );
                  })}
                    <Button variant="contained" color="secondary" onClick={handleSave} sx={{ mb:2,mt:2}}>
          Save Selections
        </Button>
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <Typography variant="body2" color="text.secondary" mt={1}>
              No dates available for this exam.
            </Typography>
          )}
        </Box>
      ))}

      <Box mt={3} display="flex" justifyContent="space-between" alignItems="center">
      
        <Pagination
          count={Math.ceil(examList.length / rowsPerPage)}
          page={page}
          onChange={handlePageChange}
          variant="outlined"
          shape="rounded"
        />
      </Box>
    </Box>
  );
};

export default SelectExamDates;
