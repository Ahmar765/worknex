import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, rspacing, rfonts, scale } from '../constants/theme';

const variants = {
  primary: {
    backgroundColor: colors.primary,
    textColor: colors.white,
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
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: variantStyle.backgroundColor,
          borderWidth: variantStyle.borderWidth || 0,
          borderColor: variantStyle.borderColor,
        },
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, { color: variantStyle.textColor }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: rspacing.md,
    paddingHorizontal: rspacing.xl,
    borderRadius: scale(12),
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: scale(52),
  },
  text: {
    fontFamily: 'Quicksand_600SemiBold',
    fontSize: rfonts.lg,
  },
});
