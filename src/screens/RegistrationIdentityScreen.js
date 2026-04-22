import React, { useState, useMemo } from 'react';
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
import ActionButton from '../components/ActionButton';
import LanguageHeaderButton from '../components/LanguageHeaderButton';
import ScreenBackground from '../components/ScreenBackground';
import useResponsiveLayout from '../hooks/useResponsiveLayout';
import { colors, scale, shadows } from '../constants/theme';

function createStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  return StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: colors.gradientBottom,
    },
    header: {
      paddingHorizontal: pad,
      paddingVertical: rs.md,
      backgroundColor: colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(0, 123, 255, 0.08)',
      ...shadows.header,
    },
    headerTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(8),
    },
    backBtn: {
      padding: scale(4),
      marginLeft: -scale(4),
    },
    headerTitle: {
      flex: 1,
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.logoNavy,
    },
    langInHeader: {
      marginRight: 0,
    },
    progressDots: {
      flexDirection: 'row',
      gap: scale(8),
      marginTop: scale(12),
    },
    progressDot: {
      width: scale(8),
      height: scale(8),
      borderRadius: scale(4),
      backgroundColor: colors.greyLight,
    },
    progressDotActive: {
      width: scale(28),
      backgroundColor: colors.primary,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.45,
      shadowRadius: 6,
      elevation: 3,
    },
    content: {
      flex: 1,
    },
    contentContainer: {
      paddingHorizontal: pad,
      paddingTop: rs.xl,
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
    },
    subtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textLight,
      marginBottom: rs.xl,
      lineHeight: scale(24),
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: scale(18),
      padding: rs.lg,
      marginBottom: rs.md,
      borderWidth: 2,
      borderColor: colors.greyBorder,
      ...shadows.card,
      maxWidth: layout.maxContentWidth,
      alignSelf: 'center',
      width: '100%',
    },
    cardSelected: {
      borderColor: colors.primary,
      backgroundColor: colors.primaryLightBg,
      ...shadows.cardHover,
    },
    cardContent: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    iconWrapper: {
      width: scale(56),
      height: scale(56),
      borderRadius: scale(12),
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: rs.md,
    },
    cardText: {
      flex: 1,
    },
    cardTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginBottom: scale(8),
    },
    cardDescription: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      lineHeight: scale(20),
    },
    checkCircle: {
      width: scale(24),
      height: scale(24),
      borderRadius: scale(12),
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioOuter: {
      width: scale(24),
      height: scale(24),
      borderRadius: scale(12),
      borderWidth: 2,
      borderColor: colors.greyLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioInner: {
      width: scale(12),
      height: scale(12),
      borderRadius: scale(6),
      backgroundColor: 'transparent',
    },
    footer: {
      padding: rs.lg,
      paddingBottom: scale(32),
      paddingHorizontal: pad,
    },
    button: {
      width: '100%',
      maxWidth: layout.maxContentWidth,
      alignSelf: 'center',
    },
  });
}

export default function RegistrationIdentityScreen({ navigation, route }) {
  const { t } = useTranslation();
  const layout = useResponsiveLayout();
  const styles = useMemo(() => createStyles(layout), [layout.width, layout.height]);

  const IDENTITY_OPTIONS = useMemo(
    () => [
      {
        id: 'natural',
        icon: 'person',
        iconColor: colors.primary,
        title: t('registration.naturalTitle'),
        description: t('registration.naturalDesc'),
      },
      {
        id: 'company',
        icon: 'business',
        iconColor: colors.textMuted,
        title: t('registration.companyTitle'),
        description: t('registration.companyDesc'),
      },
    ],
    [t],
  );
  const [selectedId, setSelectedId] = useState('natural');
  const role = route?.params?.role || 'request';

  const handleContinue = () => {
    if (selectedId === 'natural') {
      navigation.replace('NaturalPersonVerification', { role, selectedId });
    } else {
      navigation.replace('CompanyVerification', { role, selectedId });
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenBackground>
        <View style={styles.header}>
          <View style={styles.headerTopRow}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
            </TouchableOpacity>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {t('registration.headerTitle')}
            </Text>
            <LanguageHeaderButton style={styles.langInHeader} />
          </View>
          <View style={styles.progressDots}>
            {[1, 2, 3].map((i) => (
              <View
                key={i}
                style={[styles.progressDot, i === 1 && styles.progressDotActive]}
              />
            ))}
          </View>
        </View>

        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>{t('registration.identityTitle')}</Text>
          <Text style={styles.subtitle}>{t('registration.identitySubtitle')}</Text>

          {IDENTITY_OPTIONS.map((option) => {
            const isSelected = selectedId === option.id;
            return (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.card,
                  isSelected && styles.cardSelected,
                ]}
                onPress={() => setSelectedId(option.id)}
                activeOpacity={0.8}
              >
                <View style={styles.cardContent}>
                  <View
                    style={[
                      styles.iconWrapper,
                      { backgroundColor: isSelected ? `${colors.primary}20` : `${colors.textMuted}20` },
                    ]}
                  >
                    <Ionicons
                      name={option.icon}
                      size={scale(32)}
                      color={isSelected ? colors.primary : colors.textMuted}
                    />
                  </View>
                  <View style={styles.cardText}>
                    <Text style={styles.cardTitle}>{option.title}</Text>
                    <Text style={styles.cardDescription}>{option.description}</Text>
                  </View>
                  {isSelected ? (
                    <View style={styles.checkCircle}>
                      <Ionicons name="checkmark" size={scale(16)} color={colors.white} />
                    </View>
                  ) : (
                    <View style={styles.radioOuter}>
                      <View style={styles.radioInner} />
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.footer}>
          <ActionButton
            title={t('registration.continue')}
            onPress={handleContinue}
            style={styles.button}
          />
        </View>
      </ScreenBackground>
    </SafeAreaView>
  );
}
