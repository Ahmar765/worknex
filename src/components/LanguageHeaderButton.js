import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { setAppLanguage } from '../i18n/index.js';
import { colors } from '../constants/theme';

/**
 * Compact EN / ES toggle for navigation headers (full app language).
 */
export default function LanguageHeaderButton({ style }) {
  const { i18n } = useTranslation();
  const lang = i18n.language?.split('-')[0] === 'es' ? 'es' : 'en';

  return (
    <View style={[styles.row, style]}>
      <TouchableOpacity
        onPress={() => setAppLanguage('en')}
        style={[styles.chip, lang === 'en' && styles.chipActive]}
        accessibilityRole="button"
        accessibilityLabel="English"
        accessibilityState={{ selected: lang === 'en' }}
      >
        <Text style={[styles.txt, lang === 'en' && styles.txtActive]}>EN</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setAppLanguage('es')}
        style={[styles.chip, lang === 'es' && styles.chipActive]}
        accessibilityRole="button"
        accessibilityLabel="Español"
        accessibilityState={{ selected: lang === 'es' }}
      >
        <Text style={[styles.txt, lang === 'es' && styles.txtActive]}>ES</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
    gap: 6,
  },
  chip: {
    paddingVertical: 7,
    paddingHorizontal: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.greyBorder,
    backgroundColor: colors.white,
  },
  chipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  txt: {
    fontFamily: 'Quicksand_700Bold',
    fontSize: 12,
    color: colors.textMuted,
  },
  txtActive: {
    color: colors.white,
  },
});
