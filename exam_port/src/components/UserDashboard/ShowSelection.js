import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Calendar,
  Clock,
  User,
  CheckCircle,
  XCircle,
  AlertTriangle,
  RefreshCw,
  ArrowLeft,
  BookOpen,
  Shield
} from "lucide-react-native";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";
import { API_IP, API_PORT } from '@env';
import { triggerHapticFeedback } from "../../utils/mobileUtils";

const BASE_URL = `http://${API_IP}:${API_PORT}`;


const ShowSelection = () => {
  const [selections, setSelections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [user, setUser] = useState(null);
  const hasFetched = useRef(false);
  const navigation = useNavigation();

  // Load user data from AsyncStorage
  useEffect(() => {
    const loadUser = async () => {
      try {
        const userJson = await AsyncStorage.getItem("user");
        if (userJson) {
          const userData = JSON.parse(userJson);
          setUser(userData);
        } else {
          // No user found, redirect to login
          navigation.replace("UserLogin");
        }
      } catch (e) {
        console.error("Error parsing user from AsyncStorage:", e);
        navigation.replace("UserLogin");
      }
    };

    loadUser();
  }, [navigation]);

  const userId = user?.id;

  const fetchSelections = async (isRefresh = false) => {
    if (!userId) return;

    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const response = await axios.get(`${BASE_URL}/api/v1/exam/saved-selections/${userId}`);

      if (response.data.success && Array.isArray(response.data.data)) {
        setSelections(response.data.data);
        setError(null);
      } else {
        setSelections([]);
      }
    } catch (err) {
      console.error("Error fetching selections:", err);
      setError(err.response?.data?.message || "Failed to fetch your exam selections.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (userId && !hasFetched.current) {
      hasFetched.current = true;
      fetchSelections();
    }
  }, [userId]);

  const onRefresh = () => {
    triggerHapticFeedback('light');
    fetchSelections(true);
  };

  if (!user) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Loading user data...</Text>
      </View>
    );
  }

  const getDutyTypeIcon = (dutyType) => {
    switch (dutyType.toLowerCase()) {
      case 'exam_duty':
        return <Shield size={20} color="#3B82F6" />;
      case 'reliever_duty':
        return <User size={20} color="#10B981" />;
      case 'not_available':
        return <XCircle size={20} color="#EF4444" />;
      default:
        return <BookOpen size={20} color="#6B7280" />;
    }
  };

  const getDutyTypeColor = (dutyType) => {
    switch (dutyType.toLowerCase()) {
      case 'exam_duty':
        return '#3B82F6';
      case 'reliever_duty':
        return '#10B981';
      case 'not_available':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const getDutyTypeBg = (dutyType) => {
    switch (dutyType.toLowerCase()) {
      case 'exam_duty':
        return '#EFF6FF';
      case 'reliever_duty':
        return '#ECFDF5';
      case 'not_available':
        return '#FEF2F2';
      default:
        return '#F9FAFB';
    }
  };

  const renderSelection = (item) => (
    <View key={item.selection_id} style={styles.selectionCard}>
      {/* Card Header */}
      <View style={styles.cardHeader}>
        <View style={[
          styles.dutyTypeBadge,
          { backgroundColor: getDutyTypeBg(item.duty_type) }
        ]}>
          {getDutyTypeIcon(item.duty_type)}
          <Text style={[
            styles.dutyTypeText,
            { color: getDutyTypeColor(item.duty_type) }
          ]}>
            {item.duty_type.replace('_', ' ').toUpperCase()}
          </Text>
        </View>
        <View style={styles.examIdContainer}>
          <BookOpen size={16} color="#6B7280" />
          <Text style={styles.examId}>Exam {item.exam_id}</Text>
        </View>
      </View>

      {/* Card Content */}
      <View style={styles.cardContent}>
        <View style={styles.infoRow}>
          <Calendar size={18} color="#6B7280" />
          <Text style={styles.infoLabel}>Date:</Text>
          <Text style={styles.infoValue}>
            {new Date(item.exam_date).toLocaleDateString('en-IN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Clock size={18} color="#6B7280" />
          <Text style={styles.infoLabel}>Session:</Text>
          <Text style={styles.infoValue}>{item.session}</Text>
        </View>

        {item.reason && (
          <View style={styles.reasonContainer}>
            <View style={styles.reasonHeader}>
              <AlertTriangle size={16} color="#F59E0B" />
              <Text style={styles.reasonLabel}>Reason:</Text>
            </View>
            <Text style={styles.reasonText}>{item.reason}</Text>
          </View>
        )}
      </View>

      {/* Card Footer */}
      <View style={styles.cardFooter}>
        <Text style={styles.createdDate}>
          Selected on {new Date(item.created_at).toLocaleDateString('en-IN')} at{' '}
          {new Date(item.created_at).toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit'
          })}
        </Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Loading your selections...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <XCircle size={48} color="#EF4444" />
        <Text style={styles.errorTitle}>Error Loading Selections</Text>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => {
            triggerHapticFeedback('light');
            fetchSelections();
          }}
        >
          <RefreshCw size={18} color="white" />
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const examDuties = selections.filter(s => s.duty_type === "exam_duty").length;
  const relieverDuties = selections.filter(s => s.duty_type === "reliever_duty").length;
  const notAvailable = selections.filter(s => s.duty_type === "not_available").length;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={['#3B82F6']}
          tintColor="#3B82F6"
        />
      }
    >
      {/* Modern Header */}
      <View style={styles.headerContainer}>
        <View style={styles.titleRow}>
          <CheckCircle size={28} color="#10B981" />
          <Text style={styles.title}>Your Exam Selections</Text>
        </View>
        <Text style={styles.subtitle}>
          {selections.length} selection{selections.length !== 1 ? 's' : ''} made
        </Text>
      </View>

      {/* Quick Stats */}
      {selections.length > 0 && (
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Shield size={20} color="#3B82F6" />
            <Text style={styles.statNumber}>{examDuties}</Text>
            <Text style={styles.statLabel}>Exam Duties</Text>
          </View>
          <View style={styles.statCard}>
            <User size={20} color="#10B981" />
            <Text style={styles.statNumber}>{relieverDuties}</Text>
            <Text style={styles.statLabel}>Reliever Duties</Text>
          </View>
          <View style={styles.statCard}>
            <XCircle size={20} color="#EF4444" />
            <Text style={styles.statNumber}>{notAvailable}</Text>
            <Text style={styles.statLabel}>Not Available</Text>
          </View>
        </View>
      )}

      {/* Selections List */}
      {selections.length === 0 ? (
        <View style={styles.emptyContainer}>
          <BookOpen size={64} color="#9CA3AF" />
          <Text style={styles.emptyTitle}>No Selections Yet</Text>
          <Text style={styles.emptyText}>
            You haven't made any exam duty selections yet. Go to the exam dates section to make your selections.
          </Text>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => {
              triggerHapticFeedback('light');
              navigation.goBack();
            }}
          >
            <ArrowLeft size={18} color="white" />
            <Text style={styles.actionButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.selectionsContainer}>
          {selections.map(renderSelection)}
        </View>
      )}

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  contentContainer: {
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: "#F8FAFC",
    gap: 16,
  },
  loadingText: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 32,
    gap: 16,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#EF4444',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#EF4444',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginTop: 8,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  headerContainer: {
    marginBottom: 24,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1F2937',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
    textAlign: 'center',
  },
  selectionsContainer: {
    gap: 16,
  },
  selectionCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  dutyTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  dutyTypeText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  examIdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  examId: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  cardContent: {
    gap: 12,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    minWidth: 60,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    flex: 1,
  },
  reasonContainer: {
    backgroundColor: '#FFFBEB',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FED7AA',
    marginTop: 4,
  },
  reasonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  reasonLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F59E0B',
  },
  reasonText: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 20,
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 12,
  },
  createdDate: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
    gap: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#374151',
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 32,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginTop: 8,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 40,
  },
});

export default ShowSelection;
