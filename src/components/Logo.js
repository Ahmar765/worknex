import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/theme';

export default function Logo({ size = 'medium' }) {
  const isSmall = size === 'small';
  return (
    <View style={[styles.container, isSmall && styles.containerSmall]}>
      <Text style={[styles.brand, isSmall && styles.brandSmall]}>WORKNEX</Text>
      <Text style={[styles.tagline, isSmall && styles.taglineSmall]}>
        Conectando necesidades con profesionales.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  containerSmall: {
    padding: 16,
  },
  brand: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 24,
    color: colors.logoNavy,
    letterSpacing: 1,
  },
  brandSmall: {
    fontSize: 18,
  },
  tagline: {
    fontFamily: 'Quicksand_500Medium',
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 4,
    fontStyle: 'italic',
  },
  taglineSmall: {
    fontSize: 10,
  },
});
