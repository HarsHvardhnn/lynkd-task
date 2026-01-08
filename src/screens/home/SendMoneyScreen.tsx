import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';

type SendMoneyNavProp = NativeStackNavigationProp<RootStackParamList, 'SendMoney'>;

const mockRecentContacts = [
  {
    id: '1',
    name: 'Navya',
    receiptId: '#ID281345',
    avatar: null,
  },
  {
    id: '2',
    name: 'Roger',
    receiptId: '#ID281345',
    avatar: null,
  },
  {
    id: '3',
    name: 'Corey',
    receiptId: '#ID281345',
    avatar: null,
  },
  {
    id: '4',
    name: 'Charlie',
    receiptId: '#ID281345',
    avatar: null,
  },
  {
    id: '5',
    name: 'Zaire',
    receiptId: '#ID281345',
    avatar: null,
  },
];

const SendMoneyScreen: React.FC = () => {
  const navigation = useNavigation<SendMoneyNavProp>();
  const [receiptId, setReceiptId] = useState('');
  const [amount, setAmount] = useState('');

  const handleContactPress = (contact: typeof mockRecentContacts[0]) => {
    setReceiptId(contact.receiptId);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A2E" />
      
      {/* Top Dark Section */}
      <View style={styles.topSection}>
        <SafeAreaView style={styles.headerSection} edges={['top']}>
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton} 
              onPress={() => navigation.goBack()}
              activeOpacity={0.7}
            >
              <Ionicons name="chevron-back" size={24} color={Colors.white} />
            </TouchableOpacity>
            <Text style={styles.title}>Send Money</Text>
            <View style={styles.headerRight} />
          </View>

          <View style={styles.inputSection}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Receipt ID</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Receipt ID"
                placeholderTextColor="#888"
                value={receiptId}
                onChangeText={setReceiptId}
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Amount</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Amount"
                placeholderTextColor="#888"
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
              />
            </View>
          </View>
        </SafeAreaView>
      </View>

      {/* Bottom Light Section */}
      <View style={styles.bottomSection}>
        <View style={styles.recentHeader}>
          <Text style={styles.recentTitle}>Recent</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.contactsContainer}
        >
          {mockRecentContacts.map((contact) => (
            <TouchableOpacity
              key={contact.id}
              style={styles.contactCard}
              onPress={() => handleContactPress(contact)}
              activeOpacity={0.7}
            >
              <View style={styles.contactAvatar}>
                {contact.avatar ? (
                  <Image source={{ uri: contact.avatar }} style={styles.avatarImage} />
                ) : (
                  <Text style={styles.avatarText}>
                    {contact.name.charAt(0).toUpperCase()}
                  </Text>
                )}
              </View>
              <Text style={styles.contactName}>{contact.name}</Text>
              <Text style={styles.contactId}>{contact.receiptId}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default SendMoneyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topSection: {
    backgroundColor: '#1A1A2E',
    paddingBottom: Spacing.xl * 2,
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
    marginBottom: Spacing.xl * 1.5,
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
  inputSection: {
    gap: Spacing.xl,
  },
  inputGroup: {
    gap: Spacing.sm,
  },
  inputLabel: {
    fontSize: FontSizes.base,
    color: Colors.white,
    fontWeight: '500',
    marginBottom: Spacing.xs,
  },
  input: {
    backgroundColor: '#2A2A3E',
    borderRadius: BorderRadius.md,
    padding: Spacing.md + 4,
    fontSize: FontSizes.base,
    color: Colors.white,
    borderWidth: 1,
    borderColor: '#333',
  },
  bottomSection: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingTop: Spacing.lg,
  },
  recentHeader: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  recentTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
    color: Colors.text,
  },
  contactsContainer: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
    gap: Spacing.md,
  },
  contactCard: {
    alignItems: 'center',
    marginRight: Spacing.md,
    minWidth: 100,
  },
  contactAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
    overflow: 'hidden',
  },
  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  avatarText: {
    fontSize: FontSizes.xxxl,
    fontWeight: 'bold',
    color: Colors.white,
  },
  contactName: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
    textAlign: 'center',
  },
  contactId: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});

