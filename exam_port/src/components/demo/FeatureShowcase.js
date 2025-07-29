import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { 
  Smartphone, 
  MessageSquare, 
  Navigation, 
  Zap,
  CheckCircle 
} from 'lucide-react-native';
import ConfirmationDialog from '../ui/ConfirmationDialog';
import Breadcrumb, { createBreadcrumbItem } from '../ui/Breadcrumb';
import { 
  triggerHapticFeedback,
  getScreenDimensions,
  isTablet,
  responsiveFontSize 
} from '../../utils/mobileUtils';

const FeatureShowcase = () => {
  const [showDialog, setShowDialog] = useState(false);
  const [dialogType, setDialogType] = useState('warning');
  const [currentSection, setCurrentSection] = useState('features');

  const { width, height } = getScreenDimensions();
  const deviceType = isTablet() ? 'Tablet' : 'Phone';

  const breadcrumbItems = [
    createBreadcrumbItem('features', 'New Features'),
    createBreadcrumbItem('showcase', 'Feature Showcase'),
  ];

  const features = [
    {
      icon: <Smartphone size={24} color="#3B82F6" />,
      title: 'Mobile Enhancements',
      description: 'Responsive design, haptic feedback, and touch-optimized interactions',
      items: [
        'Responsive layouts for all screen sizes',
        'Haptic feedback on interactions',
        'Touch-friendly button sizes (44px minimum)',
        'Optimized for both phones and tablets',
        'Smooth animations and transitions'
      ]
    },
    {
      icon: <MessageSquare size={24} color="#10B981" />,
      title: 'Confirmation Dialogs',
      description: 'Professional confirmation dialogs for critical actions',
      items: [
        'Beautiful animated dialogs',
        'Multiple types: warning, danger, success, info',
        'Customizable buttons and messages',
        'Prevents accidental actions',
        'Consistent user experience'
      ]
    },
    {
      icon: <Navigation size={24} color="#F59E0B" />,
      title: 'Breadcrumb Navigation',
      description: 'Clear navigation path for better user orientation',
      items: [
        'Shows current location in app',
        'Clickable navigation history',
        'Responsive horizontal scrolling',
        'Home icon for quick access',
        'Consistent across all sections'
      ]
    }
  ];

  const showConfirmationDialog = (type) => {
    triggerHapticFeedback('light');
    setDialogType(type);
    setShowDialog(true);
  };

  const handleConfirm = () => {
    triggerHapticFeedback('success');
    setShowDialog(false);
  };

  const handleCancel = () => {
    triggerHapticFeedback('light');
    setShowDialog(false);
  };

  const handleBreadcrumbPress = (item) => {
    triggerHapticFeedback('light');
    setCurrentSection(item.id);
  };

  return (
    <View style={styles.container}>
      {/* Breadcrumb Demo */}
      <Breadcrumb
        items={breadcrumbItems}
        onItemPress={handleBreadcrumbPress}
        homeTitle="Demo"
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { fontSize: responsiveFontSize(28) }]}>
            🚀 New Features Added!
          </Text>
          <Text style={styles.subtitle}>
            Enhanced mobile experience with professional UI components
          </Text>
          
          {/* Device Info */}
          <View style={styles.deviceInfo}>
            <Text style={styles.deviceText}>
              Device: {deviceType} ({width}×{height})
            </Text>
          </View>
        </View>

        {/* Features List */}
        {features.map((feature, index) => (
          <View key={index} style={styles.featureCard}>
            <View style={styles.featureHeader}>
              <View style={styles.featureIcon}>
                {feature.icon}
              </View>
              <View style={styles.featureInfo}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
            </View>
            
            <View style={styles.featureItems}>
              {feature.items.map((item, itemIndex) => (
                <View key={itemIndex} style={styles.featureItem}>
                  <CheckCircle size={16} color="#10B981" />
                  <Text style={styles.featureItemText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* Demo Buttons */}
        <View style={styles.demoSection}>
          <Text style={styles.demoTitle}>Try the Features:</Text>
          
          <View style={styles.buttonGrid}>
            <TouchableOpacity
              style={[styles.demoButton, styles.warningButton]}
              onPress={() => showConfirmationDialog('warning')}
            >
              <Text style={styles.buttonText}>Warning Dialog</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.demoButton, styles.dangerButton]}
              onPress={() => showConfirmationDialog('danger')}
            >
              <Text style={styles.buttonText}>Danger Dialog</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.demoButton, styles.successButton]}
              onPress={() => showConfirmationDialog('success')}
            >
              <Text style={styles.buttonText}>Success Dialog</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.demoButton, styles.infoButton]}
              onPress={() => showConfirmationDialog('info')}
            >
              <Text style={styles.buttonText}>Info Dialog</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Confirmation Dialog */}
      <ConfirmationDialog
        visible={showDialog}
        title={`${dialogType.charAt(0).toUpperCase() + dialogType.slice(1)} Dialog`}
        message={`This is a ${dialogType} confirmation dialog. It includes haptic feedback and smooth animations.`}
        type={dialogType}
        confirmText="Confirm"
        cancelText="Cancel"
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    paddingVertical: 20,
  },
  title: {
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 16,
  },
  deviceInfo: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  deviceText: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '600',
  },
  featureCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  featureHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureInfo: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  featureItems: {
    gap: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureItemText: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
  },
  demoSection: {
    marginTop: 24,
  },
  demoTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
  },
  demoButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    minWidth: 120,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  warningButton: {
    backgroundColor: '#F59E0B',
  },
  dangerButton: {
    backgroundColor: '#EF4444',
  },
  successButton: {
    backgroundColor: '#10B981',
  },
  infoButton: {
    backgroundColor: '#3B82F6',
  },
  buttonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 40,
  },
});

export default FeatureShowcase;
