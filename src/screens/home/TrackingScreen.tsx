import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp, RouteProp } from '@react-navigation/native-stack';
import { useNavigation, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';
import { Card } from '../../components';
import { formatCurrency } from '../../utils/format';

type TrackingNavProp = NativeStackNavigationProp<RootStackParamList, 'Tracking'>;
type TrackingRouteProp = RouteProp<RootStackParamList, 'Tracking'>;

interface TrackingStage {
  id: string;
  title: string;
  date: string;
  description: string;
  timestamp?: string;
  completed: boolean;
}

const TrackingScreen: React.FC = () => {
  const navigation = useNavigation<TrackingNavProp>();
  const route = useRoute<TrackingRouteProp>();

  const trackingStages: TrackingStage[] = [
    {
      id: '1',
      title: 'Order Confirmed',
      date: 'Aug 15th, 2025',
      description: 'Your Order has been placed.',
      timestamp: 'Aug 15th, 2025, 08:09PM',
      completed: true,
    },
    {
      id: '2',
      title: 'Shipped',
      date: 'Aug 16th, 2025',
      description: 'Delivery - 9999129920012',
      timestamp: 'Your Item has been Shipped',
      completed: true,
    },
    {
      id: '3',
      title: 'Out For Delivery',
      date: 'Aug 17th, 2025',
      description: 'Your Item is out for delivery',
      timestamp: 'Aug 17th, 2025, 08:09PM',
      completed: true,
    },
    {
      id: '4',
      title: 'Delivered',
      date: 'Aug 17th, 2025',
      description: 'Your Item is out for delivery',
      timestamp: 'Aug 17th, 2025, 08:09PM',
      completed: true,
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={24} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Order Tracking</Text>
          <View style={styles.headerRight} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Card style={styles.productCard}>
            <View style={styles.productImageContainer}>
              <View style={styles.productImagePlaceholder}>
                <Ionicons name="cube" size={40} color={Colors.primary} />
              </View>
            </View>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>Thirumala Milk Packet</Text>
              <Text style={styles.orderId}>Order ID - ODC98989865H711</Text>
            </View>
          </Card>

          <View style={styles.paymentCard}>
            <Text style={styles.paymentLabel}>Payment Received from customer</Text>
            <View style={styles.paymentAmountContainer}>
              <Text style={styles.paymentAmount}>₹79,999</Text>
              <Text style={styles.originalAmount}>20,0000</Text>
              <Text style={styles.discount}>50%</Text>
            </View>
          </View>

          <View style={styles.timelineContainer}>
            {trackingStages.map((stage, index) => (
              <View key={stage.id} style={styles.timelineItem}>
                <View style={styles.timelineLeft}>
                  <View
                    style={[
                      styles.timelineCircle,
                      stage.completed && styles.timelineCircleCompleted,
                    ]}
                  >
                    {stage.completed && (
                      <Ionicons name="checkmark" size={16} color={Colors.white} />
                    )}
                  </View>
                  {index < trackingStages.length - 1 && (
                    <View
                      style={[
                        styles.timelineLine,
                        stage.completed && styles.timelineLineCompleted,
                      ]}
                    />
                  )}
                </View>
                <View style={styles.timelineContent}>
                  <View style={styles.timelineHeader}>
                    <Text style={styles.timelineTitle}>{stage.title}</Text>
                    <Text style={styles.timelineDate}>{stage.date}</Text>
                  </View>
                  <Text style={styles.timelineDescription}>{stage.description}</Text>
                  {stage.timestamp && (
                    <Text style={styles.timelineTimestamp}>{stage.timestamp}</Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default TrackingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.text,
    flex: 1,
    textAlign: 'center',
  },
  headerRight: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
  },
  productCard: {
    flexDirection: 'row',
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  productImageContainer: {
    marginRight: Spacing.md,
  },
  productImagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  orderId: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  paymentCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  paymentLabel: {
    fontSize: FontSizes.base,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  paymentAmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  paymentAmount: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.text,
  },
  originalAmount: {
    fontSize: FontSizes.base,
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  discount: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.primary,
  },
  timelineContainer: {
    marginTop: Spacing.md,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  timelineCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.border,
  },
  timelineCircleCompleted: {
    backgroundColor: Colors.text,
    borderColor: Colors.text,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: Colors.border,
    minHeight: 60,
    marginTop: Spacing.xs,
  },
  timelineLineCompleted: {
    backgroundColor: Colors.text,
  },
  timelineContent: {
    flex: 1,
    paddingTop: 4,
  },
  timelineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  timelineTitle: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.text,
  },
  timelineDate: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  timelineDescription: {
    fontSize: FontSizes.sm,
    color: Colors.text,
    marginBottom: Spacing.xs / 2,
  },
  timelineTimestamp: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
});

