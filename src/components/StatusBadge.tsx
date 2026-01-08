import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';
import { FontSizes, BorderRadius, Spacing } from '../constants/sizes';
import { OrderStatus, ProductStatus } from '../types';

interface StatusBadgeProps {
  status: OrderStatus | ProductStatus;
  size?: 'small' | 'medium';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'medium' }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'DELIVERED':
      case 'ACTIVE':
        return Colors.success;
      case 'PENDING':
      case 'NEW':
        return Colors.pending;
      case 'CANCELLED':
      case 'INACTIVE':
        return Colors.error;
      case 'ACCEPTED':
      case 'SCHEDULED':
        return Colors.info;
      case 'OUT_OF_STOCK':
        return Colors.warning;
      default:
        return Colors.textSecondary;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'NEW':
        return 'New';
      case 'ACCEPTED':
        return 'Accepted';
      case 'SCHEDULED':
        return 'Scheduled';
      case 'DELIVERED':
        return 'Delivered';
      case 'CANCELLED':
        return 'Cancelled';
      case 'PENDING':
        return 'Pending';
      case 'ACTIVE':
        return 'Active';
      case 'INACTIVE':
        return 'Inactive';
      case 'OUT_OF_STOCK':
        return 'Out of Stock';
      default:
        return status;
    }
  };

  return (
    <View style={[styles.badge, { backgroundColor: getStatusColor() }, styles[size]]}>
      <Text style={[styles.text, styles[`${size}Text`]]}>{getStatusText()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    alignSelf: 'flex-start',
  },
  small: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
  },
  medium: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  text: {
    color: Colors.white,
    fontWeight: '600',
  },
  smallText: {
    fontSize: FontSizes.xs,
  },
  mediumText: {
    fontSize: FontSizes.sm,
  },
});


