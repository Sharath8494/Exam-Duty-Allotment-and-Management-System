import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Typography,
  Button,
  Box,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const ManualAssignExamDuty = () => {
  const [examDates, setExamDates] = useState([]);
  const [expandedExamId, setExpandedExamId] = useState(null);
  const [selectedExam, setSelectedExam] = useState(null);
  const [availableFaculties, setAvailableFaculties] = useState([]);
  const [selectedFaculty, setSelectedFaculty] = useState("");
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/v1/exam/exams-with-dates")
      .then((res) => setExamDates(res.data))
      .catch((err) => console.error("Error fetching exams:", err));
  }, []);

  const handleManualAssignClick = (exam) => {
    setSelectedExam(exam);
    setExpandedExamId(exam.examId);
    // Fake API call to get faculties (replace with real one)
    axios.get("http://localhost:3000/api/v1/faculties/available").then((res) => {
      setAvailableFaculties(res.data);
    });
  };

  const handleFacultySelect = (event) => {
    setSelectedFaculty(event.target.value);
  };

  const handleAssignClick = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedFaculty("");
  };

  return (
    <Box p={4}>
      <Typography variant="h4" color="primary" align="center" gutterBottom>
        All Scheduled Exam Dates
      </Typography>

      {examDates.map((exam) => {
        const hasRemainingSlots = exam.dates.some(
          (d) => d.examDutyCount - (d.examDutyFilled || 0) > 0
        );

        return (
          <Accordion key={exam.examId} expanded={expandedExamId === exam.examId}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              onClick={() => setExpandedExamId(expandedExamId === exam.examId ? null : exam.examId)}
            >
              <Typography variant="h6">{exam.examName} ({exam.examId})</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Box mb={2}>
                {hasRemainingSlots && (
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => handleManualAssignClick(exam)}
                  >
                    Manual Assign
                  </Button>
                )}
              </Box>

              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Exam Date</TableCell>
                      <TableCell>Required</TableCell>
                      <TableCell>Filled</TableCell>
                      <TableCell>Remaining</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {exam.dates.map((date, i) => (
                      <TableRow key={i}>
                        <TableCell>{new Date(date.examDate).toLocaleDateString()}</TableCell>
                        <TableCell>{date.examDutyCount}</TableCell>
                        <TableCell>{date.examDutyFilled || 0}</TableCell>
                        <TableCell>
                          {date.examDutyCount - (date.examDutyFilled || 0) <= 0 ? (
                            <Typography color="error">Full</Typography>
                          ) : (
                            date.examDutyCount - (date.examDutyFilled || 0)
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </AccordionDetails>
          </Accordion>
        );
      })}

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Assign Faculty to Exam Duty</DialogTitle>
        <DialogContent>
          <FormControl fullWidth margin="normal">
            <InputLabel>Select Faculty</InputLabel>
            <Select value={selectedFaculty} onChange={handleFacultySelect} label="Select Faculty">
              {availableFaculties.map((faculty) => (
                <MenuItem key={faculty.id} value={faculty.id}>
                  {faculty.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Box mt={3}>
            <Typography variant="subtitle1" gutterBottom>
              Choose Available Date:
            </Typography>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Exam Date</TableCell>
                    <TableCell>Remaining Slots</TableCell>
                    <TableCell>Select</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {selectedExam?.dates.map((date, idx) => {
                    const remaining = date.examDutyCount - (date.examDutyFilled || 0);
                    if (remaining <= 0) return null;
                    return (
                      <TableRow key={idx}>
                        <TableCell>{new Date(date.examDate).toLocaleDateString()}</TableCell>
                        <TableCell>{remaining}</TableCell>
                        <TableCell>
                          <Button variant="outlined" size="small" color="primary">
                            Assign
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            Cancel
          </Button>
          <Button variant="contained" color="primary">
            Confirm Assignment
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ManualAssignExamDuty;
