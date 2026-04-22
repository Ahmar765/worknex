import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, scale } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

const FEATURE_CONFIG = [
  { icon: 'document-text-outline', titleKey: 'f1Title', textKey: 'f1Text' },
  { icon: 'headset-outline', titleKey: 'f2Title', textKey: 'f2Text' },
  { icon: 'card-outline', titleKey: 'f3Title', textKey: 'f3Text' },
];

function createMessageSecurityStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
      backgroundColor: colors.white,
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: scale(2) },
      shadowOpacity: 0.06,
      shadowRadius: scale(4),
      elevation: 2,
    },
    backBtn: { padding: scale(4) },
    headerTitle: {
      flex: 1,
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      textAlign: 'center',
    },
    headerSpacer: { width: scale(32) },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, alignItems: 'center', paddingBottom: scale(100) },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center', paddingHorizontal: pad },
    heroIcon: {
      alignItems: 'center',
      marginTop: scale(40),
      marginBottom: rs.lg,
    },
    heroCircle: {
      width: scale(160),
      height: scale(160),
      borderRadius: scale(80),
      backgroundColor: colors.logoCardBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    shieldWrap: {
      position: 'relative',
      alignItems: 'center',
      justifyContent: 'center',
    },
    bubbleIcon: {
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
    },
    bubbleIconLarge: {
      width: scale(72),
      height: scale(72),
    },
    lockIcon: {
      position: 'absolute',
      bottom: scale(-2),
      right: scale(-4),
      width: scale(32),
      height: scale(32),
      borderRadius: scale(16),
      backgroundColor: colors.white,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: scale(2),
      borderColor: colors.green,
    },
    mainTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.hero,
      color: colors.textDark,
      textAlign: 'center',
      marginBottom: rs.sm + scale(4),
      lineHeight: scale(32),
    },
    mainDesc: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.lg,
      color: colors.textLight,
      textAlign: 'center',
      lineHeight: scale(24),
      marginBottom: rs.xl,
    },
    featureCard: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.lg,
      marginBottom: rs.md,
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: scale(2) },
      shadowOpacity: 0.08,
      shadowRadius: scale(8),
      elevation: 3,
    },
    featureIconWrap: {
      width: scale(56),
      height: scale(56),
      borderRadius: scale(28),
      backgroundColor: colors.primaryLightBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: rs.md,
    },
    featureContent: { flex: 1 },
    featureTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginBottom: rs.sm,
    },
    featureText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      lineHeight: scale(22),
    },
    footer: {
      padding: rs.lg,
      paddingBottom: scale(32),
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
    },
    primaryBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: scale(10),
      paddingVertical: rs.md,
      backgroundColor: colors.primary,
      borderRadius: scale(12),
    },
    primaryBtnText: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.white,
    },
  });
}

export default function MessageSecurityScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createMessageSecurityStyles);

  const features = useMemo(
    () =>
      FEATURE_CONFIG.map((f) => ({
        icon: f.icon,
        title: t(`messageSecurity.${f.titleKey}`),
        text: t(`messageSecurity.${f.textKey}`),
      })),
    [t],
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('messageSecurity.title')}</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <View style={styles.heroIcon}>
            <View style={styles.heroCircle}>
              <View style={styles.shieldWrap}>
                <Ionicons name="shield-checkmark" size={scale(72)} color={colors.primary} />
                <View style={[styles.bubbleIcon, styles.bubbleIconLarge]}>
                  <Ionicons name="chatbubble" size={scale(32)} color={colors.white} />
                </View>
                <View style={styles.lockIcon}>
                  <Ionicons name="lock-closed" size={scale(18)} color={colors.green} />
                </View>
              </View>
            </View>
          </View>

          <Text style={styles.mainTitle}>{t('messageSecurity.mainTitle')}</Text>
          <Text style={styles.mainDesc}>{t('messageSecurity.mainDesc')}</Text>

          {features.map((f, i) => (
            <View key={i} style={styles.featureCard}>
              <View style={styles.featureIconWrap}>
                <Ionicons name={f.icon} size={scale(28)} color={colors.primary} />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>{f.title}</Text>
                <Text style={styles.featureText}>{f.text}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.primaryBtnText}>{t('messageSecurity.continue')}</Text>
          <Ionicons name="arrow-forward" size={scale(20)} color={colors.white} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
