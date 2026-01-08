import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const EditStoreDetailsScreen: React.FC = () => {
  const [storeName, setStoreName] = useState<string>('Akhil General Store');
  const [category, setCategory] = useState<string>('Grocery');
  const [area, setArea] = useState<string>('Indiranagar');
  const [city, setCity] = useState<string>('Bengaluru');
  const [description, setDescription] = useState<string>(
    'Daily grocery and essentials store'
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <Text style={styles.title}>Edit Store Details</Text>
        <Text style={styles.subtitle}>
          Keep your store information up to date
        </Text>

        {/* Store Name */}
        <Text style={styles.label}>Store Name</Text>
        <TextInput
          style={styles.input}
          value={storeName}
          onChangeText={(text) => {
            console.log('STORE NAME INPUT:', text);
            setStoreName(text);
          }}
          placeholder="Enter store name"
          placeholderTextColor="#888"
        />

        {/* Category */}
        <Text style={styles.label}>Category</Text>
        <TextInput
          style={styles.input}
          value={category}
          onChangeText={(text) => {
            console.log('CATEGORY INPUT:', text);
            setCategory(text);
          }}
          placeholder="e.g. Grocery, Pharmacy"
          placeholderTextColor="#888"
        />

        {/* Area */}
        <Text style={styles.label}>Area / Locality</Text>
        <TextInput
          style={styles.input}
          value={area}
          onChangeText={(text) => {
            console.log('AREA INPUT:', text);
            setArea(text);
          }}
          placeholder="Enter area"
          placeholderTextColor="#888"
        />

        {/* City */}
        <Text style={styles.label}>City</Text>
        <TextInput
          style={styles.input}
          value={city}
          onChangeText={(text) => {
            console.log('CITY INPUT:', text);
            setCity(text);
          }}
          placeholder="Enter city"
          placeholderTextColor="#888"
        />

        {/* Description */}
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          onChangeText={(text) => {
            console.log('DESCRIPTION INPUT:', text);
            setDescription(text);
          }}
          placeholder="Short description of your store"
          placeholderTextColor="#888"
          multiline
        />

        {/* Save */}
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={() => console.log('SAVE STORE DETAILS')}
        >
          <Text style={styles.saveText}>Save Changes</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EditStoreDetailsScreen;

/* =========================
   STYLES
========================= */
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    padding: 16,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    color: '#aaa',
    fontSize: 13,
    marginBottom: 24,
  },
  label: {
    color: '#ccc',
    fontSize: 13,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#1c1c1c',
    borderRadius: 12,
    padding: 14,
    color: '#fff',
    marginBottom: 18,
    fontSize: 14,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  saveBtn: {
    backgroundColor: '#FFD600',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  saveText: {
    color: '#000',
    fontWeight: '600',
    fontSize: 15,
  },
});
