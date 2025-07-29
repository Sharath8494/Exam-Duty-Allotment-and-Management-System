import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Menu } from "lucide-react-native";

const Navbar = ({ onToggleSidebar }) => {
  return (
    <>
      {/* Navbar Container */}
      <View style={styles.navbar}>
        <View style={styles.navInner}>
          {/* Mobile Toggle Button */}
          <TouchableOpacity
            onPress={onToggleSidebar}
            style={styles.toggleButton}
          >
            <Menu size={22} color="#4B5563" />
          </TouchableOpacity>

          {/* Logo and Text */}
          <View style={styles.centerContainer}>
            <View style={styles.logoBox}>
              <Image
                source={{
                  uri: "https://sjec.ac.in/storage/config/1718876544_6673f9807e469.png",
                }}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.title}>Exam Portal</Text>
              <Text style={styles.subtitle}>Examination Duty Management</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Spacer */}
      <View style={styles.spacer} />
    </>
  );
};

const styles = StyleSheet.create({
  navbar: {
    position: "absolute",
    top: 0,
    width: "100%",
    zIndex: 50,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  navInner: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 64,
    flexDirection: "row",
    alignItems: "center",
  },
  toggleButton: {
    padding: 8,
    borderRadius: 8,
    marginRight: 12,
  },
  centerContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  logoBox: {
    backgroundColor: "#FFFFFF",
    padding: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#F3F4F6",
    marginRight: 10,
  },
  logo: {
    height: 40,
    width: 40,
  },
  textContainer: {
    flexDirection: "column",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827", // text-gray-900
  },
  subtitle: {
    fontSize: 12,
    color: "#6B7280", // text-gray-600
  },
  spacer: {
    paddingTop: 70,
  },
});

export default Navbar;
