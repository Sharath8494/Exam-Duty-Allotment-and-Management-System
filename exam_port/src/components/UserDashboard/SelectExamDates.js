// SelectExamDates.js

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  TextInput,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import Toast from "react-native-toast-message";
import { API_IP, API_PORT } from '@env';

const BASE_URL = `http://${API_IP}:${API_PORT}`;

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
        const userJson = await AsyncStorage.getItem("user");
        const user = JSON.parse(userJson);
        const userId = user?.id;
        if (!userId) {
          Toast.show({ type: "error", text1: "User ID not found" });
          return;
        }

        setLoading(true);
        Toast.show({ type: "info", text1: "Loading exam data..." });

        const examsRes = await axios.get(
          `${BASE_URL}/api/v1/exam/exams-with-dates?userId=${userId}`
        );

        const savedRes = await axios.get(
          `${BASE_URL}/api/v1/exam/saved-selections/${userId}`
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
        Toast.show({ type: "error", text1: `Failed to load data` });
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (originalExamList.length === 0) return;
    const savedIds = savedSelections.map((s) => s.exam_id);
    const filtered = originalExamList.filter(
      (exam) => !savedIds.includes(exam.examId)
    );
    setFilteredExamList(filtered);
  }, [originalExamList, savedSelections]);

  const toggleDateSelection = (key, type, session) => {
    setSelectedSlots((prev) => {
      if (type === "Not Available") {
        return {
          ...prev,
          [key]: { dutyType: "Not Available", session, reason: "" },
        };
      }
      return {
        ...prev,
        [key]:
          prev[key]?.dutyType === type
            ? null
            : { dutyType: type, session },
      };
    });
  };

  const handleSaveExam = async (examId) => {
    try {
      const userJson = await AsyncStorage.getItem("user");
      const user = JSON.parse(userJson);
      const userId = user?.id;

      const newSelections = [];

      Object.entries(selectedSlots).forEach(([key, value]) => {
        if (!value?.dutyType) return;
        const [keyExamId, examDate] = key.split("_");
        if (keyExamId !== examId) return;

        const alreadySaved = savedSelections.some(
          (s) =>
            s.exam_id === examId &&
            new Date(s.exam_date).toLocaleDateString() === examDate
        );
        if (!alreadySaved) {
          newSelections.push({
            examId: keyExamId,
            examDate,
            dutyType: value.dutyType,
            session: value.session,
            reason: value.reason || "",
          });
        }
      });

      if (newSelections.length === 0) {
        Toast.show({ type: "info", text1: "No new selections to save" });
        return;
      }

      Toast.show({ type: "info", text1: "Saving selections..." });

      await axios.post(`${BASE_URL}/api/v1/exam/save-selections`, {
        userId,
        selections: newSelections,
      });

      const savedRes = await axios.get(
        `${BASE_URL}/api/v1/exam/saved-selections/${userId}`
      );
      setSavedSelections(savedRes.data.data || []);

      const updatedSlots = { ...selectedSlots };
      newSelections.forEach((sel) => {
        const key = `${sel.examId}_${sel.examDate}`;
        delete updatedSlots[key];
      });
      setSelectedSlots(updatedSlots);

      Toast.show({ type: "success", text1: "Selections saved!" });
    } catch (err) {
      Toast.show({ type: "error", text1: "Save failed" });
      console.error(err);
    }
  };

  const paginatedExams = filteredExamList.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Loading exam data...</Text>
      </View>
    );
  }

  if (originalExamList.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.header}>No Exams Available</Text>
        <Text style={styles.subText}>
          There are currently no exams available for selection.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Toast />
      <Text style={styles.pageTitle}>Select Exam Dates</Text>

      {paginatedExams.map((exam, examIndex) => (
        <View key={exam.examId} style={styles.examCard}>
          <Text style={styles.examName}>{exam.examName}</Text>

          {exam.dates.map((d, idx) => {
            const dateStr = new Date(d.examDate).toLocaleDateString();
            const key = `${exam.examId}_${dateStr}`;
            const selected = selectedSlots[key];
            const isAlreadySaved = savedSelections.some(
              (s) =>
                s.exam_id === exam.examId &&
                new Date(s.exam_date).toLocaleDateString() === dateStr
            );

            return (
              <View key={idx} style={styles.dateCard}>
                <Text style={styles.dateText}>{dateStr} - {d.session}</Text>

                {isAlreadySaved ? (
                  <Text style={styles.savedText}>Already Selected</Text>
                ) : (
                  <>
                    <View style={styles.buttonGroup}>
                      {["Exam Duty", "Reliever Duty", "Not Available"].map(
                        (type) => (
                          <TouchableOpacity
                            key={type}
                            onPress={() => toggleDateSelection(key, type, d.session)}
                            style={[
                              styles.button,
                              selected?.dutyType === type && styles.activeButton,
                            ]}
                          >
                            <Text
                              style={[
                                styles.buttonText,
                                selected?.dutyType === type && styles.activeButtonText,
                              ]}
                            >
                              {type}
                            </Text>
                          </TouchableOpacity>
                        )
                      )}
                    </View>

                    {selected?.dutyType === "Not Available" && (
                      <TextInput
                        placeholder="Reason for unavailability"
                        value={selected.reason || ""}
                        onChangeText={(text) =>
                          setSelectedSlots((prev) => ({
                            ...prev,
                            [key]: { ...prev[key], reason: text },
                          }))
                        }
                        style={styles.textArea}
                        multiline
                      />
                    )}
                  </>
                )}
              </View>
            );
          })}

          <TouchableOpacity
            onPress={() => handleSaveExam(exam.examId)}
            style={styles.saveButton}
          >
            <Text style={styles.saveButtonText}>
              Save Selections for {exam.examName}
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
};

export default SelectExamDates;

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#f9fafb" },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  loadingText: { marginTop: 8, fontSize: 16, color: "#4b5563" },
  header: { fontSize: 20, fontWeight: "bold", color: "#111827" },
  subText: { fontSize: 14, color: "#6b7280", textAlign: "center" },
  pageTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
  examCard: {
    backgroundColor: "white",
    padding: 16,
    marginBottom: 24,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  examName: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  dateCard: {
    marginBottom: 12,
    backgroundColor: "#f3f4f6",
    padding: 12,
    borderRadius: 8,
  },
  dateText: { fontSize: 16, fontWeight: "500" },
  savedText: { color: "green", marginTop: 4 },
  buttonGroup: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 12,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: "#e5e7eb",
    borderRadius: 6,
  },
  activeButton: { backgroundColor: "#2563EB" },
  buttonText: { color: "#111827" },
  activeButtonText: { color: "white" },
  textArea: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 6,
    padding: 10,
    backgroundColor: "white",
  },
  saveButton: {
    marginTop: 12,
    backgroundColor: "#2563EB",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  saveButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});
