import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";
import { API_IP, API_PORT } from '@env';

const BASE_URL = `http://${API_IP}:${API_PORT}`;


const ShowSelection = () => {
  const [selections, setSelections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const hasFetched = useRef(false);
  const navigation = useNavigation();

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch (e) {
    console.error("Error parsing user from localStorage:", e);
  }

  const userId = user?.id;

  useEffect(() => {
    if (!userId || hasFetched.current) return;

    hasFetched.current = true;
    setLoading(true);

    axios
      .get(`${BASE_URL}/api/v1/exam/saved-selections/${userId}`)
      .then((res) => {
        if (res.data.success && Array.isArray(res.data.data)) {
          setSelections(res.data.data);
        } else {
          setSelections([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to fetch data.");
        setLoading(false);
      });
  }, [userId]);

  if (!userId) {
    navigation.replace("Login"); // Adjust this to your screen name
    return null;
  }

  const renderSelection = (item) => (
    <View key={item.selection_id} style={styles.card}>
      <Text style={styles.dutyType}>{item.duty_type.toUpperCase()}</Text>
      <Text>Exam ID: {item.exam_id}</Text>
      <Text>Date: {new Date(item.exam_date).toLocaleDateString()}</Text>
      <Text>Session: {item.session}</Text>
      {item.reason && (
        <View style={styles.reasonBox}>
          <Text style={styles.reasonLabel}>Reason:</Text>
          <Text>{item.reason}</Text>
        </View>
      )}
      <Text style={styles.dateNote}>
        Selected on: {new Date(item.created_at).toLocaleString()}
      </Text>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Your Exam Duty Selections</Text>

      {loading && (
        <ActivityIndicator size="large" color="#3b82f6" style={styles.loader} />
      )}

      {error && (
        <Text style={styles.errorText}>Error: {error}</Text>
      )}

      {!loading && selections.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No selections found.</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.refreshButton}>
            <Text style={styles.refreshText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      )}

      {!loading && selections.map(renderSelection)}

      {!loading && selections.length > 0 && (
        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Selection Summary</Text>
          <Text>Total Selections: {selections.length}</Text>
          <Text>
            Exam Duties: {selections.filter(s => s.duty_type === "exam_duty").length}
          </Text>
          <Text>
            Reliever Duties: {selections.filter(s => s.duty_type === "reliever_duty").length}
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#111827",
  },
  loader: {
    marginVertical: 40,
  },
  errorText: {
    color: "#dc2626",
    marginVertical: 20,
  },
  card: {
    backgroundColor: "#f9fafb",
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  dutyType: {
    fontWeight: "bold",
    marginBottom: 6,
    color: "#1d4ed8",
  },
  reasonBox: {
    marginTop: 10,
    backgroundColor: "#f3f4f6",
    padding: 10,
    borderRadius: 6,
  },
  reasonLabel: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 4,
  },
  dateNote: {
    fontSize: 12,
    marginTop: 10,
    color: "#6b7280",
  },
  emptyState: {
    alignItems: "center",
    marginVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: "#6b7280",
  },
  refreshButton: {
    marginTop: 10,
    backgroundColor: "#3b82f6",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  refreshText: {
    color: "white",
    fontWeight: "bold",
  },
  summary: {
    marginTop: 24,
    backgroundColor: "#eff6ff",
    padding: 16,
    borderRadius: 8,
    borderColor: "#bfdbfe",
    borderWidth: 1,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#1e3a8a",
  },
});

export default ShowSelection;
