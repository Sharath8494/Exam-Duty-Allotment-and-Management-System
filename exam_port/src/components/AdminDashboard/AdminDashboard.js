import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Navbar from "../shared/Navbar";
import Sidebar from "./Sidebar";

import ManageExamDates from "./ManageExamDates";
import ViewExamDates from "./ViewExamDates";
import FacultyDutyCardsMobile from "./FacultyDutyCardsMobile";
import AddFaculty from "./AddFaculty";
import ManageFaculty from "./ManageFaculty";
import ManualDutyAssignment from "./ManualDutyAssign";
import DutyReportGeneratorMobile from "./DutyReportGeneratorMobile";
import Profile from "../shared/Profile";
import CompletedExamDates from "../shared/CompletedExams";

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState("faculty-duty");
  const [examDates, setExamDates] = useState([]);
  const [facultyData, setFacultyData] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error("Failed to load user:", error);
      }
    };
    loadUser();
  }, []);

  const handleUserUpdate = (updatedUser) => {
    setUser(updatedUser);
  };

  const renderSection = () => {
    switch (activeSection) {
  
      case "manage-exams":
        return (
          <ManageExamDates
            examDates={examDates}
            setExamDates={setExamDates}
          />
        );
      case "view-exam-dates":
        return <ViewExamDates />;
      case "faculty-duty":
        return <FacultyDutyCardsMobile />;
      case "add-faculty":
        return <AddFaculty />;
      case "manage-faculty":
        return <ManageFaculty />;
      case "manual-assign":
        return <ManualDutyAssignment />;
      case "generate-report":
        return <DutyReportGeneratorMobile />;
      case "exam_history":
        return <CompletedExamDates />;
      case "profile":
        return <Profile/>
      default:
        return <ViewExamDates/>
    }
  };

  return (
    <View style={styles.container}>
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <View style={styles.dashboard}>
        {sidebarOpen && (
          <Sidebar
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            onNavigate={() => setSidebarOpen(false)}
          />
        )}
        <ScrollView style={styles.content}>{renderSection()}</ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4f7",
  },
  dashboard: {
    flex: 1,
    flexDirection: "row",
  },
  content: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f9fafb",
  },
  profileContainer: {
    padding: 16,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#111827",
  },
  profileSubtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 16,
  },
});

export default AdminDashboard;