import React from 'react';
import { View, StyleSheet } from 'react-native';

interface StripeOverlayProps {
  color?: string;
}

export const StripeOverlay: React.FC<StripeOverlayProps> = ({ color = 'rgba(255, 255, 255, 0.5)' }) => {
  return (
    <View style={stripeStyles.container}>
      {Array.from({ length: 15 }).map((_, index) => {
        const offset = index * 15;
        return (
          <View
            key={index}
            style={[
              stripeStyles.stripe,
              {
                top: -150 + offset,
                left: -150 + offset,
                backgroundColor: color,
              },
            ]}
          />
        );
      })}
    </View>
  );
};

const stripeStyles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  stripe: {
    position: 'absolute',
    width: 1000,
    height: 4,
    transform: [{ rotate: '45deg' }],
    borderRadius: 2,
  },
});

