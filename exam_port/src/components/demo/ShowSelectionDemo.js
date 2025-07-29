import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { 
  CheckCircle, 
  Shield, 
  User, 
  XCircle, 
  Calendar,
  Clock,
  AlertTriangle,
  BookOpen,
  Smartphone,
  Zap,
  Eye
} from 'lucide-react-native';

const ShowSelectionDemo = () => {
  const improvements = [
    {
      icon: <Smartphone size={24} color="#3B82F6" />,
      title: 'Fixed AsyncStorage Issue',
      description: 'Replaced localStorage with AsyncStorage for React Native compatibility',
      color: '#3B82F6',
      bgColor: '#EFF6FF'
    },
    {
      icon: <Eye size={24} color="#10B981" />,
      title: 'Modern Card Design',
      description: 'Professional card-based layout with status badges and icons',
      color: '#10B981',
      bgColor: '#ECFDF5'
    },
    {
      icon: <Zap size={24} color="#F59E0B" />,
      title: 'Enhanced Interactions',
      description: 'Pull-to-refresh, haptic feedback, and loading states',
      color: '#F59E0B',
      bgColor: '#FFFBEB'
    }
  ];

  const features = [
    {
      icon: <Shield size={20} color="#3B82F6" />,
      label: 'Exam Duty',
      description: 'Primary examination duties'
    },
    {
      icon: <User size={20} color="#10B981" />,
      label: 'Reliever Duty',
      description: 'Backup examination duties'
    },
    {
      icon: <XCircle size={20} color="#EF4444" />,
      label: 'Not Available',
      description: 'Unavailable for duties'
    }
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <CheckCircle size={32} color="#10B981" />
          <Text style={styles.title}>ShowSelection Fixed!</Text>
        </View>
        <Text style={styles.subtitle}>
          Modern, professional exam duty selection viewer
        </Text>
      </View>

      {/* Key Fixes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔧 Key Fixes Applied</Text>
        {improvements.map((improvement, index) => (
          <View key={index} style={styles.improvementCard}>
            <View style={[styles.iconContainer, { backgroundColor: improvement.bgColor }]}>
              {improvement.icon}
            </View>
            <View style={styles.improvementContent}>
              <Text style={styles.improvementTitle}>{improvement.title}</Text>
              <Text style={styles.improvementDescription}>{improvement.description}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Duty Types */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📋 Duty Type Indicators</Text>
        {features.map((feature, index) => (
          <View key={index} style={styles.featureCard}>
            <View style={styles.featureIcon}>
              {feature.icon}
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureLabel}>{feature.label}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Sample Card Preview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎨 Modern Card Design</Text>
        <View style={styles.previewCard}>
          {/* Card Header */}
          <View style={styles.cardHeader}>
            <View style={styles.dutyBadge}>
              <Shield size={16} color="#3B82F6" />
              <Text style={styles.dutyText}>EXAM DUTY</Text>
            </View>
            <View style={styles.examInfo}>
              <BookOpen size={14} color="#6B7280" />
              <Text style={styles.examText}>Exam 101</Text>
            </View>
          </View>

          {/* Card Content */}
          <View style={styles.cardContent}>
            <View style={styles.infoRow}>
              <Calendar size={16} color="#6B7280" />
              <Text style={styles.infoLabel}>Date:</Text>
              <Text style={styles.infoValue}>December 15, 2024</Text>
            </View>
            <View style={styles.infoRow}>
              <Clock size={16} color="#6B7280" />
              <Text style={styles.infoLabel}>Session:</Text>
              <Text style={styles.infoValue}>Morning</Text>
            </View>
          </View>

          {/* Card Footer */}
          <View style={styles.cardFooter}>
            <Text style={styles.footerText}>
              Selected on 12/10/2024 at 2:30 PM
            </Text>
          </View>
        </View>
      </View>

      {/* Technical Improvements */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚡ Technical Enhancements</Text>
        <View style={styles.techGrid}>
          <View style={styles.techItem}>
            <Text style={styles.techLabel}>AsyncStorage</Text>
            <Text style={styles.techValue}>✅ Fixed</Text>
          </View>
          <View style={styles.techItem}>
            <Text style={styles.techLabel}>Error Handling</Text>
            <Text style={styles.techValue}>✅ Enhanced</Text>
          </View>
          <View style={styles.techItem}>
            <Text style={styles.techLabel}>Loading States</Text>
            <Text style={styles.techValue}>✅ Professional</Text>
          </View>
          <View style={styles.techItem}>
            <Text style={styles.techLabel}>Pull to Refresh</Text>
            <Text style={styles.techValue}>✅ Added</Text>
          </View>
        </View>
      </View>

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    padding: 24,
    alignItems: 'center',
  },
  titleContainer: {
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
    textAlign: 'center',
    lineHeight: 24,
  },
  section: {
    margin: 20,
    marginTop: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  improvementCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center',
    gap: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  improvementContent: {
    flex: 1,
  },
  improvementTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  improvementDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureContent: {
    flex: 1,
  },
  featureLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  featureDescription: {
    fontSize: 12,
    color: '#6B7280',
  },
  previewCard: {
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
  dutyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  dutyText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#3B82F6',
    letterSpacing: 0.5,
  },
  examInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  examText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  cardContent: {
    gap: 8,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    minWidth: 40,
  },
  infoValue: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1F2937',
    flex: 1,
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 12,
  },
  footerText: {
    fontSize: 10,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  techGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  techItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  techLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
    marginBottom: 4,
  },
  techValue: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '700',
  },
  bottomSpacing: {
    height: 40,
  },
});

export default ShowSelectionDemo;
