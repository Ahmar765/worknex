import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Logo from '../components/Logo';
import LanguageHeaderButton from '../components/LanguageHeaderButton';
import ScreenBackground from '../components/ScreenBackground';
import useResponsiveLayout from '../hooks/useResponsiveLayout';
import { colors, scale, shadows } from '../constants/theme';

function createStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const sidePad = scale(12);
  return StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: colors.gradientBottom,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
    },
    langInHeader: {
      marginRight: 0,
    },
    headerLogo: {
      justifyContent: 'center',
    },
    content: {
      flex: 1,
    },
    contentContainer: {
      paddingHorizontal: sidePad,
      paddingBottom: rs.lg,
      maxWidth: layout.isTablet ? layout.maxContentWidth + pad * 2 : undefined,
      alignSelf: 'center',
      width: '100%',
    },
    title: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: scale(26),
      color: colors.logoNavy,
      marginBottom: rs.sm,
      lineHeight: scale(32),
    },
    subtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textLight,
      marginBottom: rs.lg,
      lineHeight: scale(24),
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: scale(16),
      paddingVertical: rs.md,
      paddingHorizontal: rs.md,
      marginBottom: rs.md,
      borderWidth: 1,
      borderColor: 'rgba(0, 123, 255, 0.1)',
      borderLeftWidth: 4,
      ...shadows.card,
      width: '100%',
    },
    cardContent: {
      flexDirection: layout.isCompact ? 'column' : 'row',
      alignItems: layout.isCompact ? 'stretch' : 'flex-start',
      gap: layout.isCompact ? rs.md : 0,
    },
    iconWrapper: {
      width: scale(48),
      height: scale(48),
      borderRadius: scale(12),
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: layout.isCompact ? 0 : rs.md,
      alignSelf: layout.isCompact ? 'flex-start' : undefined,
    },
    cardText: {
      flex: 1,
    },
    cardTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginBottom: scale(6),
    },
    cardDescription: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      lineHeight: scale(18),
      marginBottom: scale(8),
    },
    selectLink: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(4),
    },
    selectLinkText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    radioOuter: {
      width: scale(24),
      height: scale(24),
      borderRadius: scale(12),
      borderWidth: 2,
      borderColor: colors.greyLight,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: layout.isCompact ? 'flex-end' : undefined,
    },
    radioInner: {
      width: scale(12),
      height: scale(12),
      borderRadius: scale(6),
      backgroundColor: 'transparent',
    },
    footer: {
      padding: rs.lg,
      alignItems: 'center',
      paddingHorizontal: pad,
    },
    footerText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textDark,
      textAlign: 'center',
    },
    loginLink: {
      fontFamily: 'Quicksand_600SemiBold',
      color: colors.primary,
    },
  });
}

export default function RoleSelectionScreen({ navigation }) {
  const { t } = useTranslation();
  const layout = useResponsiveLayout();
  const styles = useMemo(() => createStyles(layout), [layout.width, layout.height]);

  const OPTIONS = useMemo(
    () => [
      {
        id: 'request',
        icon: 'briefcase',
        iconColor: colors.primary,
        title: t('role.requestTitle'),
        description: t('role.requestDesc'),
      },
      {
        id: 'offer',
        icon: 'people',
        iconColor: '#9B59B6',
        title: t('role.offerTitle'),
        description: t('role.offerDesc'),
      },
    ],
    [t],
  );

  const handleSelectProfile = (optionId) => {
    navigation.navigate('RegistrationIdentity', { role: optionId });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenBackground>
        <View style={styles.header}>
          <View style={styles.headerLogo}>
            <Logo size="small" variant="spec" />
          </View>
          <LanguageHeaderButton style={styles.langInHeader} />
        </View>

        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>{t('role.title')}</Text>
          <Text style={styles.subtitle}>{t('role.subtitle')}</Text>

          {OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[styles.card, { borderLeftColor: option.iconColor }]}
              onPress={() => handleSelectProfile(option.id)}
              activeOpacity={0.85}
            >
              <View style={styles.cardContent}>
                <View style={[styles.iconWrapper, { backgroundColor: `${option.iconColor}20` }]}>
                  <Ionicons
                    name={option.icon}
                    size={scale(28)}
                    color={option.iconColor}
                  />
                </View>
                <View style={styles.cardText}>
                  <Text style={styles.cardTitle}>{option.title}</Text>
                  <Text style={styles.cardDescription}>{option.description}</Text>
                  <TouchableOpacity
                    style={styles.selectLink}
                    onPress={() => handleSelectProfile(option.id)}
                  >
                    <Text style={styles.selectLinkText}>{t('role.selectProfile')}</Text>
                    <Ionicons name="chevron-forward" size={scale(18)} color={colors.primary} />
                  </TouchableOpacity>
                </View>
                <View style={styles.radioOuter}>
                  <View style={styles.radioInner} />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {t('role.footerPrefix')}{' '}
            <Text
              style={styles.loginLink}
              onPress={() => navigation.navigate('Login')}
            >
              {t('role.footerLogin')}
            </Text>
          </Text>
        </View>
      </ScreenBackground>
    </SafeAreaView>
  );
}
