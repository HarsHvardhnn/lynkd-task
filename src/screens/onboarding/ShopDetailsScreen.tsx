import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { Input, Button } from '../../components';
import { Colors } from '../../constants/colors';
import { FontSizes, Spacing } from '../../constants/sizes';
import { validateRequired } from '../../utils/validation';

type ShopDetailsNavProp = NativeStackNavigationProp<RootStackParamList, 'ShopDetails'>;

const ShopDetailsScreen: React.FC = () => {
  const navigation = useNavigation<ShopDetailsNavProp>();
  const [shopName, setShopName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [area, setArea] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleContinue = () => {
    const newErrors: Record<string, string> = {};

    if (!validateRequired(shopName)) {
      newErrors.shopName = 'Shop name is required';
    }

    if (!validateRequired(area)) {
      newErrors.area = 'Area is required';
    }

    if (!validateRequired(city)) {
      newErrors.city = 'City is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    navigation.navigate('Availability');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Shop Details</Text>
        <Text style={styles.subtitle}>Tell customers about your shop</Text>

        <Input
          label="Shop Name"
          value={shopName}
          onChangeText={(text) => {
            setShopName(text);
            if (errors.shopName) {
              setErrors({ ...errors, shopName: '' });
            }
          }}
          placeholder="Enter shop name"
          error={errors.shopName}
        />

        <Input
          label="Description"
          value={description}
          onChangeText={(text) => {
            setDescription(text);
          }}
          placeholder="Short description of your shop"
          multiline
          numberOfLines={4}
        />

        <Input
          label="Area / Locality"
          value={area}
          onChangeText={(text) => {
            setArea(text);
            if (errors.area) {
              setErrors({ ...errors, area: '' });
            }
          }}
          placeholder="Area or locality"
          error={errors.area}
        />

        <Input
          label="City"
          value={city}
          onChangeText={(text) => {
            setCity(text);
            if (errors.city) {
              setErrors({ ...errors, city: '' });
            }
          }}
          placeholder="City"
          error={errors.city}
        />

        <Button
          title="Continue"
          onPress={handleContinue}
          variant="primary"
          size="large"
          style={styles.button}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ShopDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  title: {
    fontSize: FontSizes.xxl,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
  },
  button: {
    marginTop: Spacing.md,
  },
});
