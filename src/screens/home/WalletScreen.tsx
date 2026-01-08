import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Switch,
  StatusBar,
  Animated,
  PanResponder,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { Ionicons } from '@expo/vector-icons';
import { useAppSelector } from '../../store/hooks';
import { PeriodFilter } from '../../types';
import { Colors } from '../../constants/colors';
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';
import { Card } from '../../components';
import { formatCurrency } from '../../utils/format';
import { Svg, Path, Circle, Line, Polyline, Text as SvgText } from 'react-native-svg';

type WalletNavProp = NativeStackNavigationProp<RootStackParamList, 'VendorHome'>;

const mockTransactions = [
  {
    id: '1',
    customerName: 'John',
    description: 'Consultation - John',
    date: '30 Aug, 2025',
    amount: 1.33,
    type: 'CREDIT' as const,
    status: 'RECEIVED' as const,
  },
  {
    id: '2',
    customerName: 'Karthik',
    description: 'Consultation - Karthik',
    date: '30 Aug, 2025',
    amount: 1.33,
    type: 'CREDIT' as const,
    status: 'RECEIVED' as const,
  },
  {
    id: '3',
    customerName: 'Lucas Bennett',
    description: 'Lucas Bennett',
    date: '30 Aug, 2025',
    amount: 1.33,
    type: 'CREDIT' as const,
    status: 'RECEIVED' as const,
  },
  {
    id: '4',
    customerName: 'Oliver Hayes',
    description: 'Oliver Hayes',
    date: '30 Aug, 2025',
    amount: 1.33,
    type: 'CREDIT' as const,
    status: 'RECEIVED' as const,
  },
];

const earningChartData = [
  { day: 'S', value: 180 },
  { day: 'M', value: 220 },
  { day: 'T', value: 280 },
  { day: 'W', value: 240 },
  { day: 'T', value: 455 },
  { day: 'F', value: 380 },
  { day: 'S', value: 320 },
];

const StripeOverlay: React.FC<{ color?: string }> = ({ color = 'rgba(255, 255, 255, 0.2)' }) => {
  return (
    <View style={stripeStyles.container}>
      {Array.from({ length: 8 }).map((_, index) => {
        const offset = index * 12;
        return (
          <View
            key={index}
            style={[
              stripeStyles.stripe,
              {
                top: -80 + offset,
                left: -80 + offset,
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
    width: 600,
    height: 3,
    transform: [{ rotate: '45deg' }],
    borderRadius: 2,
  },
});

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const DRAWER_MIN_HEIGHT = 400;
const DRAWER_MAX_HEIGHT = SCREEN_HEIGHT * 0.85;

const WalletScreen: React.FC = () => {
  const navigation = useNavigation<WalletNavProp>();
  const { user } = useAppSelector((state) => state.auth);
  const [cardEnabled, setCardEnabled] = useState(true);
  const [earningPeriod, setEarningPeriod] = useState<PeriodFilter>('WEEKLY');
  
  const drawerHeight = useRef(new Animated.Value(DRAWER_MIN_HEIGHT)).current;
  const lastGestureY = useRef(DRAWER_MIN_HEIGHT);
  const [isDrawerExpanded, setIsDrawerExpanded] = useState(false);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: (evt, gestureState) => {
        // Only capture if starting from the handle area or top of drawer
        return gestureState.dy === 0 || Math.abs(gestureState.dy) < 5;
      },
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        // Only capture vertical movements
        return Math.abs(gestureState.dy) > Math.abs(gestureState.dx) && Math.abs(gestureState.dy) > 5;
      },
      onPanResponderGrant: () => {
        lastGestureY.current = drawerHeight._value as number;
      },
      onPanResponderMove: (_, gestureState) => {
        // Swipe up (negative dy) should increase height, swipe down (positive dy) should decrease
        const newY = lastGestureY.current - gestureState.dy;
        const clampedY = Math.max(DRAWER_MIN_HEIGHT, Math.min(DRAWER_MAX_HEIGHT, newY));
        drawerHeight.setValue(clampedY);
      },
      onPanResponderRelease: (_, gestureState) => {
        const currentY = drawerHeight._value as number;
        const velocity = gestureState.vy;
        
        let targetY = currentY;
        if (Math.abs(velocity) > 0.3) {
          // Fast swipe - snap to opposite end
          targetY = velocity < 0 ? DRAWER_MAX_HEIGHT : DRAWER_MIN_HEIGHT;
        } else {
          // Slow drag - snap to nearest end
          const midPoint = (DRAWER_MIN_HEIGHT + DRAWER_MAX_HEIGHT) / 2;
          targetY = currentY > midPoint ? DRAWER_MAX_HEIGHT : DRAWER_MIN_HEIGHT;
        }
        
        setIsDrawerExpanded(targetY === DRAWER_MAX_HEIGHT);
        
        Animated.spring(drawerHeight, {
          toValue: targetY,
          useNativeDriver: false,
          tension: 50,
          friction: 8,
        }).start();
      },
    })
  ).current;

  const renderTransaction = ({ item }: { item: typeof mockTransactions[0] }) => (
    <Card style={styles.transactionCard}>
      <View style={styles.transactionHeader}>
        <View style={styles.transactionAvatar}>
          <Text style={styles.transactionAvatarText}>
            {item.customerName.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={styles.transactionInfo}>
          <Text style={styles.transactionName}>{item.description}</Text>
          <Text style={styles.transactionDate}>{item.date}</Text>
        </View>
        <View style={styles.transactionRight}>
          <Text style={styles.transactionAmount}>+ {item.amount} USD</Text>
          <Text style={styles.transactionStatus}>Received</Text>
        </View>
      </View>
    </Card>
  );

  const renderEarningChart = () => {
    const width = 350;
    const height = 200;
    const padding = 30;
    const topPadding = 50;
    const bottomPadding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - topPadding - bottomPadding;
    const maxValue = Math.max(...earningChartData.map(d => d.value));
    const minValue = Math.min(...earningChartData.map(d => d.value));
    const range = maxValue - minValue || 1;

    const getX = (index: number) => padding + (index * chartWidth) / (earningChartData.length - 1);
    const getY = (value: number) => topPadding + chartHeight - ((value - minValue) / range) * chartHeight;

    const points = earningChartData.map((d, i) => `${getX(i)},${getY(d.value)}`).join(' ');
    const areaPath = `M ${padding},${topPadding + chartHeight} L ${points} L ${getX(earningChartData.length - 1)},${topPadding + chartHeight} Z`;
    const currentIndex = 4;
    const currentX = getX(currentIndex);

    return (
      <View style={styles.chartWrapper}>
        <Svg width={width} height={height}>
          <Path
            d={areaPath}
            fill={Colors.primary}
            fillOpacity={0.25}
          />
          <Polyline
            points={points}
            fill="none"
            stroke={Colors.primary}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {earningChartData.map((d, i) => (
            <React.Fragment key={i}>
              {i === currentIndex && (
                <Line
                  x1={currentX}
                  y1={topPadding}
                  x2={currentX}
                  y2={topPadding + chartHeight}
                  stroke={Colors.primary}
                  strokeWidth={3}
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
                y={height - 10}
                fontSize={11}
                fill={Colors.textSecondary}
                textAnchor="middle"
                fontWeight="500"
              >
                {d.day}
              </SvgText>
            </React.Fragment>
          ))}
        </Svg>
        <View style={styles.chartTooltip}>
          <Text style={styles.chartTooltipValue}>$455.00</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A237E" />
      
      <LinearGradient
        colors={['#1A237E', '#283593', '#3949AB', '#5C6BC0']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradientSection}
      >
        <SafeAreaView style={styles.headerSection} edges={['top']}>
          <View style={styles.headerTop}>
            <View style={styles.profileSection}>
              <View style={styles.profileAvatar}>
                <Text style={styles.profileAvatarText}>
                  {user?.name?.charAt(0).toUpperCase() || 'M'}
                </Text>
              </View>
              <View style={styles.greetingSection}>
                <Text style={styles.greetingText}>Morning, Miya</Text>
                <Text style={styles.moodText}>Feeling Happy Today</Text>
              </View>
            </View>
            <View style={styles.headerIcons}>
              <TouchableOpacity style={styles.iconButton}>
                <Ionicons name="search" size={24} color={Colors.white} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <Ionicons name="notifications" size={24} color={Colors.white} />
                <View style={styles.notificationBadge}>
                  <Text style={styles.notificationCount}>10</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.earningsSection}>
            <Text style={styles.earningsLabel}>Total Earnings</Text>
            <Text style={styles.earningsAmount}>₹ 5,215.00</Text>
            <Text style={styles.balanceLabel}>Your Wallet Balance</Text>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => {
                navigation.dispatch(
                  CommonActions.navigate({
                    name: 'Withdraw',
                  })
                );
              }}
              activeOpacity={0.8}
            >
              <View style={styles.actionButtonIcon}>
                <Ionicons name="wallet" size={28} color={Colors.white} />
              </View>
              <Text style={styles.actionButtonText}>Withdraw</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <View style={styles.actionButtonIcon}>
                <Ionicons name="receipt" size={28} color={Colors.white} />
              </View>
              <Text style={styles.actionButtonText}>Analytics</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.paymentSection}>
            <TouchableOpacity style={styles.paymentCard}>
              <StripeOverlay color="rgba(255, 255, 255, 0.15)" />
              <View style={styles.paymentCardContent}>
                <Text style={styles.paymentCardLabel}>Co.payment Cards</Text>
                <Text style={styles.paymentCardNumber}>**** 1121</Text>
                <View style={styles.paymentCardLogo}>
                  <View style={styles.mastercardCircle1} />
                  <View style={styles.mastercardCircle2} />
                </View>
              </View>
              <Switch
                value={cardEnabled}
                onValueChange={setCardEnabled}
                trackColor={{ false: 'rgba(255, 255, 255, 0.3)', true: 'rgba(255, 255, 255, 0.5)' }}
                thumbColor={Colors.white}
              />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.smartpayButton}
              onPress={() => {
                navigation.dispatch(
                  CommonActions.navigate({
                    name: 'SendMoney',
                  })
                );
              }}
              activeOpacity={0.8}
            >
              <Text style={styles.smartpayText}>Smartpay</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <Animated.View
        style={[
          styles.drawerContainer,
          {
            height: drawerHeight,
            maxHeight: DRAWER_MAX_HEIGHT,
          },
        ]}
      >
        <View {...panResponder.panHandlers} style={styles.drawerHandleContainer}>
          <View style={styles.drawerHandle} />
        </View>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          scrollEnabled={isDrawerExpanded}
          nestedScrollEnabled={true}
        >
          <View style={styles.transactionsSection}>
            <View style={styles.transactionsHeader}>
              <View>
                <Text style={styles.sectionTitle}>Transaction History</Text>
                <Text style={styles.dateText}>Today, Mar 20</Text>
              </View>
              <TouchableOpacity>
                <Text style={styles.showAllText}>Show all</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={mockTransactions}
              renderItem={renderTransaction}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          </View>

          <View style={styles.earningChartSection}>
            <View style={styles.earningChartHeader}>
              <View>
                <Text style={styles.sectionTitle}>Earning This Week</Text>
                <Text style={styles.earningAmount}>₹ 5,215.00</Text>
              </View>
              <TouchableOpacity style={styles.refreshButton}>
                <Ionicons name="refresh" size={24} color={Colors.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.periodContainer}>
              {(['Day', 'Week', 'Month', 'Year'] as const).map((period, index) => {
                const periodValue: PeriodFilter = index === 0 ? 'TODAY' : index === 1 ? 'WEEKLY' : index === 2 ? 'MONTHLY' : 'YEARLY';
                const isSelected = earningPeriod === periodValue;
                return (
                  <TouchableOpacity
                    key={period}
                    style={[
                      styles.periodButton,
                      isSelected && styles.periodButtonActive,
                    ]}
                    onPress={() => setEarningPeriod(periodValue)}
                    activeOpacity={0.7}
                  >
                    {isSelected && (
                      <>
                        <StripeOverlay color="rgba(255, 255, 255, 0.2)" />
                        <View style={styles.periodButtonShadow} />
                      </>
                    )}
                    <Text
                      style={[
                        styles.periodButtonText,
                        isSelected && styles.periodButtonTextActive,
                      ]}
                    >
                      {period}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {renderEarningChart()}
          </View>
        </ScrollView>
      </Animated.View>
    </View>
  );
};

export default WalletScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  gradientSection: {
    paddingBottom: DRAWER_MIN_HEIGHT + 100,
    minHeight: 500,
  },
  headerSection: {
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
    paddingHorizontal: Spacing.md,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  profileAvatarText: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.white,
  },
  greetingSection: {
    flex: 1,
  },
  greetingText: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 2,
  },
  moodText: {
    fontSize: FontSizes.sm,
    color: Colors.white,
    opacity: 0.8,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: Spacing.md,
    alignItems: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#2196F3',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: '#1A237E',
  },
  notificationCount: {
    fontSize: FontSizes.xs,
    color: Colors.white,
    fontWeight: '700',
  },
  earningsSection: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  earningsLabel: {
    fontSize: FontSizes.sm,
    color: Colors.white,
    opacity: 0.9,
    marginBottom: Spacing.sm,
  },
  earningsAmount: {
    fontSize: FontSizes.xxxl,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: Spacing.sm,
    letterSpacing: 0.5,
  },
  balanceLabel: {
    fontSize: FontSizes.sm,
    color: Colors.white,
    opacity: 0.8,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.xl * 1.5,
    marginBottom: Spacing.lg,
    zIndex: 15,
    elevation: 15,
  },
  actionButton: {
    alignItems: 'center',
    gap: Spacing.xs,
    zIndex: 15,
    elevation: 15,
  },
  actionButtonIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  actionButtonText: {
    fontSize: FontSizes.sm,
    color: Colors.white,
    fontWeight: '500',
  },
  paymentSection: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
    gap: Spacing.md,
    zIndex: 15,
    elevation: 15,
  },
  paymentCard: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
    minHeight: 70,
  },
  paymentCardContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  paymentCardLabel: {
    fontSize: FontSizes.xs,
    color: Colors.white,
    opacity: 0.9,
    marginRight: Spacing.sm,
  },
  paymentCardNumber: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.white,
    letterSpacing: 2,
  },
  paymentCardLogo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: Spacing.sm,
    position: 'relative',
    width: 40,
    height: 24,
  },
  mastercardCircle1: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    position: 'absolute',
    left: 0,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  mastercardCircle2: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    position: 'absolute',
    left: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  smartpayButton: {
    backgroundColor: '#2196F3',
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    justifyContent: 'center',
    minWidth: 100,
  },
  smartpayText: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.white,
  },
  drawerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 12,
    overflow: 'hidden',
    zIndex: 10,
  },
  drawerHandleContainer: {
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  drawerHandle: {
    width: 50,
    height: 5,
    backgroundColor: Colors.border,
    borderRadius: 3,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  transactionsSection: {
    paddingHorizontal: Spacing.md,
    marginTop: Spacing.md,
    marginBottom: Spacing.lg,
  },
  transactionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  dateText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  showAllText: {
    fontSize: FontSizes.sm,
    color: Colors.primary,
    fontWeight: '500',
  },
  transactionCard: {
    marginBottom: Spacing.md,
    padding: Spacing.md,
  },
  transactionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  transactionAvatarText: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.white,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionName: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.success,
    marginBottom: 4,
  },
  transactionStatus: {
    fontSize: FontSizes.xs,
    color: Colors.success,
    fontWeight: '500',
  },
  earningChartSection: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
  },
  earningChartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  earningAmount: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
    color: Colors.text,
  },
  refreshButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  periodContainer: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  periodButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.cardBackground,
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
    minHeight: 220,
  },
  chartTooltip: {
    position: 'absolute',
    right: 40,
    top: 60,
    backgroundColor: Colors.primary,
    borderRadius: 20,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    minWidth: 100,
    alignItems: 'center',
  },
  chartTooltipValue: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    color: Colors.white,
    textAlign: 'center',
  },
});
