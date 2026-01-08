import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { Ionicons } from '@expo/vector-icons';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { setPeriod } from '../../store/slices/dashboardSlice';
import { PeriodFilter, Order } from '../../types';
import { Colors } from '../../constants/colors';
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';
import { Card, StatusBadge } from '../../components';
import { formatCurrency } from '../../utils/format';
import { Svg, Path, Circle, Line, Polyline, Text as SvgText } from 'react-native-svg';

type DashboardNavProp = NativeStackNavigationProp<RootStackParamList, 'VendorHome'>;

const mockRecentOrders: Order[] = [
  {
    id: '1',
    orderId: '783627834',
    customerName: 'Karthik Kumar',
    customerId: '1',
    items: Array(20).fill(null).map((_, i) => ({
      productId: `p${i}`,
      productName: `Product ${i + 1}`,
      quantity: 1,
      price: 25,
    })),
    totalAmount: 500,
    status: 'DELIVERED',
    deliveryAddress: '123 Main St',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    orderId: '783627834',
    customerName: 'Priyanaka',
    customerId: '2',
    items: Array(10).fill(null).map((_, i) => ({
      productId: `p${i}`,
      productName: `Product ${i + 1}`,
      quantity: 1,
      price: 50,
    })),
    totalAmount: 500,
    status: 'PENDING',
    deliveryAddress: '456 Oak Ave',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    orderId: '783627834',
    customerName: 'Rahul Kumar',
    customerId: '3',
    items: Array(12).fill(null).map((_, i) => ({
      productId: `p${i}`,
      productName: `Product ${i + 1}`,
      quantity: 1,
      price: 41.67,
    })),
    totalAmount: 500,
    status: 'CANCELLED',
    deliveryAddress: '789 Pine Rd',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const chartData = [
  { day: 'Mon', date: 10, value: 165 },
  { day: 'Tues', date: 11, value: 245 },
  { day: 'Weds', date: 12, value: 185 },
  { day: 'Thurs', date: 13, value: 265 },
  { day: 'Fri', date: 14, value: 238 },
  { day: 'Sat', date: 15, value: 205 },
];

const StripeOverlay: React.FC<{ color?: string }> = ({ color = 'rgba(255, 255, 255, 0.3)' }) => {
  return (
    <View style={stripeStyles.container}>
      {Array.from({ length: 10 }).map((_, index) => {
        const offset = index * 12;
        return (
          <View
            key={index}
            style={[
              stripeStyles.stripe,
              {
                top: -100 + offset,
                left: -100 + offset,
                backgroundColor: color,
              },
            ]}
          />
        );
      })}
    </View>
  );
};

const stripeStyles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  stripe: {
    position: 'absolute',
    width: 800,
    height: 3,
    transform: [{ rotate: '45deg' }],
    borderRadius: 2,
  },
});

const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<DashboardNavProp>();
  const dispatch = useAppDispatch();
  const { period, stats } = useAppSelector((state) => state.dashboard);
  const orders = useAppSelector((state) => (state.orders as any).orders || []) as Order[];

  const [recentOrders] = useState<Order[]>(mockRecentOrders);

  const periods: { label: string; value: PeriodFilter }[] = [
    { label: 'Today', value: 'TODAY' },
    { label: 'Weekly', value: 'WEEKLY' },
    { label: 'Monthly', value: 'MONTHLY' },
    { label: 'Yearly', value: 'YEARLY' },
  ];

  const mockStats = {
    totalOrders: 238,
    totalProfit: 49000,
    pendingOrders: 5091,
    pendingDeliveries: 1022,
    ordersChange: -4.3,
    profitChange: 4.3,
    pendingOrdersChange: 4.3,
    pendingDeliveriesChange: -4.3,
  };

  const currentStats = stats || mockStats;

  const StatCard: React.FC<{
    icon: string;
    iconColor: string;
    title: string;
    value: string | number;
    change: number;
    changeLabel: string;
  }> = ({ icon, iconColor, title, value, change, changeLabel }) => (
    <Card style={styles.statCard}>
      <View style={[styles.statIconContainer, { backgroundColor: `${iconColor}20` }]}>
        <Ionicons name={icon as any} size={24} color={iconColor} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
      <View style={styles.statChangeRow}>
        <Ionicons
          name={change >= 0 ? 'arrow-up' : 'arrow-down'}
          size={12}
          color={change >= 0 ? Colors.success : Colors.error}
        />
        <Text
          style={[
            styles.statChange,
            { color: change >= 0 ? Colors.success : Colors.error },
          ]}
        >
          {Math.abs(change)}% {changeLabel}
        </Text>
      </View>
    </Card>
  );

  const renderOrderItem = ({ item }: { item: Order }) => {
    const getStatusColor = () => {
      switch (item.status) {
        case 'DELIVERED':
          return '#E3F2FD';
        case 'PENDING':
          return '#FFF9C4';
        case 'CANCELLED':
          return '#FFEBEE';
        default:
          return Colors.cardBackground;
      }
    };

    const getStatusTextColor = () => {
      switch (item.status) {
        case 'DELIVERED':
          return '#2196F3';
        case 'PENDING':
          return '#FBC02D';
        case 'CANCELLED':
          return '#F44336';
        default:
          return Colors.text;
      }
    };

    return (
      <Card style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <View style={styles.orderCustomerInfo}>
            <View style={styles.orderAvatar}>
              <Text style={styles.orderAvatarText}>
                {item.customerName.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View style={styles.orderDetails}>
              <Text style={styles.orderCustomerName}>{item.customerName}</Text>
              <Text style={styles.orderId}>Order ID: {item.orderId}</Text>
              <Text style={styles.orderItems}>{item.items.length} Items</Text>
            </View>
          </View>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor() },
            ]}
          >
            <Text style={[styles.statusText, { color: getStatusTextColor() }]}>
              {item.status}
            </Text>
          </View>
          <View style={styles.orderRight}>
            <Text style={styles.orderAmount}>{formatCurrency(item.totalAmount)}</Text>
          </View>
        </View>
      </Card>
    );
  };

  const renderChart = () => {
    const width = 350;
    const height = 240;
    const padding = 40;
    const topPadding = 50;
    const bottomPadding = 50;
    const chartWidth = width - padding * 2;
    const chartHeight = height - topPadding - bottomPadding;
    const maxValue = Math.max(...chartData.map(d => d.value));
    const minValue = Math.min(...chartData.map(d => d.value));
    const range = maxValue - minValue || 1;

    const getX = (index: number) => padding + (index * chartWidth) / (chartData.length - 1);
    const getY = (value: number) => topPadding + chartHeight - ((value - minValue) / range) * chartHeight;

    const points = chartData.map((d, i) => `${getX(i)},${getY(d.value)}`).join(' ');
    const areaPath = `M ${padding},${topPadding + chartHeight} L ${points} L ${getX(chartData.length - 1)},${topPadding + chartHeight} Z`;
    const currentIndex = chartData.length - 1;
    const currentX = getX(currentIndex);

    return (
      <View style={styles.chartWrapper}>
        <Svg width={width} height={height}>
          <Path
            d={areaPath}
            fill={Colors.primary}
            fillOpacity={0.2}
          />
          <Polyline
            points={points}
            fill="none"
            stroke={Colors.primary}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {chartData.map((d, i) => (
            <React.Fragment key={i}>
              {i < chartData.length - 1 && (
                <Line
                  x1={getX(i)}
                  y1={topPadding}
                  x2={getX(i)}
                  y2={topPadding + chartHeight}
                  stroke="#E0E0E0"
                  strokeWidth={1}
                  strokeDasharray="4,4"
                />
              )}
              {i === currentIndex && (
                <Line
                  x1={currentX}
                  y1={topPadding}
                  x2={currentX}
                  y2={topPadding + chartHeight}
                  stroke={Colors.primary}
                  strokeWidth={2.5}
                />
              )}
              {i === currentIndex && (
                <Circle
                  cx={getX(i)}
                  cy={getY(d.value)}
                  r={6}
                  fill={Colors.primary}
                />
              )}
              <SvgText
                x={getX(i)}
                y={topPadding - 15}
                fontSize={12}
                fill={Colors.textSecondary}
                textAnchor="middle"
                fontWeight="500"
              >
                {d.day}
              </SvgText>
              <SvgText
                x={getX(i)}
                y={topPadding - 3}
                fontSize={12}
                fill={Colors.textSecondary}
                textAnchor="middle"
                fontWeight="500"
              >
                {d.date}
              </SvgText>
            </React.Fragment>
          ))}
        </Svg>
        <View style={styles.chartTooltip}>
          <Text style={styles.chartTooltipValue}>238</Text>
          <Text style={styles.chartTooltipLabel}>Today Appointments</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.storeSelector}>
              <Ionicons name="paper-plane" size={20} color={Colors.primary} />
              <Text style={styles.storeName}>Store</Text>
              <Ionicons name="chevron-down" size={16} color={Colors.text} />
            </View>
            <View style={styles.notificationContainer}>
              <Ionicons name="notifications" size={24} color={Colors.text} />
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationCount}>10</Text>
              </View>
            </View>
          </View>
          <Text style={styles.address}>
            Electronic City Phase 1, Doddathogur Cross ..
          </Text>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color={Colors.primary} />
            <Text style={styles.searchPlaceholder}>Search here...</Text>
            <Ionicons name="mic" size={20} color={Colors.textLight} />
          </View>
        </View>

        <View style={styles.periodContainer}>
          {periods.map((p) => (
            <TouchableOpacity
              key={p.value}
              style={[
                styles.periodButton,
                period === p.value && styles.periodButtonActive,
              ]}
              onPress={() => dispatch(setPeriod(p.value))}
              activeOpacity={0.7}
            >
              {period === p.value && (
                <>
                  <StripeOverlay color="rgba(255, 255, 255, 0.2)" />
                  <View style={styles.periodButtonShadow} />
                </>
              )}
              <Text
                style={[
                  styles.periodButtonText,
                  period === p.value && styles.periodButtonTextActive,
                ]}
              >
                {p.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.statsContainer}>
          <StatCard
            icon="cart"
            iconColor={Colors.accent}
            title="Total Orders"
            value={currentStats.totalOrders}
            change={currentStats.ordersChange}
            changeLabel="Down from yesterday"
          />
          <StatCard
            icon="wallet"
            iconColor={Colors.accent}
            title="Total Profit"
            value={formatCurrency(currentStats.totalProfit)}
            change={currentStats.profitChange}
            changeLabel="Up from yesterday"
          />
          <StatCard
            icon="person"
            iconColor={Colors.warning}
            title="Pending Orders"
            value={currentStats.pendingOrders}
            change={currentStats.pendingOrdersChange}
            changeLabel="Up from yesterday"
          />
          <StatCard
            icon="car"
            iconColor={Colors.primary}
            title="Pending Delivers"
            value={currentStats.pendingDeliveries}
            change={currentStats.pendingDeliveriesChange}
            changeLabel="Down from yesterday"
          />
        </View>

        <View style={styles.chartContainer}>
          <Text style={styles.sectionTitle}>Today Orders</Text>
          {renderChart()}
        </View>

        <View style={styles.recentOrdersHeader}>
          <Text style={styles.sectionTitle}>Recent Orders</Text>
          <TouchableOpacity onPress={() => {}}>
            <Text style={styles.showAllText}>Show all</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={recentOrders}
          renderItem={renderOrderItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  header: {
    padding: Spacing.md,
    backgroundColor: Colors.background,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  storeSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  storeName: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.text,
  },
  notificationContainer: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  notificationCount: {
    fontSize: FontSizes.xs,
    color: Colors.white,
    fontWeight: '700',
  },
  address: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: FontSizes.sm,
    color: Colors.textLight,
  },
  periodContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  periodButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    overflow: 'hidden',
    position: 'relative',
  },
  periodButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  periodButtonShadow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: BorderRadius.full,
  },
  periodButtonText: {
    fontSize: FontSizes.sm,
    color: Colors.text,
    fontWeight: '500',
    zIndex: 1,
  },
  periodButtonTextActive: {
    color: Colors.white,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  statCard: {
    width: '48%',
    padding: Spacing.md,
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  statValue: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  statTitle: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  statChangeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statChange: {
    fontSize: FontSizes.xs,
    fontWeight: '500',
  },
  chartContainer: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
  },
  chartWrapper: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
    position: 'relative',
  },
  chartTooltip: {
    position: 'absolute',
    right: 30,
    top: 50,
    backgroundColor: Colors.white,
    borderRadius: 10,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
    minWidth: 140,
    alignItems: 'center',
  },
  chartTooltipValue: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    color: Colors.primary,
    textAlign: 'center',
  },
  chartTooltipLabel: {
    fontSize: FontSizes.xs,
    color: Colors.text,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  recentOrdersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  showAllText: {
    fontSize: FontSizes.sm,
    color: Colors.primary,
    fontWeight: '500',
  },
  orderCard: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
    padding: Spacing.md,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderCustomerInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  orderAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
  },
  orderAvatarText: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.white,
  },
  orderDetails: {
    flex: 1,
  },
  orderCustomerName: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  orderId: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  orderItems: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  statusBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    marginHorizontal: Spacing.md,
  },
  statusText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  orderRight: {
    alignItems: 'flex-end',
  },
  orderAmount: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.text,
  },
});
