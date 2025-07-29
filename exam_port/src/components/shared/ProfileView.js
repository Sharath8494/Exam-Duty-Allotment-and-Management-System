import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import UpdateProfile from "./UpdateProfile";
import Avatar from "./Avatar"; // Should be adapted for React Native


const ProfileView = ({ user, onUpdate }) => {
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  const handleUpdateSuccess = (updatedUser) => {
    if (onUpdate) {
      onUpdate(updatedUser);
    }
    setShowUpdateModal(false);
  };

  if (!user) {
    return (
      <View style={styles.loadingBox}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <>
      <View style={styles.card}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
          <Text style={styles.headerSubtitle}>Faculty Information</Text>
        </View>

        <ScrollView contentContainerStyle={styles.body}>
          {/* Avatar */}
          <View style={styles.avatarWrapper}>
            <Avatar user={user} size="xl" />
            <TouchableOpacity style={styles.cameraButton}>
              <Feather name="camera" size={16} color="white" />
            </TouchableOpacity>
          </View>

          {/* Name + Role */}
          <View style={styles.nameSection}>
            <Text style={styles.nameText}>{user?.name || "Unknown User"}</Text>
            <View style={styles.roleBadge}>
              <Feather name="shield" size={14} color="#2563EB" />
              <Text style={styles.roleText}>
                {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1) || "Faculty"}
              </Text>
            </View>
          </View>

          {/* Info Items */}
          {[
            {
              icon: "mail",
              label: "Email Address",
              value: user?.email || "Not provided",
            },
            {
              icon: "phone",
              label: "Phone Number",
              value: user?.phone || "Not provided",
            },
            {
              icon: "building",
              label: "Department",
              value: user?.department || "Not assigned",
            },
            {
              icon: "calendar",
              label: "Member Since",
              value: user?.created_at
                ? new Date(user.created_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })
                : "Unknown",
            },
            {
              icon: "clock",
              label: "Last Updated",
              value: new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              }),
            },
          ].map((item, index) => (
            <View style={styles.infoItem} key={index}>
              <Feather name={item.icon} size={18} color="#9CA3AF" style={styles.infoIcon} />
              <View>
                <Text style={styles.infoLabel}>{item.label}</Text>
                <Text style={styles.infoValue}>{item.value}</Text>
              </View>
            </View>
          ))}

          {/* Edit Button */}
          <TouchableOpacity style={styles.editButton} onPress={() => setShowUpdateModal(true)}>
            <Feather name="edit-3" size={16} color="white" />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Update Modal */}
      {showUpdateModal && (
        <UpdateProfile
          isOpen={showUpdateModal}
          onClose={() => setShowUpdateModal(false)}
          user={user}
          onUpdateSuccess={handleUpdateSuccess}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  loadingBox: {
    backgroundColor: "white",
    padding: 24,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 40,
  },
  loadingText: {
    marginTop: 10,
    color: "#6B7280",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    backgroundColor: "#2563EB",
    padding: 20,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#BFDBFE",
    marginTop: 4,
  },
  body: {
    padding: 20,
  },
  avatarWrapper: {
    alignItems: "center",
    marginBottom: 16,
  },
  cameraButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#2563EB",
    padding: 8,
    borderRadius: 20,
  },
  nameSection: {
    alignItems: "center",
    marginBottom: 24,
  },
  nameText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
  },
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    backgroundColor: "#EFF6FF",
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  roleText: {
    marginLeft: 6,
    fontSize: 12,
    color: "#2563EB",
    fontWeight: "500",
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    backgroundColor: "#F9FAFB",
    padding: 12,
    borderRadius: 10,
  },
  infoIcon: {
    marginRight: 12,
  },
  infoLabel: {
    fontSize: 12,
    color: "#6B7280",
  },
  infoValue: {
    fontSize: 14,
    color: "#111827",
    fontWeight: "500",
  },
  editButton: {
    marginTop: 24,
    backgroundColor: "#2563EB",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 10,
  },
  editButtonText: {
    marginLeft: 8,
    color: "white",
    fontWeight: "bold",
  },
});

export default ProfileView;
