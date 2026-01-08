import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { updateOrder, setSelectedOrder } from '../../store/slices/orderSlice';
import { Order, OrderStatus } from '../../types';
import { Colors } from '../../constants/colors';
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';
import { Card, StatusBadge, Button } from '../../components';
import { formatCurrency } from '../../utils/format';

type OrdersNavProp = NativeStackNavigationProp<RootStackParamList, 'VendorHome'>;

const OrdersScreen: React.FC = () => {
  const navigation = useNavigation<OrdersNavProp>();
  const dispatch = useAppDispatch();
  const { orders } = useAppSelector((state) => state.orders);

  const mockOrders: Order[] = [
    {
      id: '1',
      orderId: 'ORD001',
      customerName: 'Rahul',
      customerId: '1',
      items: [],
      totalAmount: 560,
      status: 'NEW',
      deliveryAddress: '123 Main St',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      orderId: 'ORD002',
      customerName: 'Anita',
      customerId: '2',
      items: [],
      totalAmount: 120,
      status: 'NEW',
      deliveryAddress: '456 Oak Ave',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      orderId: 'ORD003',
      customerName: 'Suresh',
      customerId: '3',
      items: [],
      totalAmount: 980,
      status: 'ACCEPTED',
      deliveryAddress: '789 Pine Rd',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  const displayOrders = orders.length > 0 ? orders : mockOrders;

  const handleAccept = (order: Order) => {
    dispatch(updateOrder({ ...order, status: 'ACCEPTED' }));
  };

  const handleReject = (order: Order) => {
    dispatch(setSelectedOrder(order));
    navigation.dispatch(CommonActions.navigate('OrderDecline'));
  };

  const handleTrackOrder = (order: Order) => {
    dispatch(setSelectedOrder(order));
    navigation.dispatch(CommonActions.navigate('Tracking', { orderId: order.id }));
  };

  const handleSchedule = (order: Order) => {
    dispatch(setSelectedOrder(order));
    navigation.navigate('ScheduleDelivery', { orderId: order.id });
  };

  const handleViewOrder = (order: Order) => {
    dispatch(setSelectedOrder(order));
    navigation.navigate('OrderStatus');
  };

  const renderOrderItem = ({ item }: { item: Order }) => {
    const itemsCount = item.items.length || 0;

    return (
      <Card style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <View style={styles.orderInfo}>
            <Text style={styles.orderId}>{item.orderId}</Text>
            <Text style={styles.customerName}>
              {item.customerName} • {itemsCount} items
            </Text>
          </View>
          <Text style={styles.orderAmount}>{formatCurrency(item.totalAmount)}</Text>
        </View>

        <View style={styles.orderStatusRow}>
          <StatusBadge status={item.status} size="small" />
        </View>

        <View style={styles.orderActions}>
          {item.status === 'NEW' && (
            <>
              <Button
                title="Accept"
                onPress={() => handleAccept(item)}
                variant="primary"
                size="small"
                style={styles.actionButton}
              />
              <Button
                title="Reject"
                onPress={() => handleReject(item)}
                variant="danger"
                size="small"
                style={styles.actionButton}
              />
            </>
          )}
          {item.status === 'ACCEPTED' && (
            <Button
              title="Schedule"
              onPress={() => handleSchedule(item)}
              variant="secondary"
              size="small"
              style={styles.actionButton}
            />
          )}
          {item.status === 'SCHEDULED' && (
            <Button
              title="Track Status"
              onPress={() => handleViewOrder(item)}
              variant="outline"
              size="small"
              style={styles.actionButton}
            />
          )}
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Orders</Text>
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

export default OrdersScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: Spacing.md,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
    color: Colors.text,
  },
  list: {
    padding: Spacing.md,
  },
  orderCard: {
    marginBottom: Spacing.md,
    padding: Spacing.md,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  customerName: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  orderAmount: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.primary,
  },
  orderStatusRow: {
    marginBottom: Spacing.md,
  },
  orderActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  actionButton: {
    flex: 1,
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
