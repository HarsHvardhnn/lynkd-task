import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';
import { Card } from '../../components';

type WithdrawNavProp = NativeStackNavigationProp<RootStackParamList, 'Withdraw'>;

const mockWithdrawals = [
  {
    id: '1',
    bankName: 'HDFC Bank',
    date: '30 Aug, 2025',
    amount: 1.33,
    status: 'Transfer',
  },
  {
    id: '2',
    bankName: 'ICICI Bank',
    date: '30 Aug, 2025',
    amount: 1.33,
    status: 'Transfer',
  },
  {
    id: '3',
    bankName: 'SBI Bank',
    date: '30 Aug, 2025',
    amount: 1.33,
    status: 'Transfer',
  },
  {
    id: '4',
    bankName: 'HDFC Bank',
    date: '30 Aug, 2025',
    amount: 1.33,
    status: 'Transfer',
  },
];

const WithdrawScreen: React.FC = () => {
  const navigation = useNavigation<WithdrawNavProp>();
  const [transferMethod, setTransferMethod] = useState<'Bank' | 'UPI'>('UPI');
  const [coPaymentEnabled, setCoPaymentEnabled] = useState(true);
  const [smartpayEnabled, setSmartpayEnabled] = useState(true);
  const [amount, setAmount] = useState('');

  const renderWithdrawal = ({ item }: { item: typeof mockWithdrawals[0] }) => (
    <Card style={styles.withdrawalCard}>
      <View style={styles.withdrawalHeader}>
        <View style={styles.bankLogo}>
          <Text style={styles.bankLogoText}>{item.bankName.charAt(0)}</Text>
        </View>
        <View style={styles.withdrawalInfo}>
          <Text style={styles.withdrawalText}>Withdrawal to {item.bankName}</Text>
          <Text style={styles.withdrawalDate}>{item.date}</Text>
        </View>
        <View style={styles.withdrawalRight}>
          <Text style={styles.withdrawalAmount}>{item.amount} USD</Text>
          <Text style={styles.withdrawalStatus}>{item.status}</Text>
        </View>
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      
      {/* Top Dark Section */}
      <View style={styles.topSection}>
        <SafeAreaView style={styles.headerSection} edges={['top']}>
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton} 
              onPress={() => navigation.goBack()}
              activeOpacity={0.7}
            >
              <Ionicons name="arrow-back" size={24} color={Colors.white} />
            </TouchableOpacity>
            <Text style={styles.title}>Withdraw</Text>
            <View style={styles.headerRight} />
          </View>

          <View style={styles.transferMethodSection}>
            <View style={styles.transferMethodButtons}>
              <TouchableOpacity
                style={[
                  styles.transferMethodButton,
                  transferMethod === 'Bank' && styles.transferMethodButtonActive,
                ]}
                onPress={() => setTransferMethod('Bank')}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.transferMethodText,
                    transferMethod === 'Bank' && styles.transferMethodTextActive,
                  ]}
                >
                  Bank Transfer
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.transferMethodButton,
                  transferMethod === 'UPI' && styles.transferMethodButtonActiveGreen,
                ]}
                onPress={() => setTransferMethod('UPI')}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.transferMethodText,
                    transferMethod === 'UPI' && styles.transferMethodTextActive,
                  ]}
                >
                  UPI Transfer
                </Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.addBankButton} activeOpacity={0.8}>
              <Text style={styles.addBankText}>+ Add Bank</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.paymentCardsSection}>
            <TouchableOpacity
              style={[
                styles.paymentCard,
                coPaymentEnabled && styles.paymentCardActive,
              ]}
              activeOpacity={0.9}
            >
              <View style={styles.paymentCardContent}>
                <View>
                  <Text style={styles.paymentCardLabel}>Co.payment Cards</Text>
                  <Text style={styles.paymentCardSubLabel}>Primary Account</Text>
                  <Text style={styles.paymentCardNumber}>**** 1121</Text>
                </View>
              </View>
              <Switch
                value={coPaymentEnabled}
                onValueChange={setCoPaymentEnabled}
                trackColor={{ false: '#555', true: Colors.primary }}
                thumbColor={Colors.white}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.paymentCardDark}
              activeOpacity={0.9}
            >
              <View style={styles.paymentCardContent}>
                <View>
                  <Text style={styles.paymentCardLabelDark}>Smartpay Cards</Text>
                  <Text style={styles.paymentCardNumberDark}>**** 1121</Text>
                </View>
              </View>
              <Switch
                value={smartpayEnabled}
                onValueChange={setSmartpayEnabled}
                trackColor={{ false: '#555', true: Colors.primary }}
                thumbColor={Colors.white}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.amountSection}>
            <Text style={styles.amountLabel}>Amount</Text>
            <TextInput
              style={styles.amountInput}
              placeholder="Enter Amount"
              placeholderTextColor="#888"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
            />
          </View>

          <TouchableOpacity style={styles.withdrawButton} activeOpacity={0.9}>
            <Text style={styles.withdrawButtonText}>Withdraw</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </View>

      {/* Bottom White Section */}
      <View style={styles.bottomSection}>
        <View style={styles.historyHeader}>
          <Text style={styles.historyTitle}>Withdrawal History</Text>
        </View>
        <ScrollView
          style={styles.historyScrollView}
          contentContainerStyle={styles.historyContent}
          showsVerticalScrollIndicator={false}
        >
          {mockWithdrawals.map((item) => (
            <Card key={item.id} style={styles.withdrawalCard}>
              <View style={styles.withdrawalHeader}>
                <View style={styles.bankLogo}>
                  <Text style={styles.bankLogoText}>{item.bankName.charAt(0)}</Text>
                </View>
                <View style={styles.withdrawalInfo}>
                  <Text style={styles.withdrawalText}>Withdrawal to {item.bankName}</Text>
                  <Text style={styles.withdrawalDate}>{item.date}</Text>
                </View>
                <View style={styles.withdrawalRight}>
                  <Text style={styles.withdrawalAmount}>{item.amount} USD</Text>
                  <Text style={styles.withdrawalStatus}>{item.status}</Text>
                </View>
              </View>
            </Card>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default WithdrawScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topSection: {
    backgroundColor: '#1A1A1A',
    paddingBottom: Spacing.xl,
  },
  headerSection: {
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
    paddingHorizontal: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.xl,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
    color: Colors.white,
    flex: 1,
    textAlign: 'center',
  },
  headerRight: {
    width: 40,
  },
  transferMethodSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  transferMethodButtons: {
    flexDirection: 'row',
    flex: 1,
    gap: Spacing.sm,
  },
  transferMethodButton: {
    flex: 1,
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.full,
    backgroundColor: '#2A2A2A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  transferMethodButtonActive: {
    backgroundColor: '#2A2A2A',
  },
  transferMethodButtonActiveGreen: {
    backgroundColor: Colors.primary,
  },
  transferMethodText: {
    fontSize: FontSizes.sm,
    color: Colors.white,
    fontWeight: '500',
  },
  transferMethodTextActive: {
    color: Colors.white,
  },
  addBankButton: {
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBankText: {
    fontSize: FontSizes.sm,
    color: Colors.primary,
    fontWeight: '600',
  },
  paymentCardsSection: {
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  paymentCard: {
    backgroundColor: '#2A2A2A',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  paymentCardActive: {
    borderColor: Colors.primary,
  },
  paymentCardDark: {
    backgroundColor: '#1F1F1F',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  paymentCardContent: {
    flex: 1,
  },
  paymentCardLabel: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 4,
  },
  paymentCardSubLabel: {
    fontSize: FontSizes.xs,
    color: Colors.white,
    opacity: 0.7,
    marginBottom: 4,
  },
  paymentCardNumber: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.white,
    letterSpacing: 2,
  },
  paymentCardLabelDark: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 8,
  },
  paymentCardNumberDark: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.white,
    letterSpacing: 2,
  },
  amountSection: {
    marginBottom: Spacing.xl,
  },
  amountLabel: {
    fontSize: FontSizes.base,
    color: Colors.white,
    marginBottom: Spacing.sm,
    fontWeight: '500',
  },
  amountInput: {
    backgroundColor: '#2A2A2A',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: FontSizes.base,
    color: Colors.white,
    borderWidth: 1,
    borderColor: '#333',
  },
  withdrawButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    padding: Spacing.md + 4,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  withdrawButtonText: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.white,
  },
  bottomSection: {
    flex: 1,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
  },
  historyHeader: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  historyTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  historyScrollView: {
    flex: 1,
  },
  historyContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl * 2,
  },
  withdrawalCard: {
    marginBottom: Spacing.md,
    padding: Spacing.md,
  },
  withdrawalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bankLogo: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  bankLogoText: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.white,
  },
  withdrawalInfo: {
    flex: 1,
  },
  withdrawalText: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  withdrawalDate: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  withdrawalRight: {
    alignItems: 'flex-end',
  },
  withdrawalAmount: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  withdrawalStatus: {
    fontSize: FontSizes.xs,
    color: Colors.success,
    fontWeight: '500',
  },
});

