import React, { useState, useEffect } from 'react';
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
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';
import { validateRequired } from '../../utils/validation';

type ED1NavProp = NativeStackNavigationProp<RootStackParamList, 'ED1'>;

const ED1Screen: React.FC = () => {
  const navigation = useNavigation<ED1NavProp>();
  const [ownerName, setOwnerName] = useState<string>('');
  const [businessName, setBusinessName] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  const [tags, setTags] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const newTags = category
      .split(',')
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);
    setTags(newTags);
  }, [category]);

  const handleContinue = () => {
    const newErrors: Record<string, string> = {};

    if (!validateRequired(ownerName)) {
      newErrors.ownerName = 'Owner name is required';
    }

    if (!validateRequired(businessName)) {
      newErrors.businessName = 'Business name is required';
    }

    if (!validateRequired(category)) {
      newErrors.category = 'Category is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    navigation.navigate('ED2');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Business Details</Text>
        <Text style={styles.subtitle}>Tell us a little about your business</Text>

        <Input
          label="Owner Name"
          value={ownerName}
          onChangeText={(text) => {
            const alphabeticText = text.replace(/[^a-zA-Z\s]/g, '');
            setOwnerName(alphabeticText);
            if (errors.ownerName) {
              setErrors({ ...errors, ownerName: '' });
            }
          }}
          placeholder="Enter owner name"
          error={errors.ownerName}
        />

        <Input
          label="Business Name"
          value={businessName}
          onChangeText={(text) => {
            const alphabeticText = text.replace(/[^a-zA-Z\s]/g, '');
            setBusinessName(alphabeticText);
            if (errors.businessName) {
              setErrors({ ...errors, businessName: '' });
            }
          }}
          placeholder="Enter business name"
          error={errors.businessName}
        />

        <Input
          label="Category"
          value={category}
          onChangeText={(text) => {
            setCategory(text);
            if (errors.category) {
              setErrors({ ...errors, category: '' });
            }
          }}
          placeholder="e.g. Grocery, Pharmacy"
          error={errors.category}
        />

        {tags.length > 0 && (
          <View style={styles.tagsContainer}>
            {tags.map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        )}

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

export default ED1Screen;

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
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  tag: {
    backgroundColor: Colors.secondary,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  tagText: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.text,
  },
  button: {
    marginTop: Spacing.md,
  },
});
