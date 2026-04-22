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

function createStorageStyles(layout) {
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
      borderBottomWidth: 1,
      borderBottomColor: colors.greyBorder,
    },
    headerTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginLeft: rs.md,
    },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, alignItems: 'center', paddingBottom: scale(100) },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center' },
    planCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.lg,
      marginTop: rs.lg,
      marginBottom: rs.lg,
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    planLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.md,
      flex: 1,
    },
    planIcon: {
      width: scale(48),
      height: scale(48),
      borderRadius: scale(12),
      backgroundColor: colors.primaryLightBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    planLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginBottom: scale(2),
    },
    planName: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    viewPlansBtn: {
      paddingVertical: rs.sm,
      paddingHorizontal: rs.md,
      backgroundColor: colors.primary,
      borderRadius: scale(12),
    },
    viewPlansText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.white,
    },
    usageCard: {
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.xl,
      marginBottom: rs.xl,
      borderWidth: 1,
      borderColor: colors.greyBorder,
    },
    usagePercent: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: scale(36),
      color: colors.textDark,
      marginBottom: scale(4),
    },
    usageDetail: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
      marginBottom: rs.md,
    },
    progressTrack: {
      height: scale(8),
      backgroundColor: colors.greyBorder,
      borderRadius: scale(4),
      overflow: 'hidden',
      marginBottom: rs.sm,
    },
    progressFill: {
      height: '100%',
      backgroundColor: colors.primary,
    },
    progressLabels: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    progressLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
    },
    sectionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: rs.md,
    },
    breakdownCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.white,
      borderRadius: scale(12),
      padding: rs.lg,
      marginBottom: rs.sm,
      borderWidth: 1,
      borderColor: colors.greyBorder,
      gap: rs.md,
    },
    breakdownIcon: {
      width: scale(44),
      height: scale(44),
      borderRadius: scale(12),
      backgroundColor: colors.primaryLightBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    breakdownLabel: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textDark,
    },
    breakdownValue: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    tipCard: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: rs.md,
      marginTop: rs.xl,
      padding: rs.lg,
      backgroundColor: colors.primaryDark,
      borderRadius: scale(12),
    },
    tipText: {
      flex: 1,
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.white,
      lineHeight: scale(20),
    },
    footer: {
      padding: pad,
      paddingBottom: scale(32),
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: colors.greyBorder,
    },
    updateBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: rs.sm,
      paddingVertical: rs.md,
      backgroundColor: colors.primary,
      borderRadius: scale(12),
      minHeight: scale(52),
    },
    updateBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.white,
    },
  });
}

export default function StorageScreen({ navigation }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createStorageStyles);
  const BREAKDOWN = useMemo(
    () => [
      { label: t('storage.catLegal'), value: '300 MB', icon: 'person' },
      { label: t('storage.catBusiness'), value: '150 MB', icon: 'document-text' },
      { label: t('storage.catOther'), value: '50 MB', icon: 'receipt' },
    ],
    [t],
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('storage.title')}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <View style={styles.planCard}>
            <View style={styles.planLeft}>
              <View style={styles.planIcon}>
                <Ionicons name="cloud" size={scale(28)} color={colors.primary} />
              </View>
              <View>
                <Text style={styles.planLabel}>{t('storage.currentPlan')}</Text>
                <Text style={styles.planName}>{t('storage.planName')}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.viewPlansBtn}>
              <Text style={styles.viewPlansText}>{t('storage.viewPlans')}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.usageCard}>
            <Text style={styles.usagePercent}>25%</Text>
            <Text style={styles.usageDetail}>{t('storage.usageDetail')}</Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: '25%' }]} />
            </View>
            <View style={styles.progressLabels}>
              <Text style={styles.progressLabel}>0 GB</Text>
              <Text style={styles.progressLabel}>1 GB</Text>
              <Text style={styles.progressLabel}>2 GB</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>{t('storage.breakdownTitle')}</Text>
          {BREAKDOWN.map((item, i) => (
            <View key={i} style={styles.breakdownCard}>
              <View style={styles.breakdownIcon}>
                <Ionicons name={item.icon} size={scale(24)} color={colors.primary} />
              </View>
              <Text style={styles.breakdownLabel}>{item.label}</Text>
              <Text style={styles.breakdownValue}>{item.value}</Text>
            </View>
          ))}

          <View style={styles.tipCard}>
            <Ionicons name="bulb" size={scale(24)} color={colors.white} />
            <Text style={styles.tipText}>{t('storage.tip')}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.updateBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="rocket" size={scale(20)} color={colors.white} />
          <Text style={styles.updateBtnText}>{t('storage.upgrade')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
