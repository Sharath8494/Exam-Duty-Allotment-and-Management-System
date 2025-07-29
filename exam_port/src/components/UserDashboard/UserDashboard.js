import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CalendarDays, History, User, Eye } from "lucide-react-native";
import SelectExamDates from "./SelectExamDates";
import ShowSelection from "./ShowSelection";
import Profile from "../shared/Profile";
import CompletedExamDates from "../shared/CompletedExams";

const UserDashboard = () => {
  const [activeSection, setActiveSection] = useState("select-dates");
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);

  const getUserName = async () => {
    try {
      const name = await AsyncStorage.getItem("userName");
      if (name) setUserName(name);
    } catch (error) {
      console.log("Error fetching username:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUserName();
  }, []);

  const renderContent = () => {
    switch (activeSection) {
      case "select-dates":
        return <SelectExamDates />;
      case "view-dates":
        return <SelectExamDates />;
      case "exam_history":
        return <CompletedExamDates />;
      case "profile":
        return <Profile />;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.sidebar}>
        <Text style={styles.greeting}>Hi, {userName}</Text>

        <TouchableOpacity
          style={[
            styles.navButton,
            activeSection === "select-dates" && styles.activeNav,
          ]}
          onPress={() => setActiveSection("select-dates")}
        >
          <CalendarDays size={20} color="#000" />
          <Text style={styles.navText}>Select Dates</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            activeSection === "view-dates" && styles.activeNav,
          ]}
          onPress={() => setActiveSection("view-dates")}
        >
          <Eye size={20} color="#000" />
          <Text style={styles.navText}>View Dates</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            activeSection === "exam_history" && styles.activeNav,
          ]}
          onPress={() => setActiveSection("exam_history")}
        >
          <History size={20} color="#000" />
          <Text style={styles.navText}>Exam History</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            activeSection === "profile" && styles.activeNav,
          ]}
          onPress={() => setActiveSection("profile")}
        >
          <User size={20} color="#000" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
          {renderContent()}
        </ScrollView>
      </View>
    </View>
  );
};

export default UserDashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    padding: 10,
    backgroundColor: "#f9fafb",
  },
  sidebar: {
    backgroundColor: "#ffffff",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 15,
    elevation: 3,
  },
  navButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    gap: 10,
  },
  navText: {
    fontSize: 16,
    color: "#111827",
  },
  activeNav: {
    backgroundColor: "#e0f2fe",
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  content: {
    flex: 1,
  },
  greeting: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#1e40af",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
