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
import LanguageHeaderButton from '../components/LanguageHeaderButton';
import useResponsiveLayout from '../hooks/useResponsiveLayout';
import { colors, scale, shadows } from '../constants/theme';

function createProviderDashboardStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const columnMax = Math.min(layout.width - pad * 2, 600);
  const statWidth = layout.isTablet ? '23.5%' : '48%';
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.backgroundSoft,
    },
    scroll: { flex: 1 },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: pad,
      paddingTop: rs.sm,
      paddingBottom: scale(100),
      alignItems: 'center',
    },
    contentInner: {
      width: '100%',
      maxWidth: columnMax,
      alignSelf: 'center',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: rs.lg,
    },
    headerLeft: {
      flex: 1,
      marginRight: rs.sm,
    },
    headerRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      flexShrink: 0,
    },
    langInHeader: {
      marginRight: 0,
    },
    welcome: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.title,
      color: colors.textDark,
      marginBottom: scale(4),
    },
    roleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(8),
    },
    roleLabel: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textLight,
    },
    verifiedBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(4),
    },
    verifiedText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.green,
    },
    notifButton: { position: 'relative' },
    notifBadge: {
      position: 'absolute',
      top: 2,
      right: 2,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.red,
    },
    accountCard: {
      backgroundColor: colors.logoNavy,
      borderRadius: scale(16),
      padding: rs.lg,
      marginBottom: rs.lg,
      ...shadows.card,
    },
    accountCardTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.white,
      marginBottom: rs.sm,
    },
    accountCardDesc: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: 'rgba(255,255,255,0.8)',
      lineHeight: scale(20),
      marginBottom: rs.md,
    },
    accountCardLink: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primaryLight,
    },
    statsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: rs.lg,
      width: '100%',
      justifyContent: 'space-between',
    },
    statCard: {
      width: statWidth,
      backgroundColor: colors.white,
      borderRadius: scale(12),
      padding: rs.md,
      minHeight: scale(104),
      marginBottom: rs.md,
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
    statLabel: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: 2,
    },
    statSublabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
    },
    primaryAction: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: scale(8),
      backgroundColor: colors.primary,
      borderRadius: scale(12),
      paddingVertical: rs.md,
      marginBottom: rs.sm,
    },
    primaryActionText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.lg,
      color: colors.white,
    },
    primaryActionSubtext: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginBottom: rs.lg,
    },
    section: { marginBottom: rs.lg },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: rs.md,
    },
    sectionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
    },
    seeAll: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
    },
    activityCard: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: rs.md,
      gap: rs.md,
      backgroundColor: colors.white,
      borderRadius: scale(12),
      padding: rs.md,
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.card,
    },
    activityDot: {
      width: scale(8),
      height: scale(8),
      borderRadius: scale(4),
      backgroundColor: colors.primary,
      marginTop: scale(6),
    },
    activityContent: { flex: 1 },
    activityText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: 2,
    },
    activityTime: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
    },
  });
}

export default function ProviderDashboardScreen({ navigation }) {
  const { t } = useTranslation();
  const layout = useResponsiveLayout();
  const styles = useMemo(() => createProviderDashboardStyles(layout), [layout.width, layout.height]);
  const stackNav = navigation.getParent?.();

  const STATS = useMemo(
    () => [
      {
        id: 'proposals',
        value: '12',
        label: t('providerDashboard.stats.proposals'),
        sublabel: t('providerDashboard.stats.proposalsSub'),
      },
      {
        id: 'responses',
        value: '3',
        label: t('providerDashboard.stats.responses'),
        sublabel: t('providerDashboard.stats.responsesSub'),
      },
      {
        id: 'plan',
        value: 'Premium',
        label: t('providerDashboard.stats.plan'),
        sublabel: t('providerDashboard.stats.planSub'),
      },
      {
        id: 'active',
        value: '2',
        label: t('providerDashboard.stats.active'),
        sublabel: t('providerDashboard.stats.activeSub'),
      },
    ],
    [t],
  );

  const ACTIVITIES = useMemo(
    () => [
      { action: t('providerDashboard.activities.a1'), time: t('providerDashboard.activities.a1time') },
      { action: t('providerDashboard.activities.a2'), time: t('providerDashboard.activities.a2time') },
      { action: t('providerDashboard.activities.a3'), time: t('providerDashboard.activities.a3time') },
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
        <View style={styles.contentInner}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View>
              <Text style={styles.welcome}>{t('providerDashboard.welcome')}</Text>
              <View style={styles.roleRow}>
                <Text style={styles.roleLabel}>{t('providerDashboard.provider')}</Text>
                <View style={styles.verifiedBadge}>
                  <Ionicons name="checkmark-circle" size={scale(14)} color={colors.green} />
                  <Text style={styles.verifiedText}>{t('common.verifiedAccount')}</Text>
                </View>
              </View>
            </View>
          </View>
          <View style={styles.headerRight}>
            <LanguageHeaderButton style={styles.langInHeader} />
            <TouchableOpacity style={styles.notifButton}>
              <Ionicons name="notifications" size={scale(24)} color={colors.textDark} />
              <View style={styles.notifBadge} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Account Status */}
        <View style={styles.accountCard}>
          <Text style={styles.accountCardTitle}>{t('providerDashboard.accountTitle')}</Text>
          <Text style={styles.accountCardDesc}>{t('providerDashboard.accountDesc')}</Text>
          <TouchableOpacity>
            <Text style={styles.accountCardLink}>{t('common.viewDetails')}</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsGrid}>
          {STATS.map((stat, i) => (
            <TouchableOpacity
              key={i}
              style={styles.statCard}
              onPress={() => {
                if (stat.id === 'proposals') stackNav?.navigate('MyProposals');
              }}
              activeOpacity={0.7}
            >
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={styles.statSublabel}>{stat.sublabel}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.primaryAction}
          onPress={() => stackNav?.navigate('OpportunitiesFeed')}
        >
          <Ionicons name="compass" size={scale(20)} color={colors.white} />
          <Text style={styles.primaryActionText}>{t('providerDashboard.exploreOpportunities')}</Text>
        </TouchableOpacity>
        <Text style={styles.primaryActionSubtext}>{t('providerDashboard.exploreSub')}</Text>

        {/* Recent Activity */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('common.recentActivity')}</Text>
            <TouchableOpacity onPress={() => stackNav?.navigate('MyProposals')}>
              <Text style={styles.seeAll}>{t('common.seeAll')}</Text>
            </TouchableOpacity>
          </View>
          {ACTIVITIES.map((activity, i) => (
            <View key={i} style={styles.activityCard}>
              <View style={styles.activityDot} />
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>{activity.action}</Text>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
            </View>
          ))}
        </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
