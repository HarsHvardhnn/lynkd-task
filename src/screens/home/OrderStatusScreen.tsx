import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { Ionicons } from '@expo/vector-icons';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { setFilter, setSearchQuery } from '../../store/slices/orderSlice';
import { OrderFilter, Order } from '../../types';
import { Colors } from '../../constants/colors';
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';
import { Card, Button } from '../../components';

type OrderStatusNavProp = NativeStackNavigationProp<RootStackParamList, 'OrderStatus'>;

const OrderStatusScreen: React.FC = () => {
  const navigation = useNavigation<OrderStatusNavProp>();
  const dispatch = useAppDispatch();
  const { orders, filter, searchQuery } = useAppSelector((state) => state.orders);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);

  const mockOrders: Order[] = [
    {
      id: '1',
      orderId: 'GH627181',
      customerName: 'Karthikeya',
      customerId: '1',
      items: [
        {
          productId: '1',
          productName: 'Thirumala Milk Packet',
          quantity: 1,
          price: 50,
        },
      ],
      totalAmount: 50,
      status: 'SCHEDULED',
      deliveryAddress: '123 Main St',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  const displayOrders = orders.length > 0 ? orders : mockOrders;

  const filters: { label: string; value: OrderFilter }[] = [
    { label: 'Pending Deliveries', value: 'PENDING_DELIVERIES' },
    { label: 'Order Status', value: 'ORDER_STATUS' },
    { label: 'Out of Stock', value: 'OUT_OF_STOCK' },
    { label: 'Cancelled', value: 'CANCELLED' },
  ];

  const renderOrderItem = ({ item }: { item: Order }) => {
    const firstItem = item.items[0] || item.items[0];

    return (
      <Card style={styles.orderCard}>
        <View style={styles.orderContent}>
          <View style={styles.productImageContainer}>
            <View style={styles.productImagePlaceholder}>
              <Ionicons name="cube-outline" size={32} color={Colors.textLight} />
            </View>
          </View>
          <View style={styles.orderDetails}>
            <Text style={styles.productName}>
              {firstItem?.productName || 'Product Name'}
            </Text>
            <Text style={styles.orderInfo}>
              Order ID : {item.orderId} | {firstItem?.quantity || 1} Liter
            </Text>
            <Text style={styles.deliveryInfo}>
              Delivering to : {item.customerName}
            </Text>
          </View>
          <Button
            title="Track Status"
            onPress={() => {}}
            variant="outline"
            size="small"
          />
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Status</Text>
        <View style={styles.headerRight} />
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color={Colors.textLight} />
        <Text style={styles.searchPlaceholder}>Search here...</Text>
        <Ionicons name="mic" size={20} color={Colors.textLight} />
      </View>

      <View style={styles.filterContainer}>
        <FlatList
          horizontal
          data={filters}
          keyExtractor={(item) => item.value}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterButton,
                filter === item.value && styles.filterButtonActive,
              ]}
              onPress={() => dispatch(setFilter(item.value))}
            >
              <Text
                style={[
                  styles.filterText,
                  filter === item.value && styles.filterTextActive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
        />
      </View>

      <FlatList
        data={displayOrders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No orders found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default OrderStatusScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  headerRight: {
    width: 24,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: FontSizes.sm,
    color: Colors.textLight,
  },
  filterContainer: {
    marginBottom: Spacing.md,
  },
  filterList: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  filterButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: Spacing.sm,
  },
  filterButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterText: {
    fontSize: FontSizes.sm,
    color: Colors.text,
    fontWeight: '500',
  },
  filterTextActive: {
    color: Colors.white,
  },
  list: {
    padding: Spacing.md,
  },
  orderCard: {
    marginBottom: Spacing.md,
    padding: Spacing.md,
  },
  orderContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productImageContainer: {
    marginRight: Spacing.md,
  },
  productImagePlaceholder: {
    width: 60,
    height: 60,
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderDetails: {
    flex: 1,
    marginRight: Spacing.md,
  },
  productName: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  orderInfo: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  deliveryInfo: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  emptyContainer: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
});


