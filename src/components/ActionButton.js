import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, rspacing, rfonts, scale, shadows } from '../constants/theme';

const variants = {
  primary: {
    backgroundColor: colors.primary,
    textColor: colors.white,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  secondary: {
    backgroundColor: colors.white,
    textColor: colors.textDark,
  },
  outline: {
    backgroundColor: 'transparent',
    textColor: colors.white,
    borderWidth: 1,
    borderColor: colors.textDark,
  },
  danger: {
    backgroundColor: colors.red,
    textColor: colors.white,
  },
};

export default function ActionButton({
  title,
  onPress,
  variant = 'primary',
  style,
}) {
  const variantStyle = variants[variant] || variants.primary;
  const isPrimary = variant === 'primary';
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: variantStyle.backgroundColor,
          borderWidth: variantStyle.borderWidth || 0,
          borderColor: variantStyle.borderColor,
        },
        isPrimary && shadows.button,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Text style={[styles.text, { color: variantStyle.textColor }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: scale(12),
    paddingHorizontal: rspacing.xl,
    borderRadius: scale(14),
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: scale(48),
  },
  text: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
    letterSpacing: 0.2,
  },
});
