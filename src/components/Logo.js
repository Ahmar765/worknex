import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { scale } from '../constants/theme';

const IMG_MARKETING = require('../../assets/worknex-6.png');
const IMG_SPEC = require('../../assets/worknex-5.png');

/**
 * WORKNEX logo: `variant="spec"` uses worknex-5. Use on light surfaces so the mark reads clearly.
 */
const LOGO_BOX = {
  small: { width: scale(168), height: scale(40) },
  medium: { width: scale(220), height: scale(52) },
  large: { width: scale(286), height: scale(84) },
};

export default function Logo({ size = 'medium', variant = 'marketing' }) {
  const isSmall = size === 'small';
  const isLarge = size === 'large';
  const source = variant === 'spec' ? IMG_SPEC : IMG_MARKETING;
  const box = isLarge ? LOGO_BOX.large : isSmall ? LOGO_BOX.small : LOGO_BOX.medium;

  return (
    <View
      style={[styles.container, isSmall && styles.containerSmall, isLarge && styles.containerLarge]}
      accessibilityRole="image"
      accessibilityLabel="WORKNEX"
    >
      <Image source={source} style={[styles.image, box]} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: scale(8),
  },
  containerSmall: {
    paddingVertical: scale(4),
  },
  containerLarge: {
    paddingVertical: scale(12),
  },
  image: {
    alignSelf: 'center',
  },
});
