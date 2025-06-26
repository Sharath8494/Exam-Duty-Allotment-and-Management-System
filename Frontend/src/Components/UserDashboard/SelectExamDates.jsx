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
  Container,
  TextField,
} from "@mui/material";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SelectExamDates = () => {
  const [originalExamList, setOriginalExamList] = useState([]);
  const [filteredExamList, setFilteredExamList] = useState([]);
  const [selectedSlots, setSelectedSlots] = useState({});
  const [savedSelections, setSavedSelections] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const rowsPerPage = 2;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        const userId = user?.id;
        if (!userId) {
          toast.error("User ID not found");
          return;
        }

        setLoading(true);
        toast.info("Loading exam data...");

        const examsRes = await axios.get(
          `http://localhost:3000/api/v1/exam/exams-with-dates?userId=${userId}`
        );

        const savedRes = await axios.get(
          `http://localhost:3000/api/v1/exam/saved-selections/${userId}`
        );

        setOriginalExamList(examsRes.data);
        setSavedSelections(savedRes.data.data || []);

        const savedSlots = {};
        savedRes.data.data.forEach((selection) => {
          const dateStr = new Date(selection.exam_date).toLocaleDateString();
          const key = `${selection.exam_id}_${dateStr}`;
          savedSlots[key] = {
            dutyType: selection.duty_type,
            session: selection.session,
            reason: selection.reason || "",
          };
        });

        setSelectedSlots(savedSlots);
      } catch (err) {
        console.error("Error fetching data:", err);
        toast.error(`Failed to load data: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (originalExamList.length === 0) return;

    const savedExamIds = [...new Set(savedSelections.map((s) => s.exam_id))];
    const filtered = originalExamList.filter(
      (exam) => !savedExamIds.includes(exam.examId)
    );

    setFilteredExamList(filtered);
  }, [originalExamList, savedSelections]);

  const toggleDateSelection = (key, type, session) => {
    setSelectedSlots((prev) => {
      if (type === "Not Available") {
        return {
          ...prev,
          [key]: {
            dutyType: "Not Available",
            session,
            reason: "",
          },
        };
      }

      return {
        ...prev,
        [key]:
          prev[key]?.dutyType === type
            ? null
            : {
                dutyType: type,
                session,
              },
      };
    });
  };

  const handleSave = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const userId = user?.id;
    if (!userId) {
      toast.error("User ID not found");
      return;
    }

    const newSelections = [];

    Object.entries(selectedSlots).forEach(([key, value]) => {
      if (!value || !value.dutyType) return;

      const [examId, examDate] = key.split("_");
      const { dutyType, session, reason } = value;

      const isAlreadySaved = savedSelections.some(
        (s) =>
          s.exam_id === examId &&
          new Date(s.exam_date).toLocaleDateString() === examDate
      );

      if (!isAlreadySaved) {
        newSelections.push({
          examId,
          examDate,
          dutyType,
          session,
          reason: reason || "",
        });
      }
    });

    if (newSelections.length === 0) {
      toast.warning("No new selections to save");
      return;
    }

    try {
      const saveToast = toast.loading("Saving selections...");

      await axios.post("http://localhost:3000/api/v1/exam/save-selections", {
        userId,
        selections: newSelections,
      });

      const savedRes = await axios.get(
        `http://localhost:3000/api/v1/exam/saved-selections/${userId}`
      );
      setSavedSelections(savedRes.data.data || []);

      toast.update(saveToast, {
        render: "Selections saved successfully!",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
    } catch (error) {
      console.error("Save failed:", error);
      toast.error(
        `Failed to save: ${error.response?.data?.message || error.message}`
      );
    }
  };

  const handlePageChange = (e, value) => {
    setPage(value);
    toast.dismiss();
  };

  const paginatedExams = filteredExamList.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  if (loading) return <Typography>Loading...</Typography>;
  if (originalExamList.length === 0)
    return <Typography>No data available</Typography>;

  return (
    <Box p={2}>
      <ToastContainer position="top-right" autoClose={5000} theme="colored" />

      <Typography variant="h5" gutterBottom>
        Select Exam Dates
      </Typography>

      {filteredExamList.length === 0 ? (
        <Typography>No available exams to select.</Typography>
      ) : (
        <>
          {paginatedExams.map((exam) => (
            <Box key={exam.examId} mb={4}>
              <Typography variant="h6" color="primary">
                {exam.examId} - {exam.examName}
              </Typography>

              <Container>
                <TableContainer component={Paper}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Exam Date</TableCell>
                        <TableCell>Exam Duty Count</TableCell>
                        <TableCell>Reliever Duty Count</TableCell>
                        <TableCell>Select Duty Type</TableCell>
                        <TableCell>Session</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {exam.dates.map((d, i) => {
                        const dateStr = new Date(
                          d.examDate
                        ).toLocaleDateString();
                        const key = `${exam.examId}_${dateStr}`;
                        const selected = selectedSlots[key];

                        return (
                          <React.Fragment key={i}>
                            <TableRow>
                              <TableCell>{dateStr}</TableCell>
                              <TableCell>{d.examDutyCount}</TableCell>
                              <TableCell>{d.relieverDutyCount}</TableCell>
                              <TableCell>
                                <Button
                                  variant={
                                    selected?.dutyType === "Exam Duty"
                                      ? "contained"
                                      : "outlined"
                                  }
                                  color="success"
                                  onClick={() =>
                                    toggleDateSelection(
                                      key,
                                      "Exam Duty",
                                      d.session
                                    )
                                  }
                                  sx={{ mr: 1 }}
                                >
                                  Exam Duty
                                </Button>
                                <Button
                                  variant={
                                    selected?.dutyType === "Reliever Duty"
                                      ? "contained"
                                      : "outlined"
                                  }
                                  color="primary"
                                  onClick={() =>
                                    toggleDateSelection(
                                      key,
                                      "Reliever Duty",
                                      d.session
                                    )
                                  }
                                  sx={{ mr: 1 }}
                                >
                                  Reliever Duty
                                </Button>
                                <Button
                                  variant={
                                    selected?.dutyType === "Not Available"
                                      ? "contained"
                                      : "outlined"
                                  }
                                  color="error"
                                  onClick={() =>
                                    toggleDateSelection(
                                      key,
                                      "Not Available",
                                      d.session
                                    )
                                  }
                                >
                                  Not Available
                                </Button>
                              </TableCell>
                              <TableCell>{d.session}</TableCell>
                            </TableRow>

                            {selected?.dutyType === "Not Available" && (
                              <TableRow>
                                <TableCell colSpan={5}>
                                  <TextField
                                    fullWidth
                                    label="Reason for unavailability"
                                    variant="outlined"
                                    value={selected.reason || ""}
                                    onChange={(e) =>
                                      setSelectedSlots((prev) => ({
                                        ...prev,
                                        [key]: {
                                          ...prev[key],
                                          reason: e.target.value,
                                        },
                                      }))
                                    }
                                  />
                                </TableCell>
                              </TableRow>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>

                <Button
                  variant="contained"
                  color="secondary"
                  onClick={handleSave}
                  sx={{ mb: 2, mt: 2 }}
                >
                  Save Selections
                </Button>
              </Container>
            </Box>
          ))}

          <Box mt={3} display="flex" justifyContent="center">
            <Pagination
              count={Math.ceil(filteredExamList.length / rowsPerPage)}
              page={page}
              onChange={handlePageChange}
            />
          </Box>
        </>
      )}
    </Box>
  );
};

export default SelectExamDates;
