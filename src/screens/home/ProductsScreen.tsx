import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { setSelectedProduct, setFilter } from '../../store/slices/productSlice';
import { Product, ProductStatus } from '../../types';
import { Colors } from '../../constants/colors';
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';
import { Card, StatusBadge, Button } from '../../components';
import { formatCurrency } from '../../utils/format';

type ProductsNavProp = NativeStackNavigationProp<RootStackParamList, 'VendorHome'>;

const ProductsScreen: React.FC = () => {
  const navigation = useNavigation<ProductsNavProp>();
  const dispatch = useAppDispatch();
  const { products, filter } = useAppSelector((state) => state.products);

  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'Basmati Rice 5kg',
      description: 'Premium quality basmati rice',
      price: 650,
      stock: 12,
      status: 'ACTIVE',
      category: 'Grocery',
      images: [],
      sellerId: '1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Wheat Flour 1kg',
      description: 'Fresh wheat flour',
      price: 58,
      stock: 30,
      status: 'ACTIVE',
      category: 'Grocery',
      images: [],
      sellerId: '1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      name: 'Sunflower Oil 1L',
      description: 'Pure sunflower oil',
      price: 145,
      stock: 0,
      status: 'OUT_OF_STOCK',
      category: 'Grocery',
      images: [],
      sellerId: '1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '4',
      name: 'Sugar 1kg',
      description: 'Fine sugar',
      price: 42,
      stock: 18,
      status: 'ACTIVE',
      category: 'Grocery',
      images: [],
      sellerId: '1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  const displayProducts = products.length > 0 ? products : mockProducts;

  const filteredProducts = displayProducts.filter((product) => {
    if (filter === 'ALL') return true;
    if (filter === 'ACTIVE') return product.status === 'ACTIVE';
    if (filter === 'INACTIVE') return product.status === 'INACTIVE';
    if (filter === 'OUT_OF_STOCK') return product.status === 'OUT_OF_STOCK';
    return true;
  });

  const handleAddProduct = () => {
    navigation.navigate('AddEditProduct');
  };

  const handleEditProduct = (product: Product) => {
    dispatch(setSelectedProduct(product));
    navigation.navigate('AddEditProduct', { productId: product.id });
  };

  const handleViewProduct = (product: Product) => {
    dispatch(setSelectedProduct(product));
    navigation.navigate('ProductDetails');
  };

  const handleToggleStatus = (product: Product) => {
    const newStatus: ProductStatus = product.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    dispatch(setSelectedProduct({ ...product, status: newStatus }));
  };

  const renderProductItem = ({ item }: { item: Product }) => (
    <Card style={styles.productCard}>
      <TouchableOpacity onPress={() => handleViewProduct(item)}>
        <View style={styles.productHeader}>
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productPrice}>{formatCurrency(item.price)}</Text>
          </View>
          <StatusBadge status={item.status} size="small" />
        </View>

        <View style={styles.productMeta}>
          <Text
            style={[
              styles.stockText,
              item.stock === 0 && styles.outOfStockText,
            ]}
          >
            {item.stock === 0 ? 'Out of stock' : `Stock: ${item.stock}`}
          </Text>
        </View>

        <View style={styles.productActions}>
          <Button
            title="Edit"
            onPress={() => handleEditProduct(item)}
            variant="outline"
            size="small"
            style={styles.actionButton}
          />
          <Button
            title={item.status === 'ACTIVE' ? 'Disable' : 'Enable'}
            onPress={() => handleToggleStatus(item)}
            variant="outline"
            size="small"
            style={styles.actionButton}
          />
        </View>
      </TouchableOpacity>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Products</Text>
        <Button
          title="+ Add Product"
          onPress={handleAddProduct}
          variant="secondary"
          size="small"
        />
      </View>

      <View style={styles.filterContainer}>
        {(['ALL', 'ACTIVE', 'INACTIVE', 'OUT_OF_STOCK'] as const).map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterButton, filter === f && styles.filterButtonActive]}
            onPress={() => dispatch(setFilter(f))}
          >
            <Text
              style={[
                styles.filterText,
                filter === f && styles.filterTextActive,
              ]}
            >
              {f.replace('_', ' ')}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderProductItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No products found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default ProductsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
    color: Colors.text,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  filterButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.cardBackground,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterText: {
    fontSize: FontSizes.sm,
    color: Colors.text,
    fontWeight: '500',
  },
  filterTextActive: {
    color: Colors.white,
  },
  list: {
    padding: Spacing.md,
  },
  productCard: {
    marginBottom: Spacing.md,
    padding: Spacing.md,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  productPrice: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.primary,
  },
  productMeta: {
    marginBottom: Spacing.md,
  },
  stockText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  outOfStockText: {
    color: Colors.error,
    fontWeight: '600',
  },
  productActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Spacing.sm,
  },
  actionButton: {
    minWidth: 80,
  },
  emptyContainer: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
});
