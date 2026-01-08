import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { Ionicons } from '@expo/vector-icons';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { deleteProduct } from '../../store/slices/productSlice';
import { Colors } from '../../constants/colors';
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';
import { Card, Button } from '../../components';
import { formatCurrency } from '../../utils/format';

type ProductDetailsNavProp = NativeStackNavigationProp<RootStackParamList, 'ProductDetails'>;

const ProductDetailsScreen: React.FC = () => {
  const navigation = useNavigation<ProductDetailsNavProp>();
  const dispatch = useAppDispatch();
  const { selectedProduct } = useAppSelector((state) => state.products);

  const product = selectedProduct || {
    id: '1',
    name: 'Aashirvaad Superior MP Atta',
    description: 'Cystone Tablet supports urinary tract health and wellness. The ingredients of Cystone Tablet have diuretic, pH-normalizing, antimicrobial, anti-adherent, anti-inflammatory, spasmolytic, antioxidant, and tonic properties.',
    price: 300,
    stock: 10,
    status: 'ACTIVE' as const,
    category: 'Grocery',
    images: [],
    sellerId: '1',
    nutritionalFacts: 'Cystone Tablet is not known to have any significant adverse reaction or serious adverse event if taken as per the prescribed dosage.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const handleEdit = () => {
    navigation.navigate('AddEditProduct', { productId: product.id });
  };

  const handleDelete = () => {
    dispatch(deleteProduct(product.id));
    navigation.goBack();
  };

  const handleUploadToStore = () => {
    console.log('Upload to store');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Product Details</Text>
        <TouchableOpacity onPress={handleEdit}>
          <Ionicons name="create-outline" size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.imageContainer}>
          <View style={styles.imagePlaceholder}>
            <Ionicons name="image-outline" size={64} color={Colors.textLight} />
          </View>
          <View style={styles.imageIndicators}>
            <View style={[styles.indicator, styles.indicatorActive]} />
            <View style={styles.indicator} />
            <View style={styles.indicator} />
            <View style={styles.indicator} />
          </View>
        </View>

        <Card style={styles.detailCard}>
          <Text style={styles.detailLabel}>Product Name</Text>
          <Text style={styles.detailValue}>{product.name}</Text>
        </Card>

        <Card style={styles.detailCard}>
          <Text style={styles.detailLabel}>Pricing</Text>
          <Text style={styles.detailValue}>{formatCurrency(product.price)}</Text>
        </Card>

        <Card style={styles.detailCard}>
          <Text style={styles.detailLabel}>Seller Details</Text>
          <Text style={styles.detailValue}>Super Market</Text>
        </Card>

        <Card style={styles.detailCard}>
          <Text style={styles.detailLabel}>Description</Text>
          <Text style={styles.detailValue}>{product.description}</Text>
        </Card>

        <Card style={styles.detailCard}>
          <Text style={styles.detailLabel}>Nutritional facts</Text>
          <Text style={styles.detailValue}>{product.nutritionalFacts || 'N/A'}</Text>
        </Card>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Upload on Store"
          onPress={handleUploadToStore}
          variant="primary"
          size="large"
          style={styles.footerButton}
        />
        <Button
          title="Delete Product"
          onPress={handleDelete}
          variant="danger"
          size="large"
          style={styles.footerButton}
        />
      </View>
    </SafeAreaView>
  );
};

export default ProductDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
  },
  imageContainer: {
    marginBottom: Spacing.lg,
  },
  imagePlaceholder: {
    width: '100%',
    height: 300,
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  imageIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.xs,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
  },
  indicatorActive: {
    backgroundColor: Colors.primary,
  },
  detailCard: {
    marginBottom: Spacing.md,
    padding: Spacing.md,
  },
  detailLabel: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  detailValue: {
    fontSize: FontSizes.base,
    color: Colors.text,
    lineHeight: 22,
  },
  footer: {
    flexDirection: 'row',
    padding: Spacing.md,
    gap: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.background,
  },
  footerButton: {
    flex: 1,
  },
});


