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

function createClientDashboardStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  /** Capped column — centers reliably on web/wide screens (ScrollView + alignSelf is flaky). */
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
      marginBottom: 2,
    },
    company: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textLight,
      marginBottom: scale(4),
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
      backgroundColor: colors.white,
      borderRadius: scale(16),
      padding: rs.lg,
      marginBottom: rs.lg,
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.card,
    },
    accountCardIcons: {
      flexDirection: 'row',
      gap: scale(8),
      marginBottom: scale(12),
    },
    accountCardTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginBottom: rs.sm,
    },
    accountCardDesc: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      lineHeight: scale(20),
      marginBottom: rs.md,
    },
    accountCardLink: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.primary,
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
    statSublabel2: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
      marginTop: 2,
    },
    primaryAction: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: rs.sm,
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
    activityUser: {
      fontFamily: 'Quicksand_600SemiBold',
    },
    activityProject: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
    },
    activityTime: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.xs,
      color: colors.textMuted,
      marginTop: 2,
    },
  });
}

export default function ClientDashboardScreen({ navigation }) {
  const { t } = useTranslation();
  const layout = useResponsiveLayout();
  const styles = useMemo(() => createClientDashboardStyles(layout), [layout.width, layout.height]);
  const STATS = useMemo(
    () => [
      { value: '3', label: t('clientDashboard.stats.requests'), sublabel: t('clientDashboard.stats.requestsSub') },
      {
        value: '12',
        label: t('clientDashboard.stats.proposals'),
        sublabel: t('clientDashboard.stats.proposalsSub'),
        sublabel2: t('clientDashboard.stats.proposalsSub2'),
      },
      { value: '8', label: t('clientDashboard.stats.documents'), sublabel: t('clientDashboard.stats.documentsSub') },
      {
        value: '5',
        label: t('clientDashboard.stats.activeServices'),
        sublabel: t('clientDashboard.stats.activeServicesSub'),
      },
    ],
    [t],
  );

  const ACTIVITIES = useMemo(
    () => [
      {
        user: 'Juan P.',
        action: t('clientDashboard.activities.a1action'),
        project: t('clientDashboard.activities.a1project'),
        time: t('clientDashboard.activities.a1time'),
      },
      {
        action: t('clientDashboard.activities.a2action'),
        project: t('clientDashboard.activities.a2project'),
        type: 'action',
      },
      {
        user: t('clientDashboard.activities.a3user'),
        action: t('clientDashboard.activities.a3action'),
        project: t('clientDashboard.activities.a3project'),
        time: t('clientDashboard.activities.a3time'),
      },
      {
        user: null,
        action: t('clientDashboard.activities.a4action'),
        project: t('clientDashboard.activities.a4project'),
        time: t('clientDashboard.activities.a4time'),
        type: 'completed',
      },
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
              <Text style={styles.welcome}>{t('clientDashboard.welcome')}</Text>
              <Text style={styles.company}>{t('clientDashboard.company')}</Text>
              <View style={styles.verifiedBadge}>
                <Ionicons name="checkmark-circle" size={scale(14)} color={colors.green} />
                <Text style={styles.verifiedText}>{t('common.verifiedAccount')}</Text>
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
          <View style={styles.accountCardIcons}>
            <Ionicons name="shield-checkmark" size={scale(20)} color={colors.primary} />
            <Ionicons name="person" size={scale(20)} color={colors.primary} />
            <Ionicons name="briefcase" size={scale(20)} color={colors.primary} />
          </View>
          <Text style={styles.accountCardTitle}>{t('clientDashboard.accountTitle')}</Text>
          <Text style={styles.accountCardDesc}>{t('clientDashboard.accountDesc')}</Text>
          <TouchableOpacity>
            <Text style={styles.accountCardLink}>{t('common.viewDetails')}</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsGrid}>
          {STATS.map((stat, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={styles.statSublabel}>{stat.sublabel}</Text>
              {stat.sublabel2 && (
                <Text style={styles.statSublabel2}>{stat.sublabel2}</Text>
              )}
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.primaryAction}>
          <Ionicons name="add" size={scale(22)} color={colors.white} />
          <Text style={styles.primaryActionText}>{t('clientDashboard.newRequest')}</Text>
        </TouchableOpacity>
        <Text style={styles.primaryActionSubtext}>{t('clientDashboard.newRequestSub')}</Text>

        {/* Recent Activity */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('common.recentActivity')}</Text>
            <TouchableOpacity onPress={() => navigation.getParent()?.navigate('Search')}>
              <Text style={styles.seeAll}>{t('common.seeAll')}</Text>
            </TouchableOpacity>
          </View>
          {ACTIVITIES.map((activity, i) => (
            <TouchableOpacity
              key={i}
              style={styles.activityCard}
              onPress={() => {
                if (activity.type === 'completed') {
                  navigation.getParent()?.navigate?.('ServiceFinished', { providerName: 'Ana Martínez' });
                } else if (activity.user) {
                  navigation.getParent()?.navigate?.('ProposalDetail', { proposalId: '2049' });
                }
              }}
            >
              <View style={styles.activityDot} />
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>
                  {activity.user && <Text style={styles.activityUser}>{activity.user} </Text>}
                  {activity.action}
                </Text>
                <Text style={styles.activityProject}>{activity.project}</Text>
                {activity.time && (
                  <Text style={styles.activityTime}>{activity.time}</Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
