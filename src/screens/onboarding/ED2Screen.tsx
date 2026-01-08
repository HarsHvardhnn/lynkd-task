import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';

type ED2NavProp = NativeStackNavigationProp<RootStackParamList, 'ED2'>;

const ED2Screen: React.FC = () => {
  const navigation = useNavigation<ED2NavProp>();
  const [gstNumber, setGstNumber] = useState<string>('');
  const [addressLine1, setAddressLine1] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [pincode, setPincode] = useState<string>('');
  console.log('ED2 Screen');

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Additional Details</Text>
        <Text style={styles.subtitle}>
          Help us complete your business profile
        </Text>

        {/* GST / Registration */}
        <Text style={styles.label}>GST / Registration Number (optional)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter GST or registration number"
          placeholderTextColor="#888"
          value={gstNumber}
          onChangeText={(text) => {
            console.log('GST INPUT:', text);
            setGstNumber(text);
          }}
        />

        {/* Address */}
        <Text style={styles.label}>Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Address line"
          placeholderTextColor="#888"
          value={addressLine1}
          onChangeText={(text) => {
            console.log('ADDRESS INPUT:', text);
            setAddressLine1(text);
          }}
        />

        {/* City */}
        <Text style={styles.label}>City</Text>
        <TextInput
          style={styles.input}
          placeholder="City"
          placeholderTextColor="#888"
          value={city}
          onChangeText={(text) => {
            console.log('CITY INPUT:', text);
            setCity(text);
          }}
        />

        {/* Pincode */}
        <Text style={styles.label}>Pincode</Text>
        <TextInput
          style={styles.input}
          placeholder="Pincode"
          placeholderTextColor="#888"
          keyboardType="number-pad"
          value={pincode}
          onChangeText={(text) => {
            console.log('PINCODE INPUT:', text);
            setPincode(text);
          }}
        />

        {/* Continue */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('ShopDetails')}    
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ED2Screen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    color: '#aaa',
    marginBottom: 32,
    fontSize: 14,
  },
  label: {
    color: '#ccc',
    marginBottom: 6,
    fontSize: 13,
  },
  input: {
    backgroundColor: '#1c1c1c',
    borderRadius: 12,
    padding: 16,
    color: '#fff',
    marginBottom: 20,
    fontSize: 15,
  },
  button: {
    backgroundColor: '#FFD600',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
