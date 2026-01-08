import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Image,
  Alert,
  ActivityIndicator,
  Platform,
  ToastAndroid,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';

/* =========================
   TYPES
========================= */
type ProductForm = {
  name: string;
  price: string;
  stock: string;
  description: string;
  isActive: boolean;
  images: string[];
};

type RouteProps = RouteProp<RootStackParamList, 'AddEditProduct'>;

/* =========================
   MOCK DATA (EDIT MODE)
========================= */
const MOCK_PRODUCTS: Record<string, ProductForm> = {
  '1': {
    name: 'Basmati Rice 5kg',
    price: '650',
    stock: '12',
    description: 'Premium quality basmati rice',
    isActive: true,
    images: [],
  },
};

const AddEditProductScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const productId = route.params?.productId;

  const [form, setForm] = useState<ProductForm>({
    name: '',
    price: '',
    stock: '',
    description: '',
    isActive: true,
    images: [],
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  /* =========================
     PREFILL (EDIT)
  ========================= */
  useEffect(() => {
    if (productId && MOCK_PRODUCTS[productId]) {
      setForm(MOCK_PRODUCTS[productId]);
    }
  }, [productId]);

  const updateField = (
    key: keyof ProductForm,
    value: string | boolean | string[]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  /* =========================
     IMAGE PICKER
  ========================= */
  const pickImage = async () => {
    if (form.images.length >= 5) {
      Alert.alert('Limit reached', 'Max 5 images allowed');
      return;
    }

    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Permission required', 'Allow gallery access');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      updateField('images', [...form.images, result.assets[0].uri]);
    }
  };

  const removeImage = (uri: string) => {
    updateField(
      'images',
      form.images.filter((img) => img !== uri)
    );
  };

  /* =========================
     SAVE HANDLER
  ========================= */
  const onSave = async () => {
    if (!form.name || !form.price) {
      Alert.alert('Validation', 'Name and price are required');
      return;
    }

    setLoading(true);
    setSuccess(false);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      if (Platform.OS === 'android') {
        ToastAndroid.show(
          productId ? 'Product updated successfully' : 'Product added successfully',
          ToastAndroid.SHORT
        );
      }

      // Hide banner after 2 sec
      setTimeout(() => setSuccess(false), 2000);

      console.log(
        productId ? 'UPDATE PRODUCT' : 'CREATE PRODUCT',
        form
      );
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Success Banner (iOS + Android fallback) */}
      {success && (
        <View style={styles.successBanner}>
          <Text style={styles.successText}>
            {productId ? 'Product updated successfully' : 'Product added successfully'}
          </Text>
        </View>
      )}

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>
          {productId ? 'Edit Product' : 'Add Product'}
        </Text>
        <Text style={styles.subtitle}>
          Keep your product details accurate
        </Text>

        {/* Inputs */}
        <Text style={styles.label}>Product Name</Text>
        <TextInput
          style={styles.input}
          value={form.name}
          placeholder="Enter product name"
          placeholderTextColor="#888"
          onChangeText={(v) => updateField('name', v)}
        />

        <Text style={styles.label}>Price (₹)</Text>
        <TextInput
          style={styles.input}
          keyboardType="number-pad"
          value={form.price}
          placeholder="Enter price"
          placeholderTextColor="#888"
          onChangeText={(v) => updateField('price', v)}
        />

        <Text style={styles.label}>Stock</Text>
        <TextInput
          style={styles.input}
          keyboardType="number-pad"
          value={form.stock}
          placeholder="Enter stock"
          placeholderTextColor="#888"
          onChangeText={(v) => updateField('stock', v)}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          multiline
          value={form.description}
          placeholder="Description"
          placeholderTextColor="#888"
          onChangeText={(v) => updateField('description', v)}
        />

        {/* Images */}
        <Text style={styles.label}>
          Product Images ({form.images.length}/5)
        </Text>

        <ScrollView horizontal>
          {form.images.map((uri) => (
            <View key={uri} style={styles.imageWrapper}>
              <Image source={{ uri }} style={styles.image} />
              <TouchableOpacity
                style={styles.removeBtn}
                onPress={() => removeImage(uri)}
              >
                <Text style={styles.removeText}>✕</Text>
              </TouchableOpacity>
            </View>
          ))}

          <TouchableOpacity style={styles.imageBox} onPress={pickImage}>
            <Text style={styles.imagePlus}>＋</Text>
            <Text style={styles.imageText}>Add Image</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Active */}
        <View style={styles.switchRow}>
          <Text style={styles.label}>Product Active</Text>
          <Switch
            value={form.isActive}
            onValueChange={(v) => updateField('isActive', v)}
            trackColor={{ false: '#555', true: '#4CAF50' }}
            thumbColor="#fff"
          />
        </View>

        {/* Save */}
        <TouchableOpacity
          style={[styles.saveBtn, loading && styles.disabled]}
          onPress={onSave}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#000" />
          ) : (
            <Text style={styles.saveText}>
              {productId ? 'Update Product' : 'Save Product'}
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddEditProductScreen;

/* =========================
   STYLES
========================= */
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#000' },
  container: { padding: 16 },
  title: { color: '#fff', fontSize: 20, fontWeight: '600' },
  subtitle: { color: '#aaa', fontSize: 13, marginBottom: 24 },
  label: { color: '#ccc', fontSize: 13, marginBottom: 6 },
  input: {
    backgroundColor: '#1c1c1c',
    borderRadius: 12,
    padding: 14,
    color: '#fff',
    marginBottom: 18,
  },
  textArea: { height: 90, textAlignVertical: 'top' },
  imageBox: {
    width: 100,
    height: 100,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#FFD600',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  imagePlus: { fontSize: 26, color: '#FFD600' },
  imageText: { color: '#FFD600', fontSize: 11 },
  imageWrapper: { position: 'relative', marginRight: 12 },
  image: { width: 100, height: 100, borderRadius: 14 },
  removeBtn: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#ff5252',
    width: 22,
    height: 22,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 24,
  },
  saveBtn: {
    backgroundColor: '#FFD600',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  disabled: { opacity: 0.6 },
  saveText: { color: '#000', fontWeight: '600', fontSize: 15 },
  successBanner: {
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    alignItems: 'center',
  },
  successText: {
    color: '#fff',
    fontWeight: '600',
  },
});
