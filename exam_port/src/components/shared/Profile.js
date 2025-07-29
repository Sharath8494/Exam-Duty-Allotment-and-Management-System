import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ProfileView from "./ProfileView"; // Ensure this is React Native compatible
import { Ionicons } from "@expo/vector-icons"; // For close icon

const Profile = ({ isOpen, onClose }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleUserUpdate = (updatedUser) => {
    setUser(updatedUser);
  };

  useEffect(() => {
    const fetchUser = async () => {
      if (isOpen) {
        setLoading(true);
        try {
          const storedUser = await AsyncStorage.getItem("user");
          if (storedUser) {
            setUser(JSON.parse(storedUser));
          } else {
            setUser(null);
          }
        } catch (error) {
          console.error("Failed to load user", error);
          setUser(null);
        }
        setLoading(false);
      }
    };
    fetchUser();
  }, [isOpen]);

  return (
    <Modal visible={isOpen} animationType="slide" transparent onRequestClose={onClose}>
      {/* Backdrop */}
      <View style={styles.backdrop}>
        {/* Profile Panel */}
        <View style={styles.panel}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color="white" />
            </TouchableOpacity>
            <Text style={styles.title}>Profile</Text>
            <Text style={styles.subtitle}>Faculty Information</Text>
          </View>

          {/* Content */}
          <View style={styles.content}>
            {loading ? (
              <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color="#2563eb" />
                <Text style={styles.loaderText}>Loading profile...</Text>
              </View>
            ) : (
              <ProfileView user={user} onUpdate={handleUserUpdate} />
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default Profile;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  panel: {
    height: "90%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: "hidden",
  },
  header: {
    backgroundColor: "#2563eb",
    padding: 20,
    paddingTop: 40,
    alignItems: "center",
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    top: 40,
    right: 20,
    padding: 10,
  },
  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#dbeafe",
    marginTop: 5,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  loaderContainer: {
    alignItems: "center",
    marginTop: 50,
  },
  loaderText: {
    marginTop: 10,
    color: "#4b5563",
  },
});
