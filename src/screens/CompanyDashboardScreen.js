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
import { colors, scale, shadows } from '../constants/theme';
import useResponsiveStyles from '../hooks/useResponsiveStyles';

function createCompanyDashboardStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scroll: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
      alignItems: 'center',
      paddingBottom: scale(100),
    },
    scrollColumn: {
      width: '100%',
      maxWidth: columnMax,
      alignSelf: 'center',
      paddingHorizontal: pad,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: rs.lg,
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm + scale(4),
    },
    avatar: {
      width: scale(48),
      height: scale(48),
      borderRadius: scale(24),
      backgroundColor: colors.greyLight,
    },
    roleLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
      marginBottom: scale(2),
    },
    welcome: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
    },
    notifButton: {
      position: 'relative',
    },
    notifBadge: {
      position: 'absolute',
      top: scale(2),
      right: scale(2),
      width: scale(8),
      height: scale(8),
      borderRadius: scale(4),
      backgroundColor: colors.red,
    },
    statsRow: {
      flexDirection: 'row',
      gap: rs.sm + scale(4),
      marginBottom: rs.md,
    },
    statCard: {
      flex: 1,
      backgroundColor: colors.white,
      borderRadius: scale(12),
      padding: rs.md,
      minHeight: scale(104),
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.card,
    },
    statValue: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.hero,
      color: colors.textDark,
      marginBottom: scale(4),
    },
    statIconWrapper: {
      position: 'relative',
      marginBottom: scale(4),
    },
    statCheck: {
      position: 'absolute',
      bottom: scale(-4),
      right: scale(-4),
    },
    statLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
    },
    primaryAction: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: rs.sm,
      backgroundColor: colors.primary,
      borderRadius: scale(12),
      paddingVertical: rs.md,
      marginBottom: rs.xl,
    },
    primaryActionText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.white,
    },
    section: {
      marginBottom: rs.lg,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: rs.md,
    },
    sectionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
    },
    seeAll: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    servicesGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: rs.sm + scale(4),
      width: '100%',
      justifyContent: 'space-between',
    },
    serviceCard: {
      width: '48%',
      backgroundColor: colors.white,
      borderRadius: scale(12),
      padding: rs.md,
      minHeight: scale(116),
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.card,
    },
    serviceIcon: {
      marginBottom: rs.sm + scale(4),
    },
    serviceTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginBottom: scale(4),
    },
    serviceSubtitle: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
    },
    verifyCard: {
      backgroundColor: colors.logoNavy,
      borderRadius: scale(16),
      padding: scale(20),
    },
    verifyTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.white,
      marginBottom: rs.sm,
    },
    verifyDesc: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: 'rgba(255,255,255,0.8)',
    },
  });
}

export default function CompanyDashboardScreen() {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createCompanyDashboardStyles);

  const stats = useMemo(
    () => [
      { value: '12', label: t('companyDashboard.stat1') },
      { value: '8', label: t('companyDashboard.stat2') },
      { icon: 'shield-checkmark', label: t('companyDashboard.statVerified'), hasCheck: true },
    ],
    [t],
  );

  const services = useMemo(
    () => [
      { icon: 'briefcase', title: t('companyDashboard.svcMarketplace'), subtitle: t('companyDashboard.svcMarketplaceSub') },
      { icon: 'shield-checkmark', title: t('companyDashboard.svcInsurance'), subtitle: t('companyDashboard.svcInsuranceSub') },
      { icon: 'cash', title: t('companyDashboard.svcFinance'), subtitle: t('companyDashboard.svcFinanceSub') },
      { icon: 'business', title: t('companyDashboard.svcSupplies'), subtitle: t('companyDashboard.svcSuppliesSub') },
    ],
    [t],
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={styles.avatar} />
              <View>
                <Text style={styles.roleLabel}>{t('companyDashboard.role')}</Text>
                <Text style={styles.welcome}>{t('companyDashboard.welcome')}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.notifButton}>
              <Ionicons name="notifications" size={scale(24)} color={colors.textDark} />
              <View style={styles.notifBadge} />
            </TouchableOpacity>
          </View>

          <View style={styles.statsRow}>
            {stats.map((stat, i) => (
              <View key={i} style={styles.statCard}>
                {stat.icon ? (
                  <View style={styles.statIconWrapper}>
                    <Ionicons name={stat.icon} size={scale(24)} color={colors.primary} />
                    {stat.hasCheck && (
                      <Ionicons
                        name="checkmark-circle"
                        size={scale(16)}
                        color={colors.primary}
                        style={styles.statCheck}
                      />
                    )}
                  </View>
                ) : (
                  <Text style={styles.statValue}>{stat.value}</Text>
                )}
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.primaryAction}>
            <Ionicons name="add" size={scale(22)} color={colors.white} />
            <Text style={styles.primaryActionText}>{t('companyDashboard.newRequest')}</Text>
          </TouchableOpacity>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t('companyDashboard.services')}</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>{t('companyDashboard.seeAll')}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.servicesGrid}>
              {services.map((service, i) => (
                <TouchableOpacity key={i} style={styles.serviceCard}>
                  <View style={styles.serviceIcon}>
                    <Ionicons
                      name={service.icon}
                      size={scale(28)}
                      color={colors.primary}
                    />
                  </View>
                  <Text style={styles.serviceTitle}>{service.title}</Text>
                  <Text style={styles.serviceSubtitle}>{service.subtitle}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.verifyCard}>
            <Text style={styles.verifyTitle}>{t('companyDashboard.verifyTitle')}</Text>
            <Text style={styles.verifyDesc}>{t('companyDashboard.verifyDesc')}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
