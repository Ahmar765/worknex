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

function createServiceOrderStyles(layout) {
  const rs = layout.rspacing;
  const rf = layout.rfonts;
  const pad = layout.screenPadding;
  const sidePad = scale(10);
  const columnMax = Math.min(layout.width - pad * 2, 600);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.backgroundSoft },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingVertical: rs.md,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(10, 28, 71, 0.06)',
      backgroundColor: colors.surface,
      ...shadows.header,
    },
    headerTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.xl,
      color: colors.textDark,
      marginLeft: rs.md,
      flex: 1,
    },
    statusBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: scale(6),
    },
    statusDot: {
      width: scale(8),
      height: scale(8),
      borderRadius: scale(4),
      backgroundColor: colors.green,
    },
    statusText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: scale(13),
      color: colors.textDark,
    },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, alignItems: 'center', paddingBottom: scale(120), paddingTop: rs.sm },
    scrollColumn: { width: '100%', maxWidth: columnMax, alignSelf: 'center', paddingHorizontal: sidePad },
    verifiedBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.primary,
      borderRadius: scale(14),
      padding: rs.md,
      marginTop: rs.lg,
      marginBottom: rs.lg,
      gap: rs.sm,
      ...shadows.button,
    },
    verifiedText: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.md,
      color: colors.white,
      flex: 1,
    },
    orderId: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: scale(13),
      color: 'rgba(255,255,255,0.9)',
    },
    detailsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: rs.md,
      marginBottom: rs.lg,
      backgroundColor: colors.white,
      borderRadius: scale(14),
      padding: rs.md,
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.card,
    },
    detailItem: {
      width: '48%',
    },
    detailLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
      marginBottom: scale(4),
    },
    detailValue: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    section: {
      marginBottom: rs.md,
      backgroundColor: colors.white,
      borderRadius: scale(14),
      padding: rs.md,
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.card,
    },
    sectionTitle: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.textDark,
      marginBottom: rs.sm,
    },
    partiesRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: rs.sm,
    },
    party: {
      flex: 1,
      alignItems: 'center',
    },
    partyAvatar: {
      width: scale(48),
      height: scale(48),
      borderRadius: scale(24),
      backgroundColor: colors.greyLight,
      marginBottom: rs.sm,
    },
    partyName: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.sm,
      color: colors.textDark,
      textAlign: 'center',
    },
    scopeText: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      lineHeight: scale(21),
    },
    milestoneRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: rs.md,
      gap: rs.sm,
    },
    milestoneDot: {
      width: scale(10),
      height: scale(10),
      borderRadius: scale(5),
    },
    milestoneContent: { flex: 1 },
    milestoneTitle: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
      marginBottom: scale(2),
    },
    milestoneStatus: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textLight,
    },
    docRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs.sm,
      marginBottom: rs.sm,
      paddingVertical: rs.sm,
      paddingHorizontal: rs.sm,
      borderRadius: scale(10),
      backgroundColor: colors.surfaceMuted,
    },
    docInfo: { flex: 1 },
    docName: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
    docSize: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.sm,
      color: colors.textMuted,
    },
    financialSection: {
      padding: rs.md,
      borderRadius: scale(14),
      backgroundColor: colors.white,
      borderWidth: 1,
      borderColor: 'rgba(10, 28, 71, 0.06)',
      marginTop: rs.md,
      marginBottom: rs.md,
      ...shadows.card,
    },
    financialLabel: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: rf.md,
      color: colors.textLight,
      marginBottom: scale(4),
    },
    financialValue: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: scale(24),
      color: colors.primary,
    },
    legalNote: {
      fontFamily: 'Quicksand_500Medium',
      fontSize: scale(11),
      color: colors.textMuted,
      lineHeight: scale(16),
    },
    footer: {
      padding: rs.lg,
      paddingBottom: scale(32),
      backgroundColor: colors.white,
      borderTopWidth: 1,
      borderTopColor: 'rgba(10, 28, 71, 0.06)',
      ...shadows.header,
    },
    primaryBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: rs.sm,
      paddingVertical: rs.md,
      backgroundColor: colors.primary,
      borderRadius: scale(12),
      marginBottom: rs.sm,
    },
    primaryBtnText: {
      fontFamily: 'Quicksand_700Bold',
      fontSize: rf.lg,
      color: colors.white,
    },
    secondaryBtn: {
      alignItems: 'center',
      paddingVertical: rs.sm,
    },
    secondaryBtnText: {
      fontFamily: 'Quicksand_600SemiBold',
      fontSize: rf.md,
      color: colors.textDark,
    },
  });
}

export default function ServiceOrderScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { styles } = useResponsiveStyles(createServiceOrderStyles);
  const orderId = route?.params?.orderId || 'WX-9821';

  const milestones = useMemo(
    () => [
      { id: '1', title: t('serviceOrder.m1'), status: t('serviceOrder.statusPending'), statusType: 'pending' },
      { id: '2', title: t('serviceOrder.m2'), status: t('serviceOrder.statusNotStarted'), statusType: 'notStarted' },
      { id: '3', title: t('serviceOrder.m3'), status: t('serviceOrder.statusNotStarted'), statusType: 'notStarted' },
    ],
    [t],
  );

  const documents = useMemo(
    () => [
      { name: t('serviceOrder.docProposal'), icon: 'document-text', size: '+1.2 MB' },
      { name: t('serviceOrder.docFiles'), icon: 'folder', size: 'ZIP +24 MB' },
    ],
    [t],
  );

  const getStatusColor = (type) => {
    switch (type) {
      case 'pending': return colors.orange;
      case 'notStarted': return colors.textMuted;
      default: return colors.textMuted;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('serviceOrder.title')}</Text>
        <View style={styles.statusBadge}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>{t('serviceOrder.inProgress')}</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.scrollColumn}>
          <View style={styles.verifiedBanner}>
            <Ionicons name="shield-checkmark" size={scale(20)} color={colors.white} />
            <Text style={styles.verifiedText}>{t('serviceOrder.verifiedBanner')}</Text>
            <Text style={styles.orderId}>{t('serviceOrder.orderLabel', { id: orderId })}</Text>
          </View>

          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>{t('serviceOrder.start')}</Text>
              <Text style={styles.detailValue}>12 Oct 2023</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>{t('serviceOrder.estDelivery')}</Text>
              <Text style={styles.detailValue}>25 Oct 2023</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>{t('serviceOrder.category')}</Text>
              <Text style={styles.detailValue}>{t('serviceOrder.categoryValue')}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>{t('serviceOrder.projectId')}</Text>
              <Text style={styles.detailValue}>#{orderId}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('serviceOrder.parties')}</Text>
            <View style={styles.partiesRow}>
              <View style={styles.party}>
                <View style={styles.partyAvatar} />
                <Text style={styles.partyName}>{t('serviceOrder.clientParty')}</Text>
              </View>
              <Ionicons name="arrow-forward" size={scale(20)} color={colors.textMuted} />
              <View style={styles.party}>
                <View style={styles.partyAvatar} />
                <Text style={styles.partyName}>{t('serviceOrder.providerParty')}</Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('serviceOrder.scopeTitle')}</Text>
            <Text style={styles.scopeText}>{t('serviceOrder.scopeText')}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('serviceOrder.executionTitle')}</Text>
            {milestones.map((m) => (
              <View key={m.id} style={styles.milestoneRow}>
                <View style={[styles.milestoneDot, { backgroundColor: getStatusColor(m.statusType) }]} />
                <View style={styles.milestoneContent}>
                  <Text style={styles.milestoneTitle}>{m.title}</Text>
                  <Text style={styles.milestoneStatus}>{m.status}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('serviceOrder.docsTitle')}</Text>
            {documents.map((doc, i) => (
              <View key={i} style={styles.docRow}>
                <Ionicons name={doc.icon} size={scale(24)} color={colors.primary} />
                <View style={styles.docInfo}>
                  <Text style={styles.docName}>{doc.name}</Text>
                  <Text style={styles.docSize}>{doc.size}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.financialSection}>
            <Text style={styles.financialLabel}>{t('serviceOrder.totalAmount')}</Text>
            <Text style={styles.financialValue}>$1,150.00</Text>
          </View>

          <Text style={styles.legalNote}>{t('serviceOrder.legalNote')}</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.primaryBtn}>
          <Ionicons name="play" size={scale(20)} color={colors.white} />
          <Text style={styles.primaryBtnText}>{t('serviceOrder.confirmStart')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => navigation.navigate('ReportProblem', { orderId, projectName: t('serviceOrder.reportProjectSample') })}
        >
          <Text style={styles.secondaryBtnText}>{t('serviceOrder.reportProblem')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
