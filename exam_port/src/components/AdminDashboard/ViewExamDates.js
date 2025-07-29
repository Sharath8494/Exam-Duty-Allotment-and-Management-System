import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from "react-native";
import axios from "axios";
import {
  Calendar,
  Clock,
  Users,
  BookOpen,
  AlertCircle,
  CheckCircle,
  Eye,
} from "lucide-react-native";
import { API_IP, API_PORT } from '@env';

const BASE_URL = `http://${API_IP}:${API_PORT}`;

const ViewExamDates = () => {
  const [examDates, setExamDates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchExamDates = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${BASE_URL}/api/v1/exam/exams-with-dates`);
        setExamDates(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching exam dates:", err);
        setError("Failed to load exam dates. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchExamDates();
  }, []);

  const getRemainingSlots = (required, filled) => {
    const remaining = required - filled;
    if (remaining <= 0) {
      return (
        <View style={styles.slotBadgeRed}>
          <AlertCircle size={12} color="#b91c1c" />
          <Text style={styles.slotBadgeTextRed}> Full</Text>
        </View>
      );
    } else {
      return (
        <View style={styles.slotBadgeGreen}>
          <CheckCircle size={12} color="#166534" />
          <Text style={styles.slotBadgeTextGreen}> {remaining} left</Text>
        </View>
      );
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Loading exam dates...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorBox}>
        <AlertCircle size={48} color="#b91c1c" />
        <Text style={styles.errorTitle}>Error Loading Data</Text>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Scheduled Exam Dates</Text>
          <Text style={styles.subtitle}>View all scheduled examinations and duty assignments</Text>
        </View>
        <View style={styles.statsRow}>
          <Eye size={16} color="#6b7280" />
          <Text style={styles.statsText}>
            {" "}
            {examDates.length} exam{examDates.length !== 1 ? "s" : ""} scheduled
          </Text>
        </View>
      </View>

      {/* No Data */}
      {examDates.length === 0 ? (
        <View style={styles.noExamBox}>
          <Calendar size={64} color="#9ca3af" />
          <Text style={styles.noExamTitle}>No Exams Scheduled</Text>
          <Text style={styles.noExamSubtitle}>No exam dates have been scheduled yet.</Text>
        </View>
      ) : (
        examDates.map((exam, examIndex) => (
          <View key={exam.examId} style={styles.examCard}>
            {/* Exam Header */}
            <View style={styles.examHeader}>
              <View>
                <Text style={styles.examName}>{exam.examName}</Text>
                <Text style={styles.examId}>Exam ID: {exam.examId}</Text>
              </View>
              <View style={styles.examDateCount}>
                <Text style={styles.examDateCountText}>
                  {exam.dates.length} Date{exam.dates.length !== 1 ? "s" : ""}
                </Text>
              </View>
            </View>

            {/* Exam Dates */}
            <View style={styles.examDatesWrapper}>
              {exam.dates.map((date, dateIndex) => (
                <View key={dateIndex} style={styles.examDateBox}>
                  {/* Date Info */}
                  <View style={styles.dateHeader}>
                    <Calendar size={16} color="#2563eb" />
                    <Text style={styles.dateText}>
                      {new Date(date.examDate).toLocaleDateString("en-US", {
                        weekday: "short",
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </Text>
                    <View
                      style={[
                        styles.sessionBadge,
                        {
                          backgroundColor:
                            date.session === "morning" ? "#fef08a" : "#fed7aa",
                        },
                      ]}
                    >
                      <Clock size={12} color="#92400e" />
                      <Text style={styles.sessionText}>
                        {" "}
                        {date.session.charAt(0).toUpperCase() +
                          date.session.slice(1)}
                      </Text>
                    </View>
                  </View>

                  {/* Exam Duty */}
                  <View style={styles.dutyRow}>
                    <View style={styles.dutyLabel}>
                      <BookOpen size={16} color="#2563eb" />
                      <Text style={styles.dutyText}>Exam Duty</Text>
                    </View>
                    <View style={styles.dutyStatus}>
                      <Text style={styles.dutyRatio}>
                        {date.examDutyFilled}/{date.examDutyCount}
                      </Text>
                      {getRemainingSlots(date.examDutyCount, date.examDutyFilled)}
                    </View>
                  </View>

                  {/* Reliever Duty */}
                  <View style={styles.dutyRow}>
                    <View style={styles.dutyLabel}>
                      <Users size={16} color="#16a34a" />
                      <Text style={styles.dutyText}>Reliever Duty</Text>
                    </View>
                    <View style={styles.dutyStatus}>
                      <Text style={styles.dutyRatio}>
                        {date.relieverDutyFilled}/{date.relieverDutyCount}
                      </Text>
                      {date.relieverDutyCount > 0 ? (
                        getRemainingSlots(
                          date.relieverDutyCount,
                          date.relieverDutyFilled
                        )
                      ) : (
                        <Text style={styles.naText}>N/A</Text>
                      )}
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
};

export default ViewExamDates;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 80,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
  },
  loadingText: {
    marginTop: 12,
    color: "#4b5563",
  },
  errorBox: {
    backgroundColor: "#fef2f2",
    borderColor: "#fecaca",
    borderWidth: 1,
    padding: 24,
    borderRadius: 12,
    alignItems: "center",
    margin: 16,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#b91c1c",
    marginTop: 8,
  },
  errorText: {
    color: "#991b1b",
    marginTop: 4,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
  },
  subtitle: {
    color: "#6b7280",
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  statsText: {
    color: "#6b7280",
    fontSize: 12,
  },
  noExamBox: {
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    padding: 32,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 16,
  },
  noExamTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    marginTop: 12,
  },
  noExamSubtitle: {
    color: "#6b7280",
    marginTop: 4,
  },
  examCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  examHeader: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  examName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#ffffff",
  },
  examId: {
    color: "#c7d2fe",
    marginTop: 4,
  },
  examDateCount: {
    backgroundColor: "#ffffff20",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  examDateCountText: {
    color: "#ffffff",
    fontSize: 12,
  },
  examDatesWrapper: {
    padding: 16,
  },
  examDateBox: {
    backgroundColor: "#f9fafb",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginBottom: 12,
  },
  dateHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 6,
  },
  dateText: {
    fontWeight: "bold",
    color: "#1f2937",
    marginLeft: 6,
  },
  sessionBadge: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: 6,
  },
  sessionText: {
    fontSize: 12,
    color: "#78350f",
  },
  dutyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  dutyLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  dutyText: {
    fontSize: 14,
    color: "#374151",
    marginLeft: 6,
  },
  dutyStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  dutyRatio: {
    fontSize: 13,
    color: "#4b5563",
  },
  slotBadgeRed: {
    flexDirection: "row",
    backgroundColor: "#fee2e2",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 12,
    alignItems: "center",
  },
  slotBadgeGreen: {
    flexDirection: "row",
    backgroundColor: "#dcfce7",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 12,
    alignItems: "center",
  },
  slotBadgeTextRed: {
    fontSize: 12,
    color: "#b91c1c",
  },
  slotBadgeTextGreen: {
    fontSize: 12,
    color: "#166534",
  },
  naText: {
    fontSize: 12,
    color: "#9ca3af",
  },
});
