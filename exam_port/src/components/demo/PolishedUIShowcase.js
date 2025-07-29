import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { 
  Sparkles, 
  Palette, 
  Smartphone, 
  Eye,
  CheckCircle,
  ArrowRight,
  Mail,
  Lock,
  ShieldX,
  Navigation,
  Calendar
} from 'lucide-react-native';
import { triggerHapticFeedback } from '../../utils/mobileUtils';

const PolishedUIShowcase = ({ navigation }) => {
  const [selectedComponent, setSelectedComponent] = useState(null);

  const polishedComponents = [
    {
      id: 'forgot-password',
      title: 'Forgot Password',
      description: 'Modern password recovery with professional icons and animations',
      icon: <Mail size={24} color="#3B82F6" />,
      color: '#3B82F6',
      bgColor: '#EFF6FF',
      improvements: [
        'Professional icon design with Lucide icons',
        'Enhanced input fields with icon integration',
        'Modern button styling with haptic feedback',
        'Improved loading states and animations',
        'Better error handling and user feedback'
      ]
    },
    {
      id: 'reset-password',
      title: 'Reset Password',
      description: 'Secure password reset with strength indicators and toggle visibility',
      icon: <Lock size={24} color="#10B981" />,
      color: '#10B981',
      bgColor: '#ECFDF5',
      improvements: [
        'Password visibility toggle with eye icons',
        'Real-time password strength validation',
        'Visual requirement indicators',
        'Enhanced security messaging',
        'Smooth animations and transitions'
      ]
    },
    {
      id: 'unauthorized',
      title: 'Unauthorized Access',
      description: 'Professional error page with clear messaging and actions',
      icon: <ShieldX size={24} color="#DC2626" />,
      color: '#DC2626',
      bgColor: '#FEF2F2',
      improvements: [
        'Clear error messaging with icons',
        'Multiple action buttons for better UX',
        'Professional warning indicators',
        'Help section for user guidance',
        'Modern card-based layout'
      ]
    },
    {
      id: 'navbar',
      title: 'Navigation Bar',
      description: 'Enhanced navbar with professional branding and interactions',
      icon: <Navigation size={24} color="#6366F1" />,
      color: '#6366F1',
      bgColor: '#EEF2FF',
      improvements: [
        'Enhanced logo container with fallback',
        'Professional badge system',
        'Improved shadow and elevation',
        'Better touch targets and feedback',
        'Consistent branding elements'
      ]
    },
    {
      id: 'completed-exams',
      title: 'Completed Exams',
      description: 'Modern card-based layout with status indicators and refresh',
      icon: <Calendar size={24} color="#F59E0B" />,
      color: '#F59E0B',
      bgColor: '#FFFBEB',
      improvements: [
        'Card-based design with status badges',
        'Pull-to-refresh functionality',
        'Professional loading and error states',
        'Icon-based information display',
        'Enhanced empty state messaging'
      ]
    }
  ];

  const handleComponentPress = (component) => {
    triggerHapticFeedback('light');
    setSelectedComponent(selectedComponent === component.id ? null : component.id);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Sparkles size={32} color="#8B5CF6" />
          <Text style={styles.title}>Polished UI Components</Text>
        </View>
        <Text style={styles.subtitle}>
          Professional, modern interfaces with enhanced user experience
        </Text>
        
        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Palette size={20} color="#3B82F6" />
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Components</Text>
          </View>
          <View style={styles.statItem}>
            <Eye size={20} color="#10B981" />
            <Text style={styles.statNumber}>25+</Text>
            <Text style={styles.statLabel}>Improvements</Text>
          </View>
          <View style={styles.statItem}>
            <Smartphone size={20} color="#F59E0B" />
            <Text style={styles.statNumber}>100%</Text>
            <Text style={styles.statLabel}>Mobile Ready</Text>
          </View>
        </View>
      </View>

      {/* Components List */}
      <View style={styles.componentsContainer}>
        {polishedComponents.map((component, index) => (
          <TouchableOpacity
            key={component.id}
            style={[
              styles.componentCard,
              { borderLeftColor: component.color }
            ]}
            onPress={() => handleComponentPress(component)}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeader}>
              <View style={[styles.iconContainer, { backgroundColor: component.bgColor }]}>
                {component.icon}
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.componentTitle}>{component.title}</Text>
                <Text style={styles.componentDescription}>{component.description}</Text>
              </View>
              <ArrowRight 
                size={20} 
                color="#9CA3AF" 
                style={[
                  styles.expandIcon,
                  selectedComponent === component.id && styles.expandIconRotated
                ]}
              />
            </View>

            {selectedComponent === component.id && (
              <View style={styles.improvementsContainer}>
                <Text style={styles.improvementsTitle}>Key Improvements:</Text>
                {component.improvements.map((improvement, idx) => (
                  <View key={idx} style={styles.improvementItem}>
                    <CheckCircle size={16} color="#10B981" />
                    <Text style={styles.improvementText}>{improvement}</Text>
                  </View>
                ))}
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Summary */}
      <View style={styles.summaryContainer}>
        <Text style={styles.summaryTitle}>✨ What's New</Text>
        <View style={styles.summaryGrid}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Modern Icons</Text>
            <Text style={styles.summaryValue}>Lucide React Native</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Haptic Feedback</Text>
            <Text style={styles.summaryValue}>Enhanced Interactions</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Professional Design</Text>
            <Text style={styles.summaryValue}>Card-based Layouts</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Better UX</Text>
            <Text style={styles.summaryValue}>Loading & Error States</Text>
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
    marginBottom: 24,
    lineHeight: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 24,
  },
  statItem: {
    alignItems: 'center',
    gap: 4,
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
  },
  componentsContainer: {
    padding: 20,
    gap: 16,
  },
  componentCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderLeftWidth: 4,
  },
  cardHeader: {
    flexDirection: 'row',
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
  cardInfo: {
    flex: 1,
  },
  componentTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  componentDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  expandIcon: {
    transform: [{ rotate: '0deg' }],
  },
  expandIconRotated: {
    transform: [{ rotate: '90deg' }],
  },
  improvementsContainer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  improvementsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 12,
  },
  improvementItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 8,
  },
  improvementText: {
    fontSize: 14,
    color: '#6B7280',
    flex: 1,
    lineHeight: 20,
  },
  summaryContainer: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 20,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  summaryItem: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '700',
    textAlign: 'center',
  },
  bottomSpacing: {
    height: 40,
  },
});

export default PolishedUIShowcase;
