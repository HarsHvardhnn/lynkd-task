import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp, RouteProp } from '@react-navigation/native-stack';
import { useNavigation, useRoute, CommonActions } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { Ionicons } from '@expo/vector-icons';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { updateOrder } from '../../store/slices/orderSlice';
import { Colors } from '../../constants/colors';
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';
import { Card, StripeOverlay } from '../../components';

type ScheduleDeliveryNavProp = NativeStackNavigationProp<RootStackParamList, 'ScheduleDelivery'>;
type ScheduleDeliveryRouteProp = RouteProp<RootStackParamList, 'ScheduleDelivery'>;

const ScheduleDeliveryScreen: React.FC = () => {
  const navigation = useNavigation<ScheduleDeliveryNavProp>();
  const route = useRoute<ScheduleDeliveryRouteProp>();
  const dispatch = useAppDispatch();
  const { selectedOrder } = useAppSelector((state) => state.orders);
  const [deliveryType, setDeliveryType] = useState<string>('Self Delivery');
  const [showDeliveryTypeDropdown, setShowDeliveryTypeDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [assignedDeliveryBoy, setAssignedDeliveryBoy] = useState<string>('');

  const order = selectedOrder || {
    id: route.params?.orderId || '1',
    orderId: 'ORD001',
    customerName: 'Customer',
    customerId: '1',
    items: [],
    totalAmount: 0,
    status: 'ACCEPTED' as const,
    deliveryAddress: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const deliveryTypes = ['Self Delivery', 'Delivery Boy', 'Third Party'];

  const deliveryBoys = [
    { id: '1', name: 'Rahul Kumar', phone: '+91 8971267218', avatar: '' },
    { id: '2', name: 'Rahul Singh', phone: '+91 8971267218', avatar: '' },
    { id: '3', name: 'Rakesh', phone: '+91 8971267218', avatar: '' },
  ];

  const filteredDeliveryBoys = deliveryBoys.filter(
    (boy) =>
      boy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      boy.phone.includes(searchQuery)
  );

  const handleAssign = (boyId: string) => {
    setAssignedDeliveryBoy(boyId);
    dispatch(
      updateOrder({
        ...order,
        status: 'SCHEDULED',
        deliveryBoyId: boyId,
      })
    );
  };

  const handleAddDeliveryBoy = () => {
    navigation.dispatch(CommonActions.navigate('AddDeliveryBoy'));
  };

  const handleSubmit = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Schedule Delivery</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Select Delivery Type</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowDeliveryTypeDropdown(!showDeliveryTypeDropdown)}
            activeOpacity={0.7}
          >
            <Text style={styles.dropdownText}>{deliveryType}</Text>
            <Ionicons
              name={showDeliveryTypeDropdown ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={Colors.text}
            />
          </TouchableOpacity>
          {showDeliveryTypeDropdown && (
            <View style={styles.dropdownList}>
              {deliveryTypes.map((type, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.dropdownItem,
                    index === deliveryTypes.length - 1 && styles.dropdownItemLast,
                  ]}
                  onPress={() => {
                    setDeliveryType(type);
                    setShowDeliveryTypeDropdown(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text style={styles.dropdownItemText}>{type}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Search Delivery Boys</Text>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color={Colors.textLight} />
            <TextInput
              style={styles.searchInput}
              placeholder="Rahul .."
              placeholderTextColor={Colors.textLight}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <View style={styles.deliveryBoysList}>
            {filteredDeliveryBoys.map((boy) => (
              <Card key={boy.id} style={styles.deliveryBoyCard}>
                <View style={styles.deliveryBoyAvatar}>
                  <Text style={styles.deliveryBoyAvatarText}>
                    {boy.name.charAt(0).toUpperCase()}
                  </Text>
                </View>
                <View style={styles.deliveryBoyInfo}>
                  <Text style={styles.deliveryBoyName}>{boy.name}</Text>
                  <Text style={styles.deliveryBoyPhone}>{boy.phone}</Text>
                </View>
                <TouchableOpacity
                  style={[
                    styles.assignButton,
                    assignedDeliveryBoy === boy.id && styles.assignButtonAssigned,
                  ]}
                  onPress={() => handleAssign(boy.id)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.assignButtonText,
                      assignedDeliveryBoy === boy.id && styles.assignButtonTextAssigned,
                    ]}
                  >
                    {assignedDeliveryBoy === boy.id ? 'Assigned' : 'Assign'}
                  </Text>
                </TouchableOpacity>
              </Card>
            ))}
          </View>

          <TouchableOpacity
            style={styles.addDeliveryBoyButton}
            onPress={handleAddDeliveryBoy}
            activeOpacity={0.8}
          >
            <StripeOverlay color="rgba(255, 255, 255, 0.3)" />
            <View style={styles.buttonShadow} />
            <Text style={styles.addDeliveryBoyButtonText}>Add Delivery Boy</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
          activeOpacity={0.8}
        >
          <StripeOverlay color="rgba(255, 255, 255, 0.3)" />
          <View style={styles.buttonShadow} />
          <Text style={styles.submitButtonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ScheduleDeliveryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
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
    paddingBottom: Spacing.xl * 2,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionLabel: {
    fontSize: FontSizes.base,
    fontWeight: '500',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    minHeight: 50,
  },
  dropdownText: {
    fontSize: FontSizes.base,
    color: Colors.text,
    flex: 1,
  },
  dropdownList: {
    marginTop: Spacing.xs,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dropdownItem: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dropdownItemLast: {
    borderBottomWidth: 0,
  },
  dropdownItemText: {
    fontSize: FontSizes.base,
    color: Colors.text,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSizes.base,
    color: Colors.text,
    paddingVertical: 0,
  },
  deliveryBoysList: {
    marginTop: Spacing.md,
    gap: Spacing.md,
  },
  deliveryBoyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    gap: Spacing.md,
  },
  deliveryBoyAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deliveryBoyAvatarText: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.white,
  },
  deliveryBoyInfo: {
    flex: 1,
  },
  deliveryBoyName: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  deliveryBoyPhone: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  assignButton: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    minWidth: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  assignButtonAssigned: {
    backgroundColor: Colors.primary,
  },
  assignButtonText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.primary,
  },
  assignButtonTextAssigned: {
    color: Colors.white,
  },
  addDeliveryBoyButton: {
    marginTop: Spacing.md,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  buttonShadow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    borderRadius: BorderRadius.md,
  },
  addDeliveryBoyButtonText: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.white,
    zIndex: 1,
  },
  footer: {
    padding: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.background,
  },
  submitButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    minHeight: 50,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  submitButtonText: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.white,
    zIndex: 1,
  },
});


