import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { toggleStoreStatus } from '../../store/slices/storeSlice';
import { Colors } from '../../constants/colors';
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';
import { Card, Button } from '../../components';
import { formatTime } from '../../utils/format';

type StoreNavProp = NativeStackNavigationProp<RootStackParamList, 'VendorHome'>;

const StoreScreen: React.FC = () => {
  const navigation = useNavigation<StoreNavProp>();
  const dispatch = useAppDispatch();
  const { store } = useAppSelector((state) => state.store);

  const mockStore = {
    id: '1',
    name: 'Akhil General Store',
    description: 'Your one-stop shop for daily needs',
    category: 'Grocery',
    area: 'Indiranagar',
    city: 'Bangalore',
    address: '123 Main Street, Indiranagar',
    isOpen: true,
    workingHours: {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      startTime: '09:00',
      endTime: '21:00',
    },
    images: [],
    ownerId: '1',
  };

  const displayStore = store || mockStore;

  const handleToggleStatus = () => {
    dispatch(toggleStoreStatus());
  };

  const workingDays = displayStore.workingHours.days.join(', ');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Store</Text>
          <View style={styles.statusRow}>
            <Text
              style={[
                styles.statusText,
                displayStore.isOpen ? styles.statusOpen : styles.statusClosed,
              ]}
            >
              {displayStore.isOpen ? 'Open' : 'Closed'}
            </Text>
            <Switch
              value={displayStore.isOpen}
              onValueChange={handleToggleStatus}
              trackColor={{ false: Colors.border, true: Colors.success }}
              thumbColor={Colors.white}
            />
          </View>
        </View>

        <Card style={styles.infoCard}>
          <Text style={styles.cardTitle}>Store Information</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Store Name</Text>
            <Text style={styles.infoValue}>{displayStore.name}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Category</Text>
            <Text style={styles.infoValue}>{displayStore.category}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Area</Text>
            <Text style={styles.infoValue}>{displayStore.area}</Text>
          </View>
          <Button
            title="Edit"
            onPress={() => navigation.navigate('EditStoreDetails')}
            variant="outline"
            size="small"
            style={styles.editButton}
          />
        </Card>

        <Card style={styles.infoCard}>
          <Text style={styles.cardTitle}>Working Hours</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Days</Text>
            <Text style={styles.infoValue}>{workingDays}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Timings</Text>
            <Text style={styles.infoValue}>
              {formatTime(displayStore.workingHours.startTime)} –{' '}
              {formatTime(displayStore.workingHours.endTime)}
            </Text>
          </View>
          <Button
            title="Edit Availability"
            onPress={() => navigation.navigate('EditAvailability')}
            variant="outline"
            size="small"
            style={styles.editButton}
          />
        </Card>

        <Card style={styles.infoCard}>
          <Text style={styles.cardTitle}>Settings</Text>
          <TouchableOpacity
            style={styles.settingsItem}
            onPress={() => {}}
            activeOpacity={0.7}
          >
            <Text style={styles.settingsText}>Manage Store Images</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.settingsItem}
            onPress={() => {}}
            activeOpacity={0.7}
          >
            <Text style={styles.settingsText}>Bank & Payout Details</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.settingsItem, styles.settingsItemLast]}
            onPress={() => {}}
            activeOpacity={0.7}
          >
            <Text style={styles.settingsText}>Support</Text>
          </TouchableOpacity>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

export default StoreScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusText: {
    fontSize: FontSizes.base,
    fontWeight: '600',
  },
  statusOpen: {
    color: Colors.success,
  },
  statusClosed: {
    color: Colors.error,
  },
  infoCard: {
    marginBottom: Spacing.md,
    padding: Spacing.md,
  },
  cardTitle: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  infoLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  infoValue: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.text,
    flex: 1,
    textAlign: 'right',
  },
  editButton: {
    marginTop: Spacing.sm,
  },
  settingsItem: {
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  settingsItemLast: {
    borderBottomWidth: 0,
  },
  settingsText: {
    fontSize: FontSizes.base,
    color: Colors.text,
  },
});
