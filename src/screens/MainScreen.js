import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import Logo from '../components/Logo';
import { colors } from '../constants/theme';
import { setAppLanguage } from '../i18n/index.js';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 480);
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: pad,
      paddingVertical: rs.xl,
      maxWidth: columnMax,
      alignSelf: 'center',
      width: '100%',
    },
    welcome: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.hero,
      color: colors.textDark,
      marginTop: rs.lg,
      textAlign: 'center',
    },
    subtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textLight,
      marginTop: rs.sm,
      textAlign: 'center',
    },
    langLabel: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
      marginTop: rs.xl,
      marginBottom: rs.sm,
    },
    langRow: {
      flexDirection: 'row',
      gap: rs.md,
      flexWrap: 'wrap',
      justifyContent: 'center',
    },
    langBtn: {
      paddingVertical: rs.sm,
      paddingHorizontal: rs.md,
      borderRadius: rs.sm,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      backgroundColor: colors.white,
    },
    langBtnActive: {
      borderColor: colors.primary,
      backgroundColor: colors.primaryLightBg,
    },
    langBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    langBtnTextActive: {
      color: colors.primaryDark,
    },
  });
}

export default function MainScreen() {
  const { t, i18n } = useTranslation();
  const { styles } = useResponsiveStyles(createStyles);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Logo size="medium" />
        <Text style={styles.welcome}>{t('main.welcome')}</Text>
        <Text style={styles.subtitle}>{t('main.subtitle')}</Text>

        <Text style={styles.langLabel}>{t('main.language')}</Text>
        <View style={styles.langRow}>
          <TouchableOpacity
            style={[styles.langBtn, i18n.language === 'en' && styles.langBtnActive]}
            onPress={() => setAppLanguage('en')}
            accessibilityRole="button"
            accessibilityState={{ selected: i18n.language === 'en' }}
          >
            <Text style={[styles.langBtnText, i18n.language === 'en' && styles.langBtnTextActive]}>
              {t('main.english')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.langBtn, i18n.language === 'es' && styles.langBtnActive]}
            onPress={() => setAppLanguage('es')}
            accessibilityRole="button"
            accessibilityState={{ selected: i18n.language === 'es' }}
          >
            <Text style={[styles.langBtnText, i18n.language === 'es' && styles.langBtnTextActive]}>
              {t('main.spanish')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
