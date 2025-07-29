import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import Icon from 'react-native-vector-icons/Feather'; // Feather matches lucide-react icons
import Avatar from './Avatar'; // Make sure this is a React Native avatar

const ProfileCard = ({ user, compact = false, showActions = true, onEdit }) => {
  if (!user) {
    return (
      <View style={styles.loadingCard}>
        <ActivityIndicator size="large" color="#aaa" />
      </View>
    );
  }

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Avatar user={user} size="md" />
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.name || 'Unknown User'}</Text>
            <View style={styles.roleContainer}>
              <Icon name="shield" size={12} color="#dbeafe" />
              <Text style={styles.roleText}>
                {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1) || 'Faculty'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {!compact && (
          <View style={styles.details}>
            {/* Email */}
            <View style={styles.row}>
              <Icon name="mail" size={16} color="#999" style={styles.icon} />
              <Text style={styles.text}>{user?.email || 'Not provided'}</Text>
            </View>

            {/* Phone */}
            {user?.phone && (
              <View style={styles.row}>
                <Icon name="phone" size={16} color="#999" style={styles.icon} />
                <Text style={styles.text}>{user.phone}</Text>
              </View>
            )}

            {/* Department */}
            {user?.department && (
              <View style={styles.row}>
                <Icon name="building" size={16} color="#999" style={styles.icon} />
                <Text style={styles.text}>{user.department}</Text>
              </View>
            )}
          </View>
        )}

        {/* Actions */}
        {showActions && (
          <View style={styles.buttonContainer}>
            <TouchableOpacity onPress={onEdit} style={styles.button}>
              <Text style={styles.buttonText}>View Profile</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
    marginVertical: 10,
  },
  loadingCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    backgroundColor: '#2563eb',
    padding: 16,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userInfo: {
    marginLeft: 12,
    flex: 1,
  },
  userName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  roleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  roleText: {
    color: '#dbeafe',
    fontSize: 12,
    marginLeft: 4,
  },
  content: {
    padding: 16,
  },
  details: {
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  icon: {
    marginRight: 8,
  },
  text: {
    color: '#4b5563',
    fontSize: 14,
    flexShrink: 1,
  },
  buttonContainer: {
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    paddingTop: 12,
  },
  button: {
    backgroundColor: '#eff6ff',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ProfileCard;
