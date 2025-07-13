import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Typography,
  Button,
  Paper,
  Box,
  Pagination,
  TextField,
  Container,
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
            <Box
              key={exam.examId}
              display="flex"
              flexDirection="column"
              alignItems="center"
              gap={2}
              mb={4}
            >
              {exam.dates.map((d, i) => {
                const dateStr = new Date(d.examDate).toLocaleDateString();
                const key = `${exam.examId}_${dateStr}`;
                const selected = selectedSlots[key];

                return (
                  <Paper
                    key={i}
                    elevation={3}
                    sx={{
                      width: "100%",
                      maxWidth: 420,
                      p: 2,
                      borderRadius: 2,
                      backgroundColor: "rgba(255, 255, 255, 0.7)",
                      backdropFilter: "blur(8px)",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                    }}
                  >
                    <Box display="flex" justifyContent="space-between" mb={1}>
                      <TextField
                        label="Exam ID"
                        value={exam.examId}
                        size="small"
                        variant="outlined"
                        fullWidth
                        sx={{ mr: 1 }}
                        InputProps={{ readOnly: true }}
                      />
                      <TextField
                        label="Exam Name"
                        value={exam.examName}
                        size="small"
                        variant="outlined"
                        fullWidth
                        InputProps={{ readOnly: true }}
                      />
                    </Box>

                    <Box display="flex" justifyContent="space-between" mb={1}>
                      <TextField
                        label="Exam Date"
                        value={dateStr}
                        size="small"
                        variant="outlined"
                        fullWidth
                        sx={{ mr: 1 }}
                        InputProps={{ readOnly: true }}
                      />
                      <TextField
                        label="Exam duty count"
                        value={d.examDutyCount}
                        size="small"
                        variant="outlined"
                        fullWidth
                        InputProps={{ readOnly: true }}
                      />
                    </Box>

                    <Box display="flex" justifyContent="space-between" mb={1}>
                      <TextField
                        label="Reliver duty count"
                        value={d.relieverDutyCount}
                        size="small"
                        variant="outlined"
                        fullWidth
                        sx={{ mr: 1 }}
                        InputProps={{ readOnly: true }}
                      />
                      <TextField
                        label="Session"
                        value={d.session}
                        size="small"
                        variant="outlined"
                        fullWidth
                        InputProps={{ readOnly: true }}
                      />
                    </Box>

                    <Box display="flex" justifyContent="space-between" mt={2}>
                      <Button
                        variant={
                          selected?.dutyType === "Exam Duty"
                            ? "contained"
                            : "outlined"
                        }
                        color="success"
                        onClick={() =>
                          toggleDateSelection(key, "Exam Duty", d.session)
                        }
                        fullWidth
                        sx={{ mr: 1 }}
                      >
                        Exam duty
                      </Button>
                      <Button
                        variant={
                          selected?.dutyType === "Reliever Duty"
                            ? "contained"
                            : "outlined"
                        }
                        color="warning"
                        onClick={() =>
                          toggleDateSelection(key, "Reliever Duty", d.session)
                        }
                        fullWidth
                        sx={{ mx: 1 }}
                      >
                        Reliver Duty
                      </Button>
                      <Button
                        variant={
                          selected?.dutyType === "Not Available"
                            ? "contained"
                            : "outlined"
                        }
                        color="error"
                        onClick={() =>
                          toggleDateSelection(key, "Not Available", d.session)
                        }
                        fullWidth
                        sx={{ ml: 1 }}
                      >
                        Not Available
                      </Button>
                    </Box>

                    {selected?.dutyType === "Not Available" && (
                      <Box mt={2}>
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
                      </Box>
                    )}
                  </Paper>
                );
              })}
            </Box>
          ))}

          <Box display="flex" justifyContent="center" mt={2}>
            <Pagination
              count={Math.ceil(filteredExamList.length / rowsPerPage)}
              page={page}
              onChange={handlePageChange}
              size="small"
            />
          </Box>

          <Box display="flex" justifyContent="center" mt={2}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleSave}
              sx={{
                fontSize: { xs: "0.9rem", sm: "1.1rem" },
                px: { xs: 2, sm: 4 },
                py: { xs: 1, sm: 2 },
              }}
            >
              Save Selections
            </Button>
          </Box>
        </>
      )}
    </Box>
  );
};

export default SelectExamDates;
